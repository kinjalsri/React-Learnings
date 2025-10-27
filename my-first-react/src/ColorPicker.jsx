import React, { useState } from "react";


function ColorPicker() {

    const [color, setColor] = useState("#ffffff"); 
    const handleColorChange = (e) => {
        setColor(e.target.value);
    };


    return (
       <div className= "color-picker-container">
        <h1>Colour Picker</h1>
         <div className="color-display" style={{backgroundColor:color}}>
            <p>Selected Color: {color}</p>
            </div>
            <div className="color-input">   
            <label>Select a colour:</label>   
            <br /> 
            <input 
                type="color" 
                value={color} 
                onChange={handleColorChange} 
            />

         </div>

       </div>
    );


}

export default ColorPicker;