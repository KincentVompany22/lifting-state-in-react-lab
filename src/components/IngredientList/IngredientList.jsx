import { useState } from "react"


const IngredientList = ({availableIngredients, addToBurger}) => { // destructuring so you dont have to use props below
  console.log({availableIngredients, addToBurger})
  
  
    return (

        <ul>
            {availableIngredients.map((ingredient, index) => ( // can say availableIngredients.map instead of props.availableIngredients.map because of destructuring above
            
            <li key={index} style={{ backgroundColor: ingredient.color}}> {ingredient.name} 
                <button onClick={() => addToBurger(ingredient)}> + </button> 
            </li> 
            
            ))}
        </ul>

    ) 
}

export default IngredientList