// src/components/ShowRecipe.jsx
import { useShopping } from "../context/ShoppingContext";
import { Settings } from "lucide-react";

const ShowRecipe = ({ recipe, onEdit }) => {
  if (!recipe) return null;

  return (
    <div className="p-8 relative">
      <h2 className="text-3xl font-bold text-fresh-dark mb-2">{recipe.name}</h2>
      <span className="text-fresh-green font-bold block mb-6">{recipe.time} min</span>

      <p className="text-gray-500 mb-8">{recipe.description}</p>

      <h3 className="font-bold text-lg mb-4">Ingrédients :</h3>
      <ul className="space-y-3">
        {recipe.recipeIngredients ? (
          recipe.recipeIngredients.map((ing) => (
            // Rétablissement des classes de mise en page
            <li key={ing.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
              <span className="text-gray-700 font-medium">{ing.name}</span>
              <span className="text-fresh-green font-bold bg-white px-3 py-1 rounded-lg border border-gray-100">
                {ing.qty} {ing.unit}
              </span>
            </li>
          ))
        ) : (
          <p className="italic text-gray-400">Aucun ingrédient détaillé.</p>
        )}
      </ul>
      
      <button 
        className="absolute bottom-6 right-6 text-gray-400 hover:text-fresh-green transition-all p-2"
        title="Modifier la recette"
        onClick={onEdit}
      >
        <Settings size={24} />
      </button>
    </div>
  );
};
export default ShowRecipe;
