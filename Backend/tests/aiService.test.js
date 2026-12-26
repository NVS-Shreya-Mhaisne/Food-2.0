import test from "node:test";
import assert from "node:assert/strict";
import {
  buildMenuSummary,
  executeWithRetry,
  findMatchedDishes,
  formatChatHistory,
  getCachedMenuFoods,
  invalidateMenuCache,
  parseAndEnrichBundle,
} from "../services/aiService.js";

const SAMPLE_FOODS = [
  {
    _id: "1",
    name: "Grilled Chicken Bowl",
    price: 299,
    category: "High Protein",
    description: "Herb grilled chicken with quinoa",
    image: "chicken.jpg",
    restaurantName: "Cravely Hub",
  },
  {
    _id: "2",
    name: "Paneer Tikka",
    price: 249,
    category: "Veg",
    description: "Char-grilled cottage cheese",
    image: "paneer.jpg",
    restaurantName: "Cravely Hub",
  },
];

test("buildMenuSummary formats dishes with and without descriptions", () => {
  const withDesc = buildMenuSummary(SAMPLE_FOODS, { includeDescription: true });
  assert.match(withDesc, /Grilled Chicken Bowl \(₹299\) \[Category: High Protein\] - Herb grilled chicken/);

  const withoutDesc = buildMenuSummary(SAMPLE_FOODS, { includeDescription: false });
  assert.doesNotMatch(withoutDesc, /Herb grilled chicken/);
  assert.equal(buildMenuSummary([]), "");
});

test("formatChatHistory filters invalid entries and bounds turns", () => {
  const history = Array.from({ length: 12 }, (_, idx) => ({
    sender: idx % 2 === 0 ? "user" : "bot",
    text: `Turn ${idx}`,
  }));
  history.push({ sender: "user", text: "   " });

  const formatted = formatChatHistory(history, 4);
  assert.equal(formatted.length, 3); // last 4 includes the blank entry which is skipped
  assert.equal(formatted[0].role, "model");
  assert.equal(formatted[2].parts[0].text, "Turn 11");
});

test("parseAndEnrichBundle extracts bundle, enriches DB items, and sums totalPrice", () => {
  const reply = `Try this combo!
\`\`\`json:bundle
{
  "bundleTitle": "Protein Duo",
  "totalCalories": "650 kcal",
  "totalProtein": "48g",
  "dietTag": "High Protein",
  "servings": 2,
  "recommendedItems": [
    { "name": "grilled chicken bowl", "reason": "Lean protein", "estimatedCalories": "350 kcal", "estimatedProtein": "30g" },
    { "name": "Paneer Tikka", "reason": "Vegetarian protein", "estimatedCalories": "300 kcal", "estimatedProtein": "18g" },
    { "name": "Nonexistent Dish", "reason": "Should be ignored" }
  ]
}
\`\`\``;

  const { cleanedReply, mealBundle } = parseAndEnrichBundle(reply, SAMPLE_FOODS);
  assert.equal(cleanedReply, "Try this combo!");
  assert.ok(mealBundle);
  assert.equal(mealBundle.items.length, 2);
  assert.equal(mealBundle.totalPrice, 548);
  assert.equal(mealBundle.items[0]._id, "1");
});

test("parseAndEnrichBundle handles malformed JSON gracefully", () => {
  const reply = "Hello\n```json:bundle\n{ invalid json }\n```";
  const { cleanedReply, mealBundle } = parseAndEnrichBundle(reply, SAMPLE_FOODS);
  assert.equal(mealBundle, null);
  assert.equal(cleanedReply, reply);
});

test("findMatchedDishes matches whole dish names and respects limit", () => {
  const reply = "I recommend Paneer Tikka and Grilled Chicken Bowl.";
  const matched = findMatchedDishes(reply, SAMPLE_FOODS, 1);
  assert.equal(matched.length, 1);
  assert.equal(matched[0]._id, "1");
});

test("getCachedMenuFoods caches DB results until invalidated", async () => {
  invalidateMenuCache();
  let calls = 0;
  const mockModel = {
    find() {
      calls += 1;
      return {
        select: async () => SAMPLE_FOODS,
      };
    },
  };

  const first = await getCachedMenuFoods(mockModel);
  const second = await getCachedMenuFoods(mockModel);
  assert.equal(calls, 1);
  assert.equal(first.length, 2);
  assert.equal(second.length, 2);

  invalidateMenuCache();
  await getCachedMenuFoods(mockModel);
  assert.equal(calls, 2);
});

test("executeWithRetry retries on 503 and fails immediately on 400", async () => {
  let attempts = 0;
  const result = await executeWithRetry(async () => {
    attempts += 1;
    if (attempts < 2) {
      const err = new Error("Service Unavailable");
      err.status = 503;
      throw err;
    }
    return "ok";
  }, 3, 5);
  assert.equal(result, "ok");
  assert.equal(attempts, 2);

  let badAttempts = 0;
  await assert.rejects(
    executeWithRetry(async () => {
      badAttempts += 1;
      const err = new Error("Bad Request");
      err.status = 400;
      throw err;
    }, 3, 5),
    /Bad Request/
  );
  assert.equal(badAttempts, 1);
});
