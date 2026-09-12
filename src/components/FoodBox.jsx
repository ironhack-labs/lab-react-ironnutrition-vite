function FoodBox({ food, clickToDelete }) {
  const totalCalories = food.servings * food.calories;

  return (
    <div className="food-card">
      <p>
        <b>{food.name}</b>
      </p>

      <img src={food.image} alt={food.name} width={100} />

      <p>Calories: {food.calories}</p>
      <p>Servings: {food.servings}</p>

      <p>
        <b>Total Calories: {totalCalories} </b> kcal
      </p>

      <button onClick={() => clickToDelete(food.id)}>Delete</button>
    </div>
  );
}

export default FoodBox;
