import React from 'react'
import { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { recipecontext } from '../Context/RecipeContext'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

const SingleRecipe = () => {
  const { data, setdata } = useContext(recipecontext)
  const navigate = useNavigate()
  const params = useParams()
  const recipe = data.find((recipe) => params.id == recipe.id);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: recipe.title,
      chef:recipe.chef,
      image:recipe.image,
      description:recipe.desc,
      ingrediants:recipe.ingrediants,
      instruction:recipe.instruction,
      category:recipe.category
    }
  })

  const submithandeler = (recipe) => {
    const index = data.findIndex((recipe)=>params.id==recipe.id);
    const copydata=[...data]
    copydata[index]={...copydata[index],...recipe};
    setdata(copydata);
    localStorage.setItem("recipe", JSON.stringify(copydata))
    toast.success("recipe updated")
  }

 
  
  const Deletehandeler = () => {
    const filterdata = data.filter(r => r.id != params.id)
    setdata(filterdata)
    localStorage.setItem("recipe", JSON.stringify(filterdata))
    toast.success("recipe deleted")
    navigate("/recipes")
  }

  return (
    recipe ? <div className='w-full flex'>
      <div className='left w-1/2 p-2'>
        <h1 className='text-3xl font-black'>{recipe.title}</h1>
        <img className='h-[50vh] w-2/3 pt-5' src={recipe.image} alt="" />
      </div>
      <div className='right w-1/2 p-2'>
        <form onSubmit={handleSubmit(submithandeler)} className="p-20 " action="">
          <input className='block border-b outline-0 mb-1' {...register("chef")} type="text"  placeholder='Chef Name' />

          <small className='text-red-400'>This is Error</small>


          <input className='block border-b outline-0 mt-7 mb-1' {...register("title")} type="text"  placeholder='Recipe Title' />

          <small className='text-red-400'>This is Error</small>


          <input className='block border-b outline-0 mt-7 mb-1' {...register("image")} type="url"  placeholder='Enter image url' />

          <small className='text-red-400'>This is Error</small>


          <textarea className='block mb-1 mt-7 bg-gray-300 text-blue-950 rounded' name="" {...register("description")} id=""  placeholder='Just A Click Away! '></textarea>

          <small className='text-red-400'>This is Error</small>


          <textarea className='block mb-1 mt-7' name="" {...register("ingrediants")} id=""  placeholder='Separate by , ple! '></textarea>

          <small className='text-red-400'>This is Error</small>


          <textarea className='block mb-1 mt-7' name="" {...register("instruction")} id=""  placeholder='Separate instruction by , ple! '></textarea>

          <small className='text-red-400'>This is Error</small>

          <select name="" id="" className='block border-b outline-0 p-2 bg-zinc-700 mt-7 rounded-xl' {...register("category")}  placeholder="Enter Category">

            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
          </select>


          <button className='block mt-7 bg-blue-700 pt-2 pb-3 pr-2 pl-2 rounded-4xl font-thin'>Update Recipe</button>
          <button onClick={Deletehandeler} className='block mt-7 bg-red-700 pt-2 pb-3 pr-2 pl-2 rounded-4xl font-thin'>Delete Recipe</button>
        </form>
      </div>
    </div> : "Loading"
  )
}

export default SingleRecipe
