import { useState } from 'react'
import AddFoodForm from './AddFoodForm'
import FoodBox from './FoodBox'
import foodsJson from '../foods.json'
import Search from './Search'

const FoodList = () => {
	const [food, setFood] = useState(foodsJson)
	const handleDelete = (id) => {
		setFood(food.filter((item) => item.id !== id))
	}
	const addFood = (newFood) => {
		setFood([newFood, ...food])
	}
	const search = (searchTerm) => {
		setFood(
			foodsJson.filter((item) =>
				item.name.toLowerCase().includes(searchTerm.toLowerCase())
			)
		)
	}
	return (
		<>
			<AddFoodForm AddFood={addFood} />
			<Search search={search} />
			{food &&
				food.map((item) => (
					<FoodBox
						key={item.id}
						food={{
							id: item.id,
							name: item.name,
							calories: item.calories,
							image: item.image,
							servings: item.servings,
						}}
						onDelete={handleDelete}
					/>
				))}
			{food.length === 0 && <p>Oops! There is no more food to show.</p>}
		</>
	)
}

export default FoodList
