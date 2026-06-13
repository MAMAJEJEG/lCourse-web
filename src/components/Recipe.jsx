// src/components/Recipe.jsx
import { Clock } from 'lucide-react';
import defaultImg from "../assets/defaultImg.png";

const Recipe = ({ name, description, src, time = "15", onAddToList, onClick, children,people }) => {
  return (
    <div 
      onClick={onClick} 
      className="bg-white rounded-[32px] shadow-md overflow-hidden max-w-sm border border-gray-50 flex flex-col group hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Image & Badge Temps */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={src || defaultImg} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl flex items-center gap-2 shadow-sm">
          <Clock size={16} className="text-fresh-green" />
          <span className="text-sm font-bold text-fresh-dark">{time} min</span>
        </div>
      </div>

      {/* Contenu Texte */}
      <div className="p-8">
        <h2 className="text-2xl font-bold text-fresh-dark mb-3 leading-tight">{name}</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-3">{description}</p>

        {/* Pied de page : Boutons alignés à droite */}
        <div className="flex items-center justify-end gap-2">
          <span>Nombre de personne : {people}</span>
          <button 
            onClick={(e) => {
              e.stopPropagation(); // Empêche l'ouverture de la modale au clic sur ce bouton
              onAddToList();
            }} 
            className="bg-[#E9F9F4] text-fresh-green px-6 py-3 rounded-2xl font-bold hover:bg-fresh-green hover:text-white transition-all active:scale-95 shadow-sm"
          >
            Add to List
          </button>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Recipe;