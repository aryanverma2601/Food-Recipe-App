const Recipes = require("../models/recipe");

const getRecipes = async (req, res) => {
  const recipes = await Recipes.find();
  if (!recipes || recipes.length === 0) {
    return res.status(404).json({ error: "No recipes found" });
  }

  return res.status(200).json(recipes);
};

const getRecipe = async (req, res) => {
  const recipeId = req.params.id;
  const recipe = await Recipes.findById(recipeId);
  if (!recipe) {
    return res.status(404).json({ error: "Recipe not found" });
  }
  return res.status(200).json(recipe);
};

const addRecipe = async (req, res) => {
  const { title, ingredients, instructions, time } = req.body;
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newRecipe = await Recipes.create({
    title,
    ingredients,
    instructions,
    time,
  });

  return res.status(201).json(newRecipe);
};
const editRecipe = async (req, res) => {
  const { title, ingredients, instructions, time } = req.body;

  let recipe = await Recipes.findById(req.params.id);
  try {
    if (recipe) {
      await Recipes.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json({ title, ingredients, instructions, time });
    }
  } catch (error) {
    return res.status(404).json({ error: "Recipe not found" });
  }
};
const deleteRecipe = (req, res) => {
  res.json({ message: "Recipe bfdetails will be here" });
};

module.exports = { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe };
