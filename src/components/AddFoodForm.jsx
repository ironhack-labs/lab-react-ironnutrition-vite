// Your code here
import "./AddFoodForm.css";
import { useState } from "react";
function AddFoodForm({addItem}) {

    const [name,setName] = useState('')
    const [image,setImage] = useState('')
    const [calories,setCalories] = useState(0)
    const [servings,setServings] = useState(0)

    const inputChangeFunction = (e)=>{
    if(e.target.name === 'name'){
        setName(e.target.value) 
    } else if (e.target.name === 'image'){
        setImage(e.target.value)
    } else if (e.target.name === 'calories') {
        setCalories(Number(e.target.value))
    } else if (e.target.name === 'servings') {
        setServings(Number(e.target.value))
    }  
  }

  const handleSubmit = (e)=>{
    e.preventDefault()

    const cleanName = name.trim();
    const formattedName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);

    addItem({name: formattedName,image,calories,servings})

    setName('')
    setImage('')
    setCalories(0)
    setServings(0)
  }

    return(
    <>
    <h2>Create New Food</h2>
        <form onSubmit = {handleSubmit} action="">
            <label><input onChange = {inputChangeFunction} value = {name} name='name' type="text" />Name</label>
            <label><input onChange = {inputChangeFunction} value = {image} name='image' type="text" />Image</label>
            <label><input onChange = {inputChangeFunction} value = {calories} name='calories' type="number" />Calories</label>
            <label><input onChange = {inputChangeFunction} value = {servings} name='servings' type="number" />Servings</label>
            <button onClick = {()=>addItem} type = 'submit'>Create</button>
        </form>
    </>
    )
}

export default AddFoodForm