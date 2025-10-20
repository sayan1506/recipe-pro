import { Link, Links } from "react-router-dom";

const RecipeCard = (props) => {
    const { id, image, title, desc, chef } = props.recipe;
  return (
    <Link to={`/recipes/detail/${id}`} className="block hover:scale-105 duration-150 bg-gradient-to-tl w-[23vw] rounded overflow-hidden shadow m-10">
        <img className="w-full h-[20vh] object-cover" src={image} alt="" />
        <h1 className="px-2 mt-2 text-black text-center">{title}</h1>
        <small className="px-2 text-red-400">{chef}</small>
        <p className="px-2 pb-3">{desc?.slice(0,100)}...{" "}
            <small className="text-blue-400">more</small>
        </p>



    </Link>
  )
}

export default RecipeCard
