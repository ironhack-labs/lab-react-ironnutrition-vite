// Your code here
// Your code here
import { Card, Button } from "antd";

function FoodBox({ food, onDelete }) {
  const { name, calories, image, servings } = food;

  return (
    <Card
      title={name}
      style={{ width: 250 }}
      cover={<img src={image} alt={name} />}
      actions={[
        <Button type="primary" danger onClick={() => onDelete(name)}>
          Delete
        </Button>,
      ]}
    >
      <p>Calories: {calories}</p>
      <p>Servings: {servings}</p>
      <p>
        <b>Total Calories: {calories * servings} kcal</b>
      </p>
    </Card>
  );
}

export default FoodBox;
