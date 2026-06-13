import Header from "../components/Header";
import CategorySection from "../components/CategorySection";
import { Plus } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useShopping } from "../context/ShoppingContext";


const ShoppingList = () => {
 const { ingredients, toggleIngredient,addIngredient,deleteIngredientFromSl } = useShopping();

  const basketItems = ingredients.filter(i => i.add === true);
  
  //Crée un tableau contenant toutes les catégories (gère les doublons)
  const categories = [...new Set(basketItems.map(i => i.category))];
 
  return (
    <div>
      <Header
        title="My Shopping List"
        subtitle={`${basketItems.length} items in your basket`}
      >
        {/* <button className="btn-green"><Plus size={20}/> Add Items</button> */}
        <NavLink to={"/management"}>
          <span className="flex items-center gap-4 bg-fresh-green p-4 rounded-2xl shadow-sm border border-fresh-green hover:shadow-md transition-shadow duration-200 group text-white">
            <Plus size={20} /> Add Items
          </span>
        </NavLink>

        {/* <img src="avatar.png" alt="profile" /> */}
      </Header>
      <div className="flex flex-wrap gap-8">
        {categories.map((catName) => (
          <CategorySection
            key={catName}
            name={catName}
            items={basketItems.filter((item) => item.category === catName)}
            variant="shopping"
            //onToggle={toggleIngredient}
            //onSupp={deleteIngredientFromSl}
          />
        ))}
      </div>
    </div>
  );
};

export default ShoppingList;
