import { createContext, useEffect } from 'react'
import { useState } from 'react'
export const recipecontext = createContext(null);
const RecipeContext = (props) => {
  const [data, setdata] = useState([])
  useEffect(() => {
    setdata(JSON.parse(localStorage.getItem("recipe")) || [])
  },[])

  return (
    <recipecontext.Provider value={{ data, setdata }}>
      {props.children}
    </recipecontext.Provider>
  )
}

export default RecipeContext;
//  {
//       id:1,
//       chef: "Gordon Ramsay",
//       title: "Spicy Scrambled Eggs",
//       image: "https://images.unsplash.com/photo-1687630433648-294f1c78b070?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//       desc: "Delicious, creamy scrambled eggs with a spicy twist—perfect for a protein-packed breakfast.",
//       ingrediants: "eggs, chili flakes, butter, salt, pepper, cream",
//       instruction: "Crack the eggs, Whisk with cream, Heat butter in pan, Add eggs and stir, Sprinkle chili flakes, Serve hot",
//       category: "Breakfast"


//     }