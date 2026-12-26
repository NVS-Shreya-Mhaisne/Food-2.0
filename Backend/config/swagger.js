import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Cravely (Food 2.0) REST API Documentation",
      version: "2.0.0",
      description: `
### 🍔 Cravely API Engine
Full-stack REST API powering customer storefront, partner restaurant network, geospatial delivery calculations, AI culinary assistance, and real-time MongoDB aggregation analytics.

#### Key Features:
- 📍 **Geospatial Discovery & Haversine Distance**: Coordinate queries, ETA calculator, dynamic delivery fee.
- ⚡ **MongoDB Indexing & Fast Pagination**: Optimized $O(\\log N)$ lookup on categories, restaurants, and text search.
- 📊 **Aggregation Pipelines**: Real-time sales analytics, AOV calculation, and top dish trends.
- 💳 **Payment Gateway**: Stripe Checkout with instant fallback simulation for testing.
- 🤖 **Google Gemini AI Assistant**: Intelligent dish recommendations & dietary pairing.
      `,
      contact: {
        name: "Cravely Engineering Team",
        url: "http://localhost:5173"
      }
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local Development Server"
      },
      {
        url: "https://cravely-backend.vercel.app",
        description: "Production Cloud Server"
      }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "apiKey",
          name: "token",
          in: "header",
          description: "JWT authorization token passed in header as 'token'"
        }
      },
      schemas: {
        FoodItem: {
          type: "object",
          properties: {
            _id: { type: "string", example: "66cb019f2a934b3f810b" },
            name: { type: "string", example: "Amul Cheese Pav Bhaji" },
            description: { type: "string", example: "Rich, spiced mashed vegetables topped with Amul cheese..." },
            ingredients: { type: "string", example: "Potatoes, Tomatoes, Peas, Butter, Pav" },
            price: { type: "number", example: 169 },
            category: { type: "string", example: "North Indian, Pav Bhaji, Pure Veg" },
            image: { type: "string", example: "https://images.unsplash.com/photo-..." },
            restaurantId: { type: "string", example: "6a7c602153909cf9aa9f95a1" },
            restaurantName: { type: "string", example: "Kwality Refreshments" },
            isTopDish: { type: "boolean", example: true },
            discount: { type: "number", example: 10 }
          }
        },
        Restaurant: {
          type: "object",
          properties: {
            _id: { type: "string", example: "6a7c602153909cf9aa9f95a1" },
            name: { type: "string", example: "Kwality Refreshments" },
            locality: { type: "string", example: "FC Road" },
            location: { type: "string", example: "Fergusson College Rd, Shivaji Nagar, Pune" },
            rating: { type: "number", example: 4.6 },
            distanceKm: { type: "number", example: 2.4 },
            etaDisplay: { type: "string", example: "24-34 mins" },
            deliveryFee: { type: "number", example: 42 },
            locationCoords: {
              type: "object",
              properties: {
                type: { type: "string", example: "Point" },
                coordinates: {
                  type: "array",
                  items: { type: "number" },
                  example: [73.8415, 18.5246]
                }
              }
            }
          }
        },
        Order: {
          type: "object",
          properties: {
            _id: { type: "string" },
            userId: { type: "string" },
            items: { type: "array", items: { type: "object" } },
            amount: { type: "number", example: 499 },
            status: { type: "string", enum: ["Food Processing", "Out for delivery", "Delivered", "Cancelled"], example: "Food Processing" },
            paymentMethod: { type: "string", example: "COD" },
            payment: { type: "boolean", example: false },
            date: { type: "string", format: "date-time" }
          }
        }
      }
    },
    paths: {
      "/api/food/list": {
        get: {
          summary: "List all foods with optional filters & pagination",
          tags: ["Food Catalog"],
          parameters: [
            { name: "category", in: "query", schema: { type: "string" }, description: "Filter by category name" },
            { name: "restaurantId", in: "query", schema: { type: "string" }, description: "Filter by restaurant ID" },
            { name: "search", in: "query", schema: { type: "string" }, description: "Text search in name, description, ingredients" },
            { name: "page", in: "query", schema: { type: "integer" }, description: "Page number (e.g. 1)" },
            { name: "limit", in: "query", schema: { type: "integer", default: 20 }, description: "Items per page" },
            { name: "sort", in: "query", schema: { type: "string", enum: ["price_asc", "price_desc", "name_asc", "discount"] } }
          ],
          responses: {
            200: {
              description: "List of dishes with pagination metadata",
              content: { "application/json": { schema: { type: "object" } } }
            }
          }
        }
      },
      "/api/restaurant/list": {
        get: {
          summary: "List all partner restaurants with dynamic distance & ETA calculation",
          tags: ["Restaurants & Discovery"],
          parameters: [
            { name: "lat", in: "query", schema: { type: "number" }, description: "User latitude (e.g. 18.5987)" },
            { name: "lng", in: "query", schema: { type: "number" }, description: "User longitude (e.g. 73.7667)" },
            { name: "locality", in: "query", schema: { type: "string" }, description: "Pune locality (Wakad, Baner, Kothrud, etc.)" },
            { name: "sortBy", in: "query", schema: { type: "string", enum: ["distance", "rating", "time"] } }
          ],
          responses: {
            200: {
              description: "Array of partner restaurants with live delivery stats",
              content: { "application/json": { schema: { type: "object" } } }
            }
          }
        }
      },
      "/api/restaurant/nearby": {
        get: {
          summary: "Find nearby restaurants within radius using Haversine calculation",
          tags: ["Restaurants & Discovery"],
          parameters: [
            { name: "locality", in: "query", schema: { type: "string", default: "Wakad" } },
            { name: "maxDistanceKm", in: "query", schema: { type: "number", default: 15 } }
          ],
          responses: {
            200: { description: "Closest restaurants sorted by distance" }
          }
        }
      },
      "/api/order/analytics": {
        get: {
          summary: "MongoDB Aggregation Pipeline analytics for Admin Dashboard",
          tags: ["Admin & Analytics"],
          responses: {
            200: {
              description: "Aggregation metrics including KPIs, daily timeline, top dishes, and payment breakdown",
              content: { "application/json": { schema: { type: "object" } } }
            }
          }
        }
      },
      "/api/order/list": {
        get: {
          summary: "List all customer orders for kitchen & dispatch tracking",
          tags: ["Orders & Checkout"],
          responses: { 200: { description: "List of all orders in system" } }
        }
      },
      "/api/order/place": {
        post: {
          summary: "Place a customer order with Stripe or COD checkout",
          tags: ["Orders & Checkout"],
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    items: { type: "array", items: { type: "object" } },
                    amount: { type: "number", example: 350 },
                    address: { type: "object" }
                  }
                }
              }
            }
          },
          responses: { 200: { description: "Stripe checkout session or verification redirect" } }
        }
      },
      "/api/ai/ask": {
        post: {
          summary: "Ask Cravely AI culinary chatbot for dish pairings and nutrition advice",
          tags: ["AI Assistant"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    prompt: { type: "string", example: "Suggest spicy South Indian dishes under 200 calories" }
                  }
                }
              }
            }
          },
          responses: { 200: { description: "AI recommendation response" } }
        }
      }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJsDoc(swaggerOptions);

export const setupSwagger = (app) => {
  app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customCss: `
        .swagger-ui .topbar { background-color: #1a1514; border-bottom: 2px solid #FF6B35; }
        .swagger-ui .topbar .topbar-wrapper img { content: url('https://cravely.in/logo.png'); }
        .swagger-ui .info .title { color: #FF6B35; font-family: serif; }
        .swagger-ui .btn.execute { background-color: #FF6B35; border-color: #FF6B35; color: #fff; }
      `,
      customSiteTitle: "Cravely API Docs | Swagger UI"
    })
  );
  console.log("📖 Swagger OpenAPI docs mounted at http://localhost:5000/api-docs");
};

export default setupSwagger;
