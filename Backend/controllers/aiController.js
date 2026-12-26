import { GoogleGenAI } from "@google/genai";
import { AppError } from "../utils/AppError.js";
import {
  buildMenuSummary,
  executeWithRetry,
  findMatchedDishes,
  formatChatHistory,
  getCachedMenuFoods,
  parseAndEnrichBundle,
} from "../services/aiService.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const CHAT_MODEL = process.env.GEMINI_CHAT_MODEL || "gemini-3.1-flash-lite-preview";
const VISION_MODEL = process.env.GEMINI_VISION_MODEL || "gemini-3-flash-preview";
const MAX_MESSAGE_LENGTH = 2000;
const MAX_IMAGE_BASE64_LENGTH = 5 * 1024 * 1024; // ~5MB base64 string
const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

async function loadMenuSafe(contextLabel) {
  try {
    return await getCachedMenuFoods();
  } catch (dbErr) {
    console.warn(`Could not load foods for ${contextLabel}:`, dbErr.message);
    return [];
  }
}

export const chatWithAi = async (req, res, next) => {
  try {
    const { message, history } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return next(new AppError("Message is required", 400));
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      return next(new AppError(`Message must be ${MAX_MESSAGE_LENGTH} characters or fewer`, 400));
    }

    const allFoods = await loadMenuSafe("AI context");
    // Omit verbose descriptions to keep prompt compact and response latency low
    const menuListText = buildMenuSummary(allFoods, { includeDescription: false });
    const menuSummary = menuListText ? `Current Available Dishes on Cravely Menu:\n${menuListText}` : "";

    const systemInstruction = `You are Cravely AI, an expert culinary nutritionist and intelligent food assistant for the Cravely food ordering platform.
You assist customers with meal planning, diet recommendations (high-protein, keto, low-calorie, vegan), food pairings, and finding dishes from the real menu.

${menuSummary ? `\nHere is the real restaurant menu context you can reference:\n${menuSummary}\n` : ""}

Guidelines:
1. Provide helpful, appetizing, and practical food suggestions.
2. Keep text responses conversational, clean, and nicely formatted.
3. If the user is asking for diet suggestions (e.g., high protein, low calorie, keto, dinner for 2, combos) or asking for recommendations from the menu:
   - Provide a brief conversational breakdown explaining the meal and nutritional benefits.
   - At the VERY END of your response, append a structured JSON block enclosed in \`\`\`json:bundle ... \`\`\` containing:
   \`\`\`json:bundle
   {
     "bundleTitle": "Curated Meal Bundle Name",
     "totalCalories": "620 kcal",
     "totalProtein": "44g",
     "dietTag": "High Protein",
     "servings": 2,
     "recommendedItems": [
       {
         "name": "Exact Name of Dish from Menu",
         "reason": "Why this fits the requirement",
         "estimatedCalories": "310 kcal",
         "estimatedProtein": "22g"
       }
     ]
   }
   \`\`\`
4. When selecting dishes, ALWAYS pick the exact names from the Available Dishes list above so they match the live database.
5. If the query is just a generic question or greeting, answer naturally without the json:bundle block.`;

    const formattedHistory = formatChatHistory(history, 8);

    const chat = ai.chats.create({
      model: CHAT_MODEL,
      history: formattedHistory,
      config: {
        systemInstruction,
        maxOutputTokens: 700,
      },
    });

    const aiResponse = await executeWithRetry(() => chat.sendMessage({ message }));
    const rawReply = aiResponse.text || "I'm sorry, I couldn't generate a response. Please try again.";

    const { cleanedReply, mealBundle } = parseAndEnrichBundle(rawReply, allFoods, {
      bundleTitle: "Chef's Recommended Combo",
      totalCalories: "550 kcal",
      totalProtein: "30g",
      dietTag: "Custom Meal Plan",
      servings: 1,
    });
    const matchedDishes = findMatchedDishes(rawReply, allFoods, 4);

    return res.json({
      success: true,
      reply: cleanedReply,
      suggestedDishes: matchedDishes,
      mealBundle,
    });
  } catch (error) {
    return next(error);
  }
};

// Multimodal Food Image Analyzer
export const analyzeFoodImage = async (req, res, next) => {
  try {
    const { imageBase64, mimeType = "image/jpeg" } = req.body;

    if (typeof imageBase64 !== "string" || !imageBase64.trim()) {
      return next(new AppError("Image base64 data is required", 400));
    }
    if (imageBase64.length > MAX_IMAGE_BASE64_LENGTH) {
      return next(new AppError("Image payload is too large", 413));
    }
    if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
      return next(new AppError("Unsupported image MIME type", 400));
    }

    const allFoods = await loadMenuSafe("vision context");
    const menuListText = buildMenuSummary(allFoods, { includeDescription: false });
    const menuSummary = menuListText ? `Available Menu Dishes:\n${menuListText}` : "";

    const promptText = `Examine this food photo.
1. Identify what food / dish this is.
2. Estimate the nutritional content: calories, protein, carbs, fat, and dietary tags (e.g. Vegetarian, Non-Veg, High-Protein, Vegan).
3. From our restaurant menu below, find the top 1 to 3 closest matching dishes that the user can order right now.
${menuSummary ? `\nOur Menu Context:\n${menuSummary}\n` : ""}

Respond with:
1. A 2-3 sentence overview of the identified dish and nutritional breakdown.
2. End with a JSON block in \`\`\`json:bundle ... \`\`\` format:
\`\`\`json:bundle
{
  "bundleTitle": "Closest Menu Match",
  "totalCalories": "Estimated Total",
  "totalProtein": "Estimated Protein",
  "dietTag": "Dietary Classification",
  "recommendedItems": [
    {
      "name": "Exact matching dish name from our menu",
      "reason": "Why this matches your image",
      "estimatedCalories": "Calories",
      "estimatedProtein": "Protein"
    }
  ]
}
\`\`\``;

    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const response = await executeWithRetry(() =>
      ai.models.generateContent({
        model: VISION_MODEL,
        config: {
          thinkingConfig: { thinkingLevel: "minimal" },
          maxOutputTokens: 700,
        },
        contents: [
          {
            role: "user",
            parts: [
              { text: promptText },
              {
                inlineData: {
                  mimeType,
                  data: base64Data,
                },
              },
            ],
          },
        ],
      })
    );

    const rawReply = response.text || "I was able to analyze the food image.";

    const { cleanedReply, mealBundle } = parseAndEnrichBundle(rawReply, allFoods, {
      bundleTitle: "Visual Menu Match",
      totalCalories: "480 kcal",
      totalProtein: "25g",
      dietTag: "Visual Discovery",
      servings: 1,
    });
    const matchedDishes = findMatchedDishes(rawReply, allFoods, 3);

    return res.json({
      success: true,
      reply: cleanedReply,
      suggestedDishes: matchedDishes,
      mealBundle,
    });
  } catch (error) {
    return next(error);
  }
};
