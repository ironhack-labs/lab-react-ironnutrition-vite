// src/components/FoodList.jsx
import { useState } from "react";
import foodsJson from "../foods.json";
import FoodBox from "./FoodBox";
import AddFoodForm from "./AddFoodForm";

function FoodList() {
  const [foods, setFoods] = useState(foodsJson);

  const deleteFood = (foodId) => {
    const updatedFoods = foods.filter((food) => food.id !== foodId);
    setFoods(updatedFoods);
  };

  const addNewFood = (newFood) => {
    const updatedFoods = [newFood, ...foods];
    setFoods(updatedFoods);
  };

  return (
    <div>
      <h1>LAB | React IronNutrition</h1>

      <AddFoodForm addFood={addNewFood} />

      <h2>Food List</h2>

      <div className="food-container">
        {foods.map((food) => {
          return (
            <FoodBox
              key={food.id || food.name}
              food={food}
              clickToDelete={deleteFood}
            />
          );
        })}
      </div>
    </div>
  );
}

export default FoodList;
