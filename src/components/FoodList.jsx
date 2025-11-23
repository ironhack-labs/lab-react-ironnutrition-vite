import { useState } from "react";
import "./App.css";
import foodsJson from "./foods.json";
import FoodList from "./components/FoodList";

function App() {
  return (
    <div className="App">
      <h1>IronNutrition</h1>
      <FoodList />
    </div>
  );
}

export default App;
