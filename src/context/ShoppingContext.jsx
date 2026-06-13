// src/context/ShoppingContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import defaultImg from "../assets/defaultImg.png";
import { supabase } from '../supabaseClient';

const ShoppingContext = createContext();

const CONVERSIONS = { g: 1, kg: 1000, ml: 1, L: 1000, pcs: 1 };

// Logique de fusion des quantités (Poids, Volume ou Incompatible)
const smartAdd = (currentQty, currentUnit, addedQty, addedUnit) => {
  const parse = (q, u) => {
    const res = {};
    if (u && u !== "") {
      res[u] = parseFloat(q) || 0;
    } else if (typeof q === "string") {
      const matches = q.matchAll(/(\d+\.?\d*)\s*(\w+)/g);
      for (const m of matches) {
        res[m[2]] = (res[m[2]] || 0) + parseFloat(m[1]);
      }
    } else {
      res["pcs"] = parseFloat(q) || 0;
    }
    return res;
  };

  const totals = parse(currentQty, currentUnit);
  const incoming = parse(addedQty, addedUnit);

  Object.entries(incoming).forEach(([unit, val]) => {
    if (unit === "g" && totals["kg"]) totals["kg"] += val / 1000;
    else if (unit === "kg" && totals["g"]) totals["g"] += val * 1000;
    else if (unit === "ml" && totals["L"]) totals["L"] += val / 1000;
    else if (unit === "L" && totals["ml"]) totals["ml"] += val * 1000;
    else totals[unit] = (totals[unit] || 0) + val;
  });

  const entries = Object.entries(totals).filter(([_, v]) => v > 0);
  if (entries.length === 1) return { qty: entries[0][1], unit: entries[0][0] };
  
  return {
    qty: entries.map(([u, v]) => `${v} ${u}`).join(" + "),
    unit: ""
  };
};


export const ShoppingProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);

  // Charger les données au démarrage
  useEffect(() => {
    const fetchData = async () => {
      const { data: ingData } = await supabase.from('ingredients').select('*').order('name');
      const { data: recData } = await supabase.from('recipes').select('*').order('name');
      if (ingData) setIngredients(ingData);
      if (recData) setRecipes(recData);
    };
    fetchData();
  }, []);

  // --- FONCTIONS INGRÉDIENTS ---

  const newIngredient = async (newIng) => {
    const { data, error } = await supabase
      .from('ingredients')
      .insert([{ ...newIng, complete: false, add: false, qty: 1, unit: "pcs" }])
      .select();
    
    if (data) setIngredients(prev => [...prev, data[0]]);
  };

  const updateIngredient = async (id, updatedIngredient) => {
    const { error } = await supabase
      .from('ingredients')
      .update(updatedIngredient)
      .eq('id', id);

    if (!error) {
      setIngredients(prev => prev.map(ing => 
        ing.id === id ? { ...ing, ...updatedIngredient } : ing
      ));
    }
  };

  const deleteIngredientFromDB = async (id) => {
    const { error } = await supabase
      .from('ingredients')
      .delete()
      .eq('id', id);

    if (!error) {
      setIngredients(prev => prev.filter(ing => ing.id !== id));
    }
  };

  const toggleIngredient = async (id) => {
    const item = ingredients.find(i => i.id === id);
    const { error } = await supabase
      .from('ingredients')
      .update({ complete: !item.complete })
      .eq('id', id);

    if (!error) {
      setIngredients(prev => prev.map(ing => 
        ing.id === id ? { ...ing, complete: !ing.complete } : ing
      ));
    }
  };

  const addIngredient = async (id) => {
    const item = ingredients.find(i => i.id === id);
    const { error } = await supabase
      .from('ingredients')
      .update({ add: !item.add })
      .eq('id', id);

    if (!error) {
      setIngredients(prev => prev.map(ing => 
        ing.id === id ? { ...ing, add: !ing.add } : ing
      ));
    }
  };

  const updateIngredientQty = async (id, newQty, newUnit) => {
    const qtyVal = typeof newQty === 'string' ? parseFloat(newQty) : newQty;
    const { error } = await supabase
      .from('ingredients')
      .update({ qty: qtyVal, unit: newUnit })
      .eq('id', id);

    if (!error) {
      setIngredients(prev => prev.map(ing => 
        ing.id === id ? { ...ing, qty: qtyVal, unit: newUnit } : ing
      ));
    }
  };

  const deleteIngredientFromSl = async (id) => {
    const { error } = await supabase
      .from('ingredients')
      .update({ add: false })
      .eq('id', id);

    if (!error) {
      setIngredients(prev => prev.map(ing => 
        ing.id === id ? { ...ing, add: false } : ing
      ));
    }
  };

  // --- FONCTIONS RECETTES ---

  const addRecipe = async (newRecipe) => {
    const { data, error } = await supabase
      .from('recipes')
      .insert([{ 
        name: newRecipe.name, 
        time: newRecipe.time, 
        description: newRecipe.description,
        people: newRecipe.people,
        recipe_ingredients: newRecipe.recipeIngredients
      }])
      .select();

    if (data) setRecipes(prev => [...prev, data[0]]);
  };

  const deleteRecipe = async (id) => {
    const { error } = await supabase
      .from('recipes')
      .delete()
      .eq('id', id);

    if (!error) {
      setRecipes(prev => prev.filter(rec => rec.id !== id));
    }
  };

  const updateRecipe = async (id, updatedRecipe) => {
    const { error } = await supabase
      .from('recipes')
      .update({
        name: updatedRecipe.name,
        time: updatedRecipe.time,
        description: updatedRecipe.description,
        people: updatedRecipe.people,
        recipe_ingredients: updatedRecipe.recipeIngredients
      })
      .eq('id', id);

    if (!error) {
      setRecipes(prev => prev.map(rec => 
        rec.id === id ? { ...updatedRecipe, id } : rec
      ));
    }
  };

  const addRecipeToShoppingList = async (recipeId) => {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe || !recipe.recipe_ingredients) return;

    const updatedIngredients = ingredients.map(globalIng => {
      const recipeData = recipe.recipe_ingredients.find(ri => ri.id === globalIng.id);
      
      if (recipeData) {
        const result = globalIng.add 
          ? smartAdd(globalIng.qty, globalIng.unit, recipeData.qty, recipeData.unit)
          : { qty: recipeData.qty, unit: recipeData.unit };

        return { ...globalIng, add: true, qty: result.qty, unit: result.unit };
      }
      return globalIng;
    });

    // Mise à jour de Supabase pour chaque ingrédient modifié
    for (const ing of updatedIngredients) {
      const original = ingredients.find(i => i.id === ing.id);
      if (original && (original.qty !== ing.qty || original.add !== ing.add)) {
        await supabase
          .from('ingredients')
          .update({ add: ing.add, qty: ing.qty, unit: ing.unit })
          .eq('id', ing.id);
      }
    }

    setIngredients(updatedIngredients);
  };

  return (
    <ShoppingContext.Provider value={{ 
      ingredients, toggleIngredient, addIngredient, newIngredient,
      recipes, addRecipe, addRecipeToShoppingList, deleteIngredientFromSl,
      deleteRecipe, deleteIngredientFromDB, updateIngredientQty,
      updateRecipe, updateIngredient
     }}>
      {children}
    </ShoppingContext.Provider>
  );
};

export const useShopping = () => useContext(ShoppingContext); 