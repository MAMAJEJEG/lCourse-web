import { useState } from 'react';
import Header from "../components/Header";
import CategorySection from "../components/CategorySection";
import defaultImg from "../assets/defaultImg.png";
import { useShopping } from '../context/ShoppingContext';
import NewIngredient from '../components/NewIngredient';
import { Plus } from 'lucide-react';

const IngredientDatabase = () => {
  const {ingredients,addIngredient,deleteIngredientFromDB} = useShopping()

  const categories = [...new Set(ingredients.map(i => i.category))];
  const [selectedIngredient, setSelectedIngredient] = useState(null); // Nouvel état
  const [showModal, setShowModal] = useState(false);

  const handleEdit = (ing) => {
    setSelectedIngredient(ing);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedIngredient(null);
  };

  return (
    <div>
      <Header title="Ingredient Database" subtitle="Manage all selectable ingredients">
        <button onClick={() => setShowModal(!showModal)} className="flex items-center gap-4 bg-fresh-green p-4 rounded-2xl shadow-sm border border-fresh-green hover:shadow-md transition-shadow duration-200 group text-white">
         <Plus size={20} /> Add New
        </button>
      </Header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map(cat => (
          <CategorySection 
            key={cat}
            name={cat}
            variant="database" // C'est ici que la magie opère !
            items={ingredients.filter(i => i.category === cat)}
            onAdd={addIngredient}
            deleteDB={deleteIngredientFromDB}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay : le fond sombre qui ferme au clic */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleClose}
          ></div>

          {/* Contenu de la modale */}
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <NewIngredient onSave={handleClose} ingredientToEdit={selectedIngredient} />
            
            {/* Bouton pour fermer dans le coin */}
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2"
            >
              ✕
            </button>
          </div>
        </div>
      )}


    </div>
  );
};
export default IngredientDatabase;