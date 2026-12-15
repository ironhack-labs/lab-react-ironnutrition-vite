import "./App.css"
import FoodBox from "./components/FoodBox";
import AddFoodForm from "./components/AddFoodForm";
import {useState} from 'react'
import foodsJson from './foods.json'

function App() {

  const [foods, setFoods] = useState(foodsJson)

  const deleteItem = (id) => {
  setFoods((prevFoods) => prevFoods.filter((food) => food.id !== id));
}

const addItem = (newFood)=>{
  
  const newItem = {
    "id": crypto.randomUUID(),
    ...newFood
  }

  setFoods((prevFoods)=>[newItem, ...prevFoods])

  console.log(newItem.id)

}



  return (
    <div className="App">
      <h1>LAB | React IronNutrition</h1>
      <AddFoodForm addItem = {addItem}/>

      {foods.map((food)=>(

        <FoodBox key={food.id} food={food} deleteItem = {deleteItem}/>
      )
      )}
      
    
    </div>
  )
}

export default App
