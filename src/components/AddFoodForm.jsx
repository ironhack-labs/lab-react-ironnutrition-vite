// Your code here
import { useState } from "react"

function AddFoodForm ({onAddFood}) {
    const [name, setName] = useState("")
    const [image, setImage] = useState("")
    const [calories, setCalories] = useState(0)
    const [servings, setServings] = useState(0)

    const newFood = {
        id: crypto.randomUUID(),
        name: name,
        image: image,
        calories: calories,
        servings: servings
    }

    const addNewFood = () => {
        onAddFood(newFood)
        
        setName("")
        setImage("")
        setCalories(0)
        setServings(0)
    }

    return <div className="form">
        <label>Name</label>
        <input name="name" type="text" value={name} onChange={(event) => setName(event.target.value)} />
        <label>Image</label>
        <input name="image" type="text" value={image} onChange={(event) => setImage(event.target.value)}/>
        <label>Calories</label>
        <input name="calories" type="number" value={calories} onChange={(event) => setCalories(+event.target.value)}/>
        <label>Servings</label>
        <input name="servings" type="number" value={servings} onChange={(event) => setServings(+event.target.value)}/>
        <button onClick={addNewFood}> Create </button>
    </div>
}

export default AddFoodForm