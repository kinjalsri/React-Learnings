import React, { useState } from "react";

function MyComp(){

    const [foods, setFoods] = useState(["Apple","Orange","Banana"]);

    function addFood() {
        const newFood = document.getElementById("foodInput").value; 
        setFoods([...foods, newFood]);
    }
    function removeFood(index)
    {
        const newFoods = foods.filter((_, i) => i !== index);
        setFoods(newFoods);
    }
    return(
        <div>
            <h1>My Favorite Foods</h1>
            <ul>
                {foods.map((food, index) => (
                    <li key={index} onClick={() => removeFood(index)}>{food}</li>
                ))}
            </ul>
            <input type="text" id="foodInput" placeholder="Enter a food item" />
            <button onClick={addFood}>Add Food</button>
        </div>
    );
}
export default MyComp;