import RestaurantModel from "../models/RestaurantModel.js";
import FoodModel from "../models/foodModels.js";
import cloudinary from "../config/cloudinary.js";

// 🌍 STANDARD PUNE LOCALITIES & COORDINATES
export const PUNE_LOCALITIES = {
  "Wakad": { coordinates: [73.7667, 18.5987], area: "West Pune" },
  "Baner": { coordinates: [73.7912, 18.5590], area: "West Pune" },
  "Hinjewadi": { coordinates: [73.7380, 18.5913], area: "IT Park / West Pune" },
  "Kothrud": { coordinates: [73.8158, 18.5074], area: "South-West Pune" },
  "FC Road": { coordinates: [73.8415, 18.5246], area: "Central Pune" },
  "Shivaji Nagar": { coordinates: [73.8507, 18.5314], area: "Central Pune" },
  "Koregaon Park": { coordinates: [73.8938, 18.5362], area: "East Pune" },
  "Viman Nagar": { coordinates: [73.9143, 18.5679], area: "East Pune" },
  "Kalyani Nagar": { coordinates: [73.9022, 18.5492], area: "East Pune" },
  "Aundh": { coordinates: [73.8055, 18.5580], area: "North-West Pune" },
  "Hadapsar": { coordinates: [73.9260, 18.5089], area: "East Pune" },
  "Camp": { coordinates: [73.8797, 18.5158], area: "Central Pune" }
};

// 📐 HAVERSINE FORMULA: Calculates great-circle distance between two [lng, lat] points in KM
export const calculateHaversineDistance = (coords1, coords2) => {
  if (!coords1 || !coords2 || coords1.length < 2 || coords2.length < 2) return 2.5; // fallback avg 2.5km
  const [lon1, lat1] = coords1;
  const [lon2, lat2] = coords2;

  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // 1 decimal place (e.g. 3.4 km)
};

// ⏱️ ETA & DELIVERY FEE COMPUTATION
export const enrichRestaurantWithDeliveryStats = (rest, userCoords) => {
  const restCoords = rest.locationCoords?.coordinates || [73.7667, 18.5987];
  const distanceKm = userCoords ? calculateHaversineDistance(userCoords, restCoords) : 2.5;
  
  // ETA = 15 mins (Kitchen prep) + (Distance * 4 mins/km)
  const calculatedEtaMinutes = Math.max(15, Math.round(15 + distanceKm * 4));
  const etaDisplay = `${calculatedEtaMinutes}-${calculatedEtaMinutes + 10} mins`;

  // Delivery Fee = ₹30 base + (Distance * ₹5/km)
  const deliveryFee = Math.max(30, Math.round(30 + distanceKm * 5));

  return {
    ...rest,
    distanceKm,
    distanceDisplay: `${distanceKm} km`,
    calculatedEtaMinutes,
    etaDisplay,
    deliveryFee,
    isFreeDeliveryEligible: true, // Free on orders > ₹500
    freeDeliveryThreshold: 500
  };
};

