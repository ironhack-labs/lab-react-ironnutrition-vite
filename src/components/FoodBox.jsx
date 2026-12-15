// Your code here

function FoodBox({food, deleteItem}) {
    return(
       
        <div  className="food-card">

                <p className="food-title">{food.name}</p>

                <img src={food.image} alt={food.name} className="food-image"  />

                <p>Calories: {food.calories}</p>
                <p>Servings {food.servings}</p>

                <p className="food-total">
                    <b>Total Calories: {food.servings * food.calories} </b> kcal
                </p>

                <button onClick = {()=>deleteItem(food.id)} className="delete-btn">Delete</button>
            </div> 
        
    )
}

export default FoodBox