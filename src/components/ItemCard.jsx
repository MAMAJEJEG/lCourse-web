import { Trash2, Plus, Check, Pencil, Settings } from "lucide-react";
import { useState } from "react";
import Quantity from "./Quantity";
import { useShopping } from "../context/ShoppingContext";

const ItemCard = ({ item, alt, variant = "shopping",onEdit }) => {
  const [showModal, setShowModal] = useState(false);
  const {
    toggleIngredient,
    addIngredient,
    deleteIngredientFromDB,
    deleteIngredientFromSl,
    updateIngredientQty,
    updateIngredient
  } = useShopping();

  const handleAddClick = () => {
    // Si l'item n'est pas encore ajouté, on ouvre la modale
    if (!item.add) {
      setShowModal(true);
    } else {
      // S'il est déjà là, on le retire simplement
      addIngredient(item.id);
    }
  };

  // Fonction de confirmation générique (Ajout ou Modification)
  const handleConfirm = (qty, unit) => {
    updateIngredientQty(item.id, qty, unit);

    // Si on vient de la DB et qu'il n'est pas encore dans la liste, on l'ajoute
    if (variant === "database" && !item.add) {
      addIngredient(item.id);
    }

    setShowModal(false);
  };

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-all group relative">
      {/* Checkbox (Mode Shopping) */}
      {variant === "shopping" && (
        <input
          type="checkbox"
          checked={item.complete}
          onChange={() => toggleIngredient(item.id)}
          className="w-6 h-6 rounded-full border-2 border-fresh-green text-fresh-green focus:ring-fresh-green cursor-pointer"
        />
      )}

      {/* Image */}
      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={item.src}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Texte */}
      <div className="flex-1">
        <p
          className={`font-semibold text-fresh-dark ${item.complete && variant === "shopping" ? "line-through text-gray-300" : ""}`}
        >
          {item.name}
          {variant === "shopping" && (
            <span className="text-gray-400 font-medium">
              {" "}
              x{item.qty} {item.unit}
            </span>
          )}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        {variant === "shopping" ? (
          <>
            {/* BOUTON MODIFIER LA QTÉ */}
            <button
              onClick={() => setShowModal(true)}
              className="text-gray-300 hover:text-fresh-green p-2 opacity-0 group-hover:opacity-100 transition-all"
              title="Modifier la quantité"
            >
              <Pencil size={18} />
            </button>

            <button
              onClick={() => deleteIngredientFromSl(item.id)}
              className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleAddClick}
              className={`p-2 rounded-lg transition-all ${item.add ? "bg-fresh-green text-white" : "bg-gray-50 text-fresh-green hover:bg-green-100"}`}
            >
              {item.add ? <Check size={18} /> : <Plus size={18} />}
            </button>
            <button
              onClick={() => onEdit(item)}
              className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all"
            >
              <Settings size={18} />
            </button>
            <button
              onClick={() => deleteIngredientFromDB(item.id)}
              className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>

      {/* MODALE QUANTITÉ */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>
          <div className="relative bg-white p-8 rounded-[32px] shadow-2xl w-full max-w-xs animate-in fade-in zoom-in duration-200">
            <Quantity
              initialQty={item.qty}
              initialUnit={item.unit} // On passe l'unité
              onConfirm={handleConfirm}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemCard;
