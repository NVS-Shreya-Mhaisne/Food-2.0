import FoodModel from "../models/foodModels.js";
import RestaurantModel from "../models/RestaurantModel.js";
import cloudinary from "../config/cloudinary.js";
import mongoose from "mongoose";

export const addFood = async (req, res) => {
  try {
    const { name, description, ingredients, price, category, restaurantId, isTopDish, discount } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: "Name, price, and category are required" });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

    let imageUrl = "";
    let imagePublicId = "";

    if (req.file.path && req.file.path.startsWith("http")) {
      imageUrl = req.file.path; // Cloudinary URL
      imagePublicId = req.file.filename || req.file.public_id || "";
    } else if (req.file.filename) {
      const host = req.get("host") || "localhost:4000";
      const protocol = req.protocol || "http";
      imageUrl = `${protocol}://${host}/images/${req.file.filename}`;
      imagePublicId = req.file.filename;
    } else if (req.file.path) {
      imageUrl = req.file.path;
    }

    let rName = "";
    let validRestId = null;
    if (restaurantId && restaurantId !== "null" && restaurantId !== "undefined") {
      if (mongoose.Types.ObjectId.isValid(restaurantId)) {
        const rest = await RestaurantModel.findById(restaurantId);
        if (rest) {
          rName = rest.name;
          validRestId = rest._id;
        }
      }
    }

    const newFood = await FoodModel.create({
      name,
      description: description || ingredients || "",
      ingredients: ingredients || description || "",
      price: Number(price),
      category,
      image: imageUrl,
      imagePublicId,
      restaurantId: validRestId,
      restaurantName: rName,
      isTopDish: isTopDish === "true" || isTopDish === true,
      discount: discount ? Number(discount) : 0
    });

    res.status(201).json({ success: true, message: "Food added successfully", food: newFood });
  } catch (error) {
    console.error("Add Food Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const listFood = async (req, res) => {
  try {
    const { 
      restaurantId, 
      category, 
      search, 
      minPrice, 
      maxPrice, 
      isTopDish, 
      discountOnly,
      sort, 
      page, 
      limit = 20 
    } = req.query;

    let filter = {};

    // 1. Restaurant filter
    if (restaurantId && restaurantId !== "all") {
      filter.restaurantId = restaurantId;
    }

    // 2. Category filter (supports regex / partial match)
    if (category && category !== "All" && category !== "all") {
      filter.category = { $regex: category, $options: "i" };
    }

    // 3. Text search across name, description, ingredients
    if (search && search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
        { ingredients: { $regex: search.trim(), $options: "i" } },
        { category: { $regex: search.trim(), $options: "i" } }
      ];
    }

    // 4. Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // 5. Special filters
    if (isTopDish === "true" || isTopDish === true) {
      filter.isTopDish = true;
    }
    if (discountOnly === "true" || discountOnly === true) {
      filter.discount = { $gt: 0 };
    }

    // 6. Sort options
    let sortObj = { createdAt: -1 };
    if (sort === "price_asc") sortObj = { price: 1 };
    else if (sort === "price_desc") sortObj = { price: -1 };
    else if (sort === "name_asc") sortObj = { name: 1 };
    else if (sort === "discount") sortObj = { discount: -1 };

    // Check if pagination was explicitly requested
    const isPaginated = page !== undefined && page !== null && page !== "";
    const currentPage = Math.max(1, parseInt(page) || 1);
    const pageLimit = Math.max(1, parseInt(limit) || 20);
    const skip = (currentPage - 1) * pageLimit;

    let queryBuilder = FoodModel.find(filter)
      .populate('restaurantId', 'name location locality city rating deliveryTime priceRange locationCoords')
      .sort(sortObj);

    if (isPaginated) {
      const [total, foods] = await Promise.all([
        FoodModel.countDocuments(filter),
        queryBuilder.skip(skip).limit(pageLimit).lean()
      ]);

      const formattedFoods = foods.map(food => ({
        ...food,
        restaurantName: food.restaurantId?.name || food.restaurantName || "Cravely Kitchen",
        restaurantLocation: food.restaurantId?.location || "",
        locality: food.restaurantId?.locality || "Wakad"
      }));

      const totalPages = Math.ceil(total / pageLimit);

      return res.json({
        success: true,
        data: formattedFoods,
        pagination: {
          total,
          page: currentPage,
          limit: pageLimit,
          totalPages,
          hasNextPage: currentPage < totalPages,
          hasPrevPage: currentPage > 1
        }
      });
    }

    // Full unpaginated response for backwards compatibility
    const foods = await queryBuilder.lean();
    const formattedFoods = foods.map(food => ({
      ...food,
      restaurantName: food.restaurantId?.name || food.restaurantName || "Cravely Kitchen",
      restaurantLocation: food.restaurantId?.location || "",
      locality: food.restaurantId?.locality || "Wakad"
    }));

    res.json({ success: true, data: formattedFoods, total: formattedFoods.length });
  } catch (error) {
    console.error("List Food Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getFoodById = async (req, res) => {
  try {
    const { id } = req.params;
    const food = await FoodModel.findById(id)
      .populate('restaurantId', 'name location locality city rating deliveryTime priceRange locationCoords')
      .lean();

    if (!food) {
      return res.status(404).json({ success: false, message: "Dish not found" });
    }

    const formattedFood = {
      ...food,
      restaurantName: food.restaurantId?.name || food.restaurantName || "Cravely Kitchen",
      restaurantLocation: food.restaurantId?.location || "",
      locality: food.restaurantId?.locality || "Wakad"
    };

    res.json({ success: true, data: formattedFood });
  } catch (error) {
    console.error("Get Food By Id Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const removeFood = async (req, res) => {
  try {
    const { foodId } = req.body;

    const food = await FoodModel.findById(foodId);
    if (!food) {
      return res.status(404).json({ success: false, message: "Food not found" });
    }

    if (food.imagePublicId) {
      try {
        await cloudinary.uploader.destroy(food.imagePublicId);
      } catch (err) {
        console.error("Cloudinary delete error:", err);
      }
    }

    await FoodModel.findByIdAndDelete(foodId);

    res.json({ success: true, message: "Food removed successfully" });
  } catch (error) {
    console.error("Remove Food Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateDiscount = async (req, res) => {
  try {
    const { foodId, discount } = req.body;

    const food = await FoodModel.findById(foodId);
    if (!food) {
      return res.status(404).json({ success: false, message: "Food item not found" });
    }

    food.discount = Math.max(0, Number(discount) || 0);
    await food.save();

    res.json({
      success: true,
      message: food.discount > 0 ? `Discount of ${food.discount}% applied` : "Discount removed",
      food
    });
  } catch (error) {
    console.error("Update Discount Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateFood = async (req, res) => {
  try {
    const { foodId, name, description, ingredients, price, category, restaurantId, isTopDish, discount } = req.body;

    const food = await FoodModel.findById(foodId);
    if (!food) {
      return res.status(404).json({ success: false, message: "Food item not found" });
    }

    const updateFields = {};
    if (name !== undefined) updateFields.name = name;
    if (description !== undefined) updateFields.description = description;
    if (ingredients !== undefined) updateFields.ingredients = ingredients;
    if (price !== undefined) updateFields.price = Number(price);
    if (category !== undefined) updateFields.category = category;
    if (isTopDish !== undefined) updateFields.isTopDish = isTopDish === "true" || isTopDish === true;
    if (discount !== undefined) updateFields.discount = Number(discount);

    if (restaurantId && restaurantId !== "null" && restaurantId !== "undefined") {
      if (mongoose.Types.ObjectId.isValid(restaurantId)) {
        const rest = await RestaurantModel.findById(restaurantId);
        if (rest) {
          updateFields.restaurantId = rest._id;
          updateFields.restaurantName = rest.name;
        }
      }
    }

    if (req.file) {
      let imageUrl = "";
      let imagePublicId = "";
      if (req.file.path && req.file.path.startsWith("http")) {
        imageUrl = req.file.path;
        imagePublicId = req.file.filename || req.file.public_id || "";
      } else if (req.file.filename) {
        const host = req.get("host") || "localhost:5000";
        const protocol = req.protocol || "http";
        imageUrl = `${protocol}://${host}/images/${req.file.filename}`;
        imagePublicId = req.file.filename;
      } else if (req.file.path) {
        imageUrl = req.file.path;
      }
      updateFields.image = imageUrl;
      if (imagePublicId) updateFields.imagePublicId = imagePublicId;

      if (food.imagePublicId && food.imagePublicId !== imagePublicId) {
        try {
          await cloudinary.uploader.destroy(food.imagePublicId);
        } catch (err) {
          console.error("Cloudinary delete old image error:", err);
        }
      }
    }

    const updated = await FoodModel.findByIdAndUpdate(foodId, updateFields, { new: true });

    res.json({ success: true, message: "Food item updated successfully", food: updated });
  } catch (error) {
    console.error("Update Food Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTopDishes = async (req, res) => {
  try {
    let foods = await FoodModel.find({ isTopDish: true })
      .populate('restaurantId', 'name location rating deliveryTime priceRange')
      .sort({ createdAt: -1 })
      .lean();

    if (!foods || foods.length === 0) {
      foods = await FoodModel.find({})
        .populate('restaurantId', 'name location rating deliveryTime priceRange')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean();
    }

    const formattedFoods = foods.map(food => {
      const rName = food.restaurantId?.name || food.restaurantName || "Cravely Kitchen";
      const rLocation = food.restaurantId?.location || "";
      return {
        ...food,
        restaurantName: rName,
        restaurantLocation: rLocation
      };
    });

    res.json({ success: true, data: formattedFoods });
  } catch (error) {
    console.error("Get Top Dishes Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