export const addRestaurant = async (req, res) => {
  try {
    const { name, ownerName, establishedYear, rating, priceRange, deliveryTime, location, locality, city } = req.body;

    if (!name || !location) {
      return res.status(400).json({ success: false, message: "Restaurant name and location are required" });
    }

    let imageUrl = "";
    let imagePublicId = "";

    if (req.file) {
      if (req.file.path && req.file.path.startsWith("http")) {
        imageUrl = req.file.path;
        imagePublicId = req.file.filename || req.file.public_id || "";
      } else if (req.file.filename) {
        const host = req.get("host") || "localhost:4000";
        const protocol = req.protocol || "http";
        imageUrl = `${protocol}://${host}/images/${req.file.filename}`;
        imagePublicId = req.file.filename;
      } else if (req.file.path) {
        imageUrl = req.file.path;
      }
    }

    const assignedLocality = locality || "Wakad";
    const coords = PUNE_LOCALITIES[assignedLocality]?.coordinates || [73.7667, 18.5987];

    const restaurant = await RestaurantModel.create({
      name,
      ownerName: ownerName || "Cravely Partner",
      establishedYear: establishedYear || "2021",
      rating: rating ? Number(rating) : 4.5,
      priceRange: priceRange || "₹₹ Moderate",
      deliveryTime: deliveryTime || "20-30 mins",
      location,
      locality: assignedLocality,
      city: city || "Pune",
      locationCoords: {
        type: "Point",
        coordinates: coords
      },
      image: imageUrl,
      imagePublicId
    });

    res.status(201).json({
      success: true,
      message: "Restaurant added successfully",
      restaurant
    });
  } catch (error) {
    console.error("Add Restaurant Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const listRestaurants = async (req, res) => {
  try {
    const { lat, lng, locality, search, sortBy } = req.query;

    let query = {};
    if (locality && locality !== "All" && locality !== "all") {
      query.locality = { $regex: locality, $options: "i" };
    }
    if (search && search.trim()) {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
        { locality: { $regex: search.trim(), $options: "i" } }
      ];
    }

    const restaurants = await RestaurantModel.find(query).lean();
    
    // User coordinates
    let userCoords = null;
    if (lat && lng) {
      userCoords = [parseFloat(lng), parseFloat(lat)];
    } else if (locality && PUNE_LOCALITIES[locality]) {
      userCoords = PUNE_LOCALITIES[locality].coordinates;
    }

    const restaurantsWithCountsAndStats = await Promise.all(
      restaurants.map(async (rest) => {
        const itemCount = await FoodModel.countDocuments({ restaurantId: rest._id });
        const enriched = enrichRestaurantWithDeliveryStats(rest, userCoords);
        return {
          ...enriched,
          itemCount
        };
      })
    );

    // Sorting
    if (sortBy === "distance") {
      restaurantsWithCountsAndStats.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (sortBy === "rating") {
      restaurantsWithCountsAndStats.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "time") {
      restaurantsWithCountsAndStats.sort((a, b) => a.calculatedEtaMinutes - b.calculatedEtaMinutes);
    } else {
      // Default: highest rated & nearby
      restaurantsWithCountsAndStats.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    res.json({
      success: true,
      total: restaurantsWithCountsAndStats.length,
      userLocation: locality || (userCoords ? "GPS Coordinates" : "Wakad, Pune"),
      data: restaurantsWithCountsAndStats
    });
  } catch (error) {
    console.error("List Restaurants Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNearbyRestaurants = async (req, res) => {
  try {
    const { lat, lng, locality, maxDistanceKm = 15 } = req.query;

    let userCoords = [73.7667, 18.5987]; // Default Wakad
    if (lat && lng) {
      userCoords = [parseFloat(lng), parseFloat(lat)];
    } else if (locality && PUNE_LOCALITIES[locality]) {
      userCoords = PUNE_LOCALITIES[locality].coordinates;
    }

    const restaurants = await RestaurantModel.find().lean();
    const enriched = await Promise.all(
      restaurants.map(async (rest) => {
        const itemCount = await FoodModel.countDocuments({ restaurantId: rest._id });
        const withStats = enrichRestaurantWithDeliveryStats(rest, userCoords);
        return {
          ...withStats,
          itemCount
        };
      })
    );

    // Filter by max distance & sort closest first
    const nearby = enriched
      .filter((r) => r.distanceKm <= Number(maxDistanceKm))
      .sort((a, b) => a.distanceKm - b.distanceKm);

    res.json({
      success: true,
      total: nearby.length,
      userCoordinates: userCoords,
      maxDistanceKm: Number(maxDistanceKm),
      data: nearby
    });
  } catch (error) {
    console.error("Nearby Restaurants Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;
    const { lat, lng } = req.query;
    const restaurant = await RestaurantModel.findById(id).lean();
    if (!restaurant) {
      return res.status(404).json({ success: false, message: "Restaurant not found" });
    }

    const userCoords = lat && lng ? [parseFloat(lng), parseFloat(lat)] : null;
    const enriched = enrichRestaurantWithDeliveryStats(restaurant, userCoords);

    const foodItems = await FoodModel.find({ restaurantId: id }).lean();
    res.json({
      success: true,
      data: {
        restaurant: enriched,
        items: foodItems,
        itemCount: foodItems.length
      }
    });
  } catch (error) {
    console.error("Get Restaurant Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const removeRestaurant = async (req, res) => {
  try {
    const { restaurantId } = req.body;

    const restaurant = await RestaurantModel.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ success: false, message: "Restaurant not found" });
    }

    if (restaurant.imagePublicId) {
      try {
        await cloudinary.uploader.destroy(restaurant.imagePublicId);
      } catch (err) {
        console.error("Cloudinary image delete error:", err);
      }
    }
    await FoodModel.deleteMany({ restaurantId });
    await RestaurantModel.findByIdAndDelete(restaurantId);

    res.json({ success: true, message: "Restaurant and its food items deleted successfully" });
  } catch (error) {
    console.error("Remove Restaurant Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateRestaurant = async (req, res) => {
  try {
    const { restaurantId, name, rating, priceRange, deliveryTime, location, locality } = req.body;

    const coords = locality && PUNE_LOCALITIES[locality] ? PUNE_LOCALITIES[locality].coordinates : undefined;

    const updated = await RestaurantModel.findByIdAndUpdate(
      restaurantId,
      {
        name,
        rating: rating ? Number(rating) : undefined,
        priceRange,
        deliveryTime,
        location,
        locality: locality || undefined,
        ...(coords ? { locationCoords: { type: "Point", coordinates: coords } } : {})
      },
      { new: true }
    );

    res.json({ success: true, message: "Restaurant updated successfully", data: updated });
  } catch (error) {
    console.error("Update Restaurant Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPopularRestaurants = async (req, res) => {
  try {
    const { lat, lng } = req.query;
    const userCoords = lat && lng ? [parseFloat(lng), parseFloat(lat)] : null;

    const restaurants = await RestaurantModel.find()
      .sort({ rating: -1, createdAt: -1 })
      .limit(10)
      .lean();

    const restaurantsWithCounts = await Promise.all(
      restaurants.map(async (rest) => {
        const itemCount = await FoodModel.countDocuments({ restaurantId: rest._id });
        const enriched = enrichRestaurantWithDeliveryStats(rest, userCoords);
        return {
          ...enriched,
          itemCount
        };
      })
    );

    res.json({ success: true, data: restaurantsWithCounts });
  } catch (error) {
    console.error("Get Popular Restaurants Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};