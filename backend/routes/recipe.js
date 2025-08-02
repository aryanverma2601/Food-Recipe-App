const express = require("express");
const {
  getRecipes,
  getRecipe,
  addRecipe,
  deleteRecipe,
  editRecipe,
} = require("../controllers/getRecipe");
const router = express();

router.get("/", getRecipes); //get All recipes
router.get("/:id", getRecipe); //get a specific recipe by ID
router.post("/", addRecipe); //create a new recipe
router.put("/:id", editRecipe); //edit a specific recipe by ID
router.delete("/:id", deleteRecipe); //delete a specific recipe by ID

module.exports = router;
