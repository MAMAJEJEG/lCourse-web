// src/components/NewRecipe.jsx
import { useState } from "react";
import { useShopping } from "../context/ShoppingContext";
import Quantity from "./Quantity"; // On réutilise votre composant de quantité

const NewRecipe = ({ onSave, recipeToEdit }) => {
  const { ingredients, addRecipe, updateRecipe } = useShopping();
  
  // Initialisation dynamique des états selon si on crée ou on modifie
  const [name, setName] = useState(recipeToEdit?.name || "");
  const [time, setTime] = useState(recipeToEdit?.time || "");
  const [people, setPeople] = useState(recipeToEdit?.people || "");
  const [description, setDescription] = useState(recipeToEdit?.description || "");
  const [selectedIngredients, setSelectedIngredients] = useState(recipeToEdit?.recipeIngredients || []);

  // États pour la modale interne de quantité
  const [showQtyModal, setShowQtyModal] = useState(false);
  const [activeIng, setActiveIng] = useState(null);

  const handleIngredientClick = (ing) => {
    const existing = selectedIngredients.find(i => i.id === ing.id);
    
    if (existing) {
      // CAS 1 : Déjà sélectionné -> On définit l'ingrédient actif pour l'édition
      setActiveIng(existing);
    } else {
      // CAS 2 : Nouvel ajout -> On crée l'objet, on l'ajoute à la liste ET on le définit comme actif
      const newIng = { id: ing.id, name: ing.name, qty: 1, unit: "pcs" };
      setSelectedIngredients(prev => [...prev, newIng]);
      setActiveIng(newIng); // <--- L'étape manquante
    }
    
    // On ouvre la modale dans les deux cas
    setShowQtyModal(true);
  };

  const confirmQuantity = (qty, unit) => {
    setSelectedIngredients(prev => prev.map(item => 
      item.id === activeIng.id ? { ...item, qty, unit } : item
    ));
    setShowQtyModal(false);
    setActiveIng(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !time) return alert("Veuillez remplir les champs obligatoires");

    const recipeData = { name, time, description, people, recipeIngredients: selectedIngredients };

    if (recipeToEdit) {
      updateRecipe(recipeToEdit.id, recipeData);
    } else {
      addRecipe(recipeData);
    }
    
    if (onSave) onSave();
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="p-8 max-h-[80vh] overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-fresh-dark">
            {recipeToEdit ? "Edit Recipe" : "New Recipe"}
          </h2>
          <p className="text-gray-400">Cliquez sur un ingrédient pour ajuster sa quantité</p>
        </div>

        <div className="space-y-4">
          <input 
            type="text" placeholder="Recipe Name" value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:border-fresh-green"
          />
          
          <div className="py-2">
            <p className="font-bold mb-3 text-xs uppercase text-gray-400">Library</p>
            <div className="flex flex-wrap gap-2">
              {ingredients.map(ing => {
                const isSelected = selectedIngredients.find(i => i.id === ing.id);
                return (
                  <button
                    key={ing.id} type="button" onClick={() => handleIngredientClick(ing)}
                    className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${
                      isSelected ? 'bg-fresh-green text-white border-fresh-green' : 'bg-white text-gray-500 border-gray-200'
                    }`}
                  >
                    {ing.name} {isSelected && `(${isSelected.qty} ${isSelected.unit})`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2">
            <input type="number" placeholder="Time" value={time} onChange={(e) => setTime(e.target.value)} className="flex-1 p-3 rounded-xl border border-gray-200" />
            <input type="number" placeholder="People" value={people} onChange={(e) => setPeople(e.target.value)} className="flex-1 p-3 rounded-xl border border-gray-200" />
          </div>

          <textarea 
            placeholder="Description" value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-200 h-24"
          />
        </div>

        <button type="submit" className="w-full bg-fresh-green text-white py-4 rounded-xl font-bold mt-8 shadow-md">
          {recipeToEdit ? "Update Recipe" : "Save Recipe"}
        </button>
      </form>

      {/* Modale interne pour la quantité */}
      {showQtyModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowQtyModal(false)}></div>
          <div className="relative bg-white p-8 rounded-[32px] shadow-2xl w-full max-w-xs">
            <Quantity 
              initialQty={activeIng.qty} 
              initialUnit={activeIng.unit} 
              onConfirm={confirmQuantity} 
              onCancel={() => setShowQtyModal(false)} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default NewRecipe;