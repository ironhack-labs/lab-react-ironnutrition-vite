import AddFoodForm from "./AddFoodForm"
import FoodBox from "./FoodBox"
import { useState } from "react";
import foodsJson from "../foods.json"
import SearchBar from "./search-bar";

function FoodList () {

    const [foods, setFoods] = useState(foodsJson)
    const [totalFoods, setTotalFoods] = useState(foodsJson)

    const handleDeleteFood = (foodToDelete) => {
        setFoods(foods.filter((food) => !(food.id === foodToDelete.id)))
    }

    const handleAddFood = (newFood) => {
        setFoods([...foods, newFood])
        setTotalFoods([...totalFoods, newFood])
    }

    console.log(foods)
    console.log(totalFoods)
    
    const handleSearch = (word) => {
        if (word) {
            setFoods(foods.filter((food) => food.name.toLowerCase().includes(word.toLowerCase())))
        } else {
            setFoods(totalFoods)
        }
    }

    return <>
        <SearchBar onSearch={handleSearch} />
        <div className="food">
            {foods.length !==0 ? foods.map((food) => (
            <FoodBox key={food.id} food={food} onDeleteFood={handleDeleteFood} />
            )) : <div> Oops! There is no more content to show. </div>}
        </div>
            <AddFoodForm onAddFood={handleAddFood} />
    </>
    
}

export default FoodList