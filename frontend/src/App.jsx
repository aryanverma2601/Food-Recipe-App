import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import MainNavigation from "./components/MainNavigation";
import axios from "axios";
function App() {
  const getAllRecipes = async () => {
    let allRecipes = [];
    await axios.get("http://localhost:5000/recipe").then((res) => {
      allRecipes = res.data;
    });
    return allRecipes;
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainNavigation />,
      children: [
        { path: "/", element: <Home />, loader: getAllRecipes },
        { path: "/myRecipe", element: <Home />, loader: getMyRecipes },
        { path: "/favRecipe", element: <Home />, loader: getFavRecipes },
        { path: "/addRecipe", element: <AddFoodRecipe /> },
        { path: "/editRecipe/:id", element: <EditRecipe /> },
        { path: "/recipe/:id", element: <RecipeDetails />, loader: getRecipe },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
