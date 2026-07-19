import Food from "../models/Food.js";

// @desc    Get all foods (supports search & category filter)
// @route   GET /api/foods?search=&category=
// @access  Public
export const getFoods = async (req, res, next) => {
  try {
    const { search, category, popular } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (category && category !== "All") {
      query.category = category;
    }

    if (popular === "true") {
      query.isPopular = true;
    }

    const foods = await Food.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: foods.length, foods });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single food item
// @route   GET /api/foods/:id
// @access  Public
export const getFoodById = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found");
    }
    res.json({ success: true, food });
  } catch (error) {
    next(error);
  }
};

// @desc    Create food item
// @route   POST /api/foods
// @access  Private/Admin
export const createFood = async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({ success: true, food });
  } catch (error) {
    next(error);
  }
};

// @desc    Update food item
// @route   PUT /api/foods/:id
// @access  Private/Admin
export const updateFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) {
      res.status(404);
      throw new Error("Food item not found");
    }
    res.json({ success: true, food });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete food item
// @route   DELETE /api/foods/:id
// @access  Private/Admin
export const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found");
    }
    res.json({ success: true, message: "Food item removed" });
  } catch (error) {
    next(error);
  }
};

// @desc    Get distinct categories
// @route   GET /api/foods/meta/categories
// @access  Public
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Food.distinct("category");
    res.json({ success: true, categories });
  } catch (error) {
    next(error);
  }
};
