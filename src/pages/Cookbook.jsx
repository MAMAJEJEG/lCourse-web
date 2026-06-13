import { useState } from "react";
import Header from "../components/Header";
import Recipe from "../components/Recipe";
import { Plus, Trash2 } from "lucide-react";
import defaultImg from "../assets/defaultImg.png";
import { useShopping } from "../context/ShoppingContext";
import NewRecipe from "../components/NewRecipe";
import ShowRecipe from "../components/ShowRecipe";

const Cookbook = () => {
  const [showModalCreate, setShowModalCreate] = useState(false);
  const [showModalRecipe, setShowModalRecipe] = useState(false);
  const { recipes, addRecipeToShoppingList, deleteRecipe } = useShopping();
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleEditRequest = () => {
    setShowModalRecipe(false); // Ferme les détails
    setShowModalCreate(true);  // Ouvre le formulaire
    // selectedRecipe reste défini, donc NewRecipe passera en mode edit
  };

  // Fonction pour fermer proprement les modales et vider la sélection
  const closeModals = () => {
    setShowModalCreate(false);
    setShowModalRecipe(false);
    setSelectedRecipe(null);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <Header
        title="Cookbook"
        subtitle="Your personalized collection of flavors"
      >
        <button
          onClick={() => {setSelectedRecipe(null);setShowModalCreate(true);}}
          className="flex items-center gap-2 bg-fresh-green text-white px-6 py-3 rounded-2xl font-bold shadow-md hover:bg-opacity-90 transition-all"
        >
          <Plus size={20} />
          Create Recipe
        </button>
      </Header>

      <div className="flex flex-wrap gap-8 justify-center md:justify-start">
        {recipes.map((recipe) => (
          <div
            key={recipe.id}
            className="w-full md:w-[calc(50%-1rem)] xl:w-[calc(33.33%-1.35rem)]"
          >
            <Recipe
              name={recipe.name}
              description={recipe.description}
              src={recipe.src}
              time={recipe.time}
              people={recipe.people}
              onAddToList={() => addRecipeToShoppingList(recipe.id)}
              onClick={() => {
                (setShowModalRecipe(true), setSelectedRecipe(recipe));
              }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Indispensable pour ne pas ouvrir la modale
                  deleteRecipe(recipe.id);
                }}
                className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all bg-white/80 rounded-full shadow-sm"
              >
                <Trash2 size={18} />
              </button>
            </Recipe>
          </div>
        ))}
      </div>

      {showModalCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowModalCreate(false)}
          ></div>
          <div className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <NewRecipe
              onSave={closeModals}
              recipeToEdit={selectedRecipe} // On passe la recette ici !
            />
            <button
              onClick={closeModals}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {showModalRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowModalRecipe(false)}
          ></div>
          <div className="relative bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <ShowRecipe recipe={selectedRecipe} onEdit={handleEditRequest} />
            <button
              onClick={closeModals}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cookbook;
