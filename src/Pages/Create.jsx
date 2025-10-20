import { nanoid } from 'nanoid'
import { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { recipecontext } from '../Context/RecipeContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


const Create = () => {
    const navigate = useNavigate()
    const { data , setdata} = useContext(recipecontext)

    const {register,handleSubmit,reset} = useForm()

    const submithandeler = (recipe)=>{
    recipe.id=nanoid()
        

        const copydata = [...data];
        copydata.push(recipe);
        setdata(copydata);
        localStorage.setItem("recipe", JSON.stringify(copydata))
        toast.success("New recipe discovered!")
        reset();
        navigate("/recipes");
    }

  return (
    <div className=''>
      <form onSubmit={handleSubmit(submithandeler)} className="p-20 " action="">
        <input className='block border-b outline-0 mb-1' {...register("chef")} type="text" placeholder='Chef Name' />

        <small className='text-red-400'>This is Error</small>


        <input className='block border-b outline-0 mt-7 mb-1' {...register("title")} type="text" placeholder='Recipe Title' />

        <small className='text-red-400'>This is Error</small>


        <input className='block border-b outline-0 mt-7 mb-1' {...register("image")} type="url" placeholder='Enter image url' />

        <small className='text-red-400'>This is Error</small>


        <textarea className='block mb-1 mt-7 bg-gray-300 text-blue-950 rounded' name="" {...register("description")} id="" placeholder='Just A Click Away! '></textarea>

        <small className='text-red-400'>This is Error</small>


        <textarea className='block mb-1 mt-7' name="" {...register("ingrediants")} id="" placeholder='Separate by , ple! '></textarea>

        <small className='text-red-400'>This is Error</small>


        <textarea className='block mb-1 mt-7' name="" {...register("instruction")} id="" placeholder='Separate instruction by , ple! '></textarea>

        <small className='text-red-400'>This is Error</small>

        <select name="" id="" className='block border-b outline-0 p-2 bg-zinc-700 mt-7 rounded-xl' {...register("category")} placeholder="Enter Category">

            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
        </select>


        <button className='block mt-7 bg-zinc-700 pt-2 pb-3 pr-2 pl-2 rounded-4xl font-thin'>Save Recipe</button>
    </form>
    </div>
    
  )
}

export default Create
