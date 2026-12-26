import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ownerName: { type: String, default: "Cravely Partner" },
  establishedYear: { type: String, default: "2020" },
  rating: { type: Number, default: 4.5, min: 1, max: 5 },
  priceRange: { type: String, default: "₹₹ Moderate" },
  deliveryTime: { type: String, default: "20-30 mins" },
  location: { type: String, required: true },
  locality: { type: String, default: "Wakad" },
  city: { type: String, default: "Pune" },
  locationCoords: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point"
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [73.7667, 18.5987] // Default Wakad, Pune
    }
  },
  deliveryRadiusKm: { type: Number, default: 12 },
  baseDeliveryFee: { type: Number, default: 35 },
  image: { type: String, default: "" },
  imagePublicId: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

// 📍 GEOSPATIAL & QUERY INDEXES
restaurantSchema.index({ locationCoords: "2dsphere" });
restaurantSchema.index({ locality: 1 });
restaurantSchema.index({ rating: -1 });
restaurantSchema.index({ name: "text", location: "text" });

const RestaurantModel = mongoose.models.restaurant || mongoose.model("restaurant", restaurantSchema);

export default RestaurantModel;
