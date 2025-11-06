import { Button, Divider, Input } from 'antd'
import { useState } from 'react'

const AddFoodForm = ({ AddFood }) => {
	const [name, setName] = useState('')
	const [calories, setCalories] = useState('')
	const [image, setImage] = useState('')
	const [servings, setServings] = useState('')
	const handleSubmit = (e) => {
		e.preventDefault()
		const newFood = {
			name,
			calories: Number(calories),
			image,
			servings: Number(servings),
		}
		AddFood(newFood)
		setName('')
		setCalories('')
		setImage('')
		setServings('')
	}

	return (
		<div className="AddFoodForm">
			<form onSubmit={handleSubmit}>
				<Divider>Add Food Entry</Divider>

				<label htmlFor="name">
					name
					<Input
						type="text"
						id="name"
						name="name"
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>
				</label>
				<br />
				<label htmlFor="image">
					image
					<Input
						type="text"
						id="image"
						name="image"
						value={image}
						onChange={(e) => setImage(e.target.value)}
					/>
				</label>
				<br />
				<label htmlFor="calories">
					calories
					<Input
						type="number"
						id="calories"
						name="calories"
						value={calories}
						onChange={(e) => setCalories(e.target.value)}
					/>
				</label>
				<br />
				<label htmlFor="servings">
					servings
					<Input
						type="number"
						id="servings"
						name="servings"
						value={servings}
						onChange={(e) => setServings(e.target.value)}
					/>
				</label>
				<br />
				<Button type="submit">Add Food</Button>
			</form>
		</div>
	)
}

export default AddFoodForm
