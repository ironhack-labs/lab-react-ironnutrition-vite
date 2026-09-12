// src/components/AddFoodForm.jsx
import { useState } from "react";

function AddFoodForm({ addFood }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [calories, setCalories] = useState(0);
  const [servings, setServings] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Creamos el objeto con un id único (usando timestamp o math random)
    const newFood = {
      id: Date.now().toString(),
      name,
      image,
      calories: Number(calories),
      servings: Number(servings),
    };

    addFood(newFood);

    // Limpiar el formulario
    setName("");
    setImage("");
    setCalories(0);
    setServings(0);
  };

  return (
    <form onSubmit={handleSubmit} className="food-form">
      <h2>Add Food Entry</h2>

      <label>
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Image
        <input
          type="text"
          name="image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </label>

      <label>
        Calories
        <input
          type="number"
          name="calories"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
        />
      </label>

      <label>
        Servings
        <input
          type="number"
          name="servings"
          value={servings}
          onChange={(e) => setServings(e.target.value)}
        />
      </label>

      <button type="submit">Create</button>
    </form>
  );
}

export default AddFoodForm;
