import foodModel from "../models/foodModels.js";

const MENU_CACHE_TTL_MS = 60_000;
const BUNDLE_REGEX = /```json:bundle\s*([\s\S]*?)\s*```/;

let menuCache = {
  foods: null,
  expiresAt: 0,
};

/**
 * Clears the in-memory menu cache (e.g. after menu mutations or in tests).
 */
export function invalidateMenuCache() {
  menuCache = { foods: null, expiresAt: 0 };
}

/**
 * Fetches available dishes with a short-lived in-memory TTL cache to avoid
 * querying the full catalog on every AI request.
 * @param {object} [model=foodModel] - Mongoose model (injectable for testing).
 * @returns {Promise<Array>}
 */
export async function getCachedMenuFoods(model = foodModel) {
  const now = Date.now();
  if (menuCache.foods && menuCache.expiresAt > now) {
    return menuCache.foods;
  }

  const foods = await model
    .find({})
    .select("name price category description image restaurantName");

  menuCache = {
    foods: foods || [],
    expiresAt: now + MENU_CACHE_TTL_MS,
  };
  return menuCache.foods;
}

/**
 * Formats menu items into a concise prompt context string.
 * @param {Array} foods
 * @param {object} [options]
 * @param {boolean} [options.includeDescription=true]
 * @returns {string}
 */
export function buildMenuSummary(foods, { includeDescription = true } = {}) {
  if (!Array.isArray(foods) || foods.length === 0) {
    return "";
  }

  return foods
    .map((f) => {
      const base = `- ${f.name} (₹${f.price}) [Category: ${f.category || "Special"}]`;
      return includeDescription && f.description ? `${base} - ${f.description}` : base;
    })
    .join("\n");
}

/**
 * Sanitizes and bounds chat history to the most recent turns.
 * @param {Array} history
 * @param {number} [maxTurns=8]
 * @returns {Array}
 */
export function formatChatHistory(history, maxTurns = 8) {
  if (!Array.isArray(history)) return [];

  const formatted = [];
  for (const item of history.slice(-maxTurns)) {
    if (!item || typeof item.text !== "string" || !item.text.trim()) continue;
    if (item.sender === "user") {
      formatted.push({ role: "user", parts: [{ text: item.text }] });
    } else if (item.sender === "bot") {
      formatted.push({ role: "model", parts: [{ text: item.text }] });
    }
  }
  return formatted;
}

/**
 * Retries transient Gemini API errors (429 / 503) with exponential backoff.
 * @template T
 * @param {() => Promise<T>} operation
 * @param {number} [retries=3]
 * @param {number} [delayMs=1500]
 * @returns {Promise<T>}
 */
export async function executeWithRetry(operation, retries = 3, delayMs = 1500) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      const isTransient = error?.status === 503 || error?.status === 429;
      if (isTransient && attempt < retries) {
        console.warn(`[Gemini API] Busy status (${error.status}). Retrying in ${delayMs / 1000}s...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        delayMs *= 2;
      } else {
        throw error;
      }
    }
  }
}

/**
 * Extracts a ```json:bundle``` block from the model reply, strips it from the
 * display text, and enriches recommended items against live database dishes.
 * @param {string} rawReply
 * @param {Array} allFoods
 * @param {object} [defaults]
 * @returns {{ cleanedReply: string, mealBundle: object | null }}
 */
export function parseAndEnrichBundle(rawReply, allFoods, defaults = {}) {
  const safeReply = typeof rawReply === "string" ? rawReply : "";
  const bundleMatch = safeReply.match(BUNDLE_REGEX);
  if (!bundleMatch) {
    return { cleanedReply: safeReply, mealBundle: null };
  }

  let cleanedReply = safeReply;
  let mealBundle = null;

  try {
    const parsed = JSON.parse(bundleMatch[1]);
    cleanedReply = safeReply.replace(BUNDLE_REGEX, "").trim();

    if (Array.isArray(parsed.recommendedItems)) {
      const enrichedItems = [];
      for (const recItem of parsed.recommendedItems) {
        const targetName = (recItem?.name || "").toLowerCase().trim();
        if (!targetName) continue;

        const dbDish = (allFoods || []).find((f) => {
          const dishName = (f.name || "").toLowerCase().trim();
          return dishName === targetName || dishName.includes(targetName);
        });

        if (dbDish) {
          enrichedItems.push({
            _id: dbDish._id,
            name: dbDish.name,
            price: dbDish.price,
            image: dbDish.image,
            category: dbDish.category,
            restaurantName: dbDish.restaurantName,
            reason: recItem.reason,
            estimatedCalories: recItem.estimatedCalories,
            estimatedProtein: recItem.estimatedProtein,
          });
        }
      }

      if (enrichedItems.length > 0) {
        const totalPrice = enrichedItems.reduce((sum, item) => sum + (item.price || 0), 0);
        mealBundle = {
          bundleTitle: parsed.bundleTitle || defaults.bundleTitle || "Chef's Recommended Combo",
          totalCalories: parsed.totalCalories || defaults.totalCalories || "550 kcal",
          totalProtein: parsed.totalProtein || defaults.totalProtein || "30g",
          dietTag: parsed.dietTag || defaults.dietTag || "Custom Meal Plan",
          servings: parsed.servings || defaults.servings || 1,
          totalPrice,
          items: enrichedItems,
        };
      }
    }
  } catch (err) {
    console.warn("Could not parse json:bundle block:", err.message);
  }

  return { cleanedReply, mealBundle };
}

/**
 * Finds database dishes mentioned by name in the AI reply.
 * @param {string} rawReply
 * @param {Array} allFoods
 * @param {number} [limit=4]
 * @returns {Array}
 */
export function findMatchedDishes(rawReply, allFoods, limit = 4) {
  if (!rawReply || !Array.isArray(allFoods)) return [];

  return allFoods
    .filter((dish) => {
      if (!dish?.name) return false;
      const escaped = dish.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escaped}\\b`, "i");
      return regex.test(rawReply);
    })
    .slice(0, limit);
}
