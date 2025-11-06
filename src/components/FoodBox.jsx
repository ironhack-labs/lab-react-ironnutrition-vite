import { Button, Card, Col } from 'antd'

const FoodBox = ({ food, onDelete }) => {
	const { id, name, image, calories, servings } = food
	return (
		<Col>
			<Card title={name} style={{ width: 230, height: 300, margin: 10 }}>
				<img src={image} height={60} alt="food" />
				<p>Calories: {calories}</p>
				<p>Servings {servings}</p>
				<p>
					<b>Total Calories: {servings * calories}</b> kcal
				</p>
				<Button type="primary" onClick={() => onDelete(id)}>
					Delete
				</Button>
			</Card>
		</Col>
	)
}

export default FoodBox
