import { useState } from "react";
import { useShopping } from "../context/ShoppingContext";
import { Plus,Check, X } from "lucide-react";
import defaultImg from "../assets/defaultImg.png";

const NewIngredient = ({onSave, ingredientToEdit}) => {
  const { ingredients, newIngredient, updateIngredient } = useShopping();
  
  // Initialisation avec les données existantes ou vide
  const [name, setName] = useState(ingredientToEdit?.name || "");
  const [imgUrl, setImgUrl] = useState(ingredientToEdit?.src || "");
  const [selectedCategory, setSelectedCategory] = useState(ingredientToEdit?.category || "");

  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");

  const categories = [...new Set(ingredients.map(i => i.category))];
  const handleConfirmCategory = () => {
    if (newCategoryName.trim() !== "") {
      setSelectedCategory(newCategoryName.trim().toUpperCase());
      setNewCategoryName("");
      setIsAddingCategory(false);
    }
  };


const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !selectedCategory) {
      alert("Veuillez remplir le nom et choisir une catégorie !");
      return;
    }

    const ingredientData = {
      name: name,
      category: selectedCategory,
      src: imgUrl || defaultImg
    };

    if (ingredientToEdit) {
      updateIngredient(ingredientToEdit.id, ingredientData);
    } else {
      newIngredient(ingredientData);
    }

    if (onSave) onSave(); // Ferme la modale via le parent
  };

  return (
    <form onSubmit={handleSubmit} className="p-8">
     <div className="mb-6">
        <h2 className="text-2xl font-bold text-fresh-dark">
          {ingredientToEdit ? "Edit Ingredient" : "New Ingredient"}
        </h2>
        <h3 className="text-gray-400">
          {ingredientToEdit ? "Modify your item" : "Add to your global library"}
        </h3>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold mb-2">Display name</p>
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ex : avocat"
          className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fresh-green transition-all"
        />
      </div>

      <div className="mb-4">
        <p className="font-semibold mb-2">Image url (optional)</p>
        <input 
          type="text" 
          value={imgUrl}
          onChange={(e) => setImgUrl(e.target.value)}
          placeholder="Lien vers une image..."
          className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-fresh-green transition-all"
        />
      </div>

      <div className="mb-6">
        <p className="font-semibold mb-2">Category</p>
        <div className="flex flex-wrap gap-2 items-center">
          {/* Liste des catégories existantes */}
          {categories.map((cat) => (
            <button 
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-bold transition-all ${
                selectedCategory === cat 
                ? 'bg-fresh-green text-white shadow-sm' 
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}

          {/* Affichage d'un bouton temporaire si la catégorie sélectionnée est nouvelle */}
          {selectedCategory && !categories.includes(selectedCategory) && (
             <button 
                type="button"
                className="px-4 py-2 rounded-full font-bold bg-fresh-green text-white shadow-sm"
             >
               {selectedCategory}
             </button>
          )}

          {/* Champ de saisie dynamique pour nouvelle catégorie */}
          {isAddingCategory ? (
            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-full border border-gray-200 animate-in fade-in slide-in-from-left-2 duration-200">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New category..."
                className="bg-transparent pl-3 pr-1 py-1 outline-none text-sm font-medium w-32"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleConfirmCategory())}
              />
              <button 
                type="button" 
                onClick={handleConfirmCategory}
                className="p-1.5 bg-fresh-green text-white rounded-full hover:bg-opacity-80 transition-all"
              >
                <Check size={14} />
              </button>
              <button 
                type="button" 
                onClick={() => {setIsAddingCategory(false); setNewCategoryName("");}}
                className="p-1.5 bg-gray-200 text-gray-500 rounded-full hover:bg-gray-300 transition-all"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button 
              type="button"
              onClick={() => setIsAddingCategory(true)}
              className="p-2 bg-gray-100 text-gray-400 rounded-full hover:bg-fresh-green hover:text-white transition-all border border-transparent hover:border-fresh-green"
              title="Add new category"
            >
              <Plus size={18}/>
            </button>
          )}
        </div>
      </div>

      <button 
        type="submit"
        className="w-full bg-fresh-green text-white px-6 py-4 rounded-xl font-bold shadow-md hover:bg-opacity-90 transition-all"
      >
        {ingredientToEdit ? "Update Ingredient" : "Save to Database"}
      </button>
    </form>
  );
};

export default NewIngredient;