import { useState } from "react";

const Quantity = ({ initialQty, initialUnit, onConfirm, onCancel }) => {
  const [qty, setQty] = useState(typeof initialQty === 'string' ? parseFloat(initialQty) : initialQty || 1);
  const [unit, setUnit] = useState(initialUnit || "pcs");
  
  const units = ["pcs", "g", "kg", "ml", "L", "oz","+"];
    
  return (
    <div className="flex flex-col gap-4 w-full">
      <h3 className="text-lg font-bold text-fresh-dark text-center">Mesure souhaitée</h3>
      
      {/* Utilisation de w-full et min-w-0 pour éviter le débordement */}
      <div className="flex gap-2 w-full">
        <input 
          type="number" 
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          // min-w-0 est crucial ici pour permettre à l'input de rétrécir si besoin
          className="w-[60%] min-w-0 p-3 rounded-xl border border-gray-200 text-center text-lg font-bold focus:border-fresh-green outline-none"
          min="1"
        />
        <select 
          value={unit}
          onChange={(e) => 
            
            setUnit(e.target.value)}
          // w-[40%] assure que le select garde une place fixe sans déborder
          className="w-[40%] p-3 rounded-xl border border-gray-200 bg-white font-medium focus:border-fresh-green outline-none cursor-pointer"
        >
          {units.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
      </div>

      <div className="flex gap-2 mt-2">
        <button 
          type="button"
          onClick={onCancel} 
          className="flex-1 px-4 py-3 rounded-xl bg-gray-100 font-bold text-gray-500 hover:bg-gray-200 transition-colors"
        >
          Annuler
        </button>
        <button 
          type="button"
          onClick={() => onConfirm(qty, unit)}
          className="flex-1 px-4 py-3 rounded-xl bg-fresh-green font-bold text-white shadow-md hover:bg-opacity-90 transition-all"
        >
          Valider
        </button>
      </div>
    </div>
  );
};

export default Quantity;