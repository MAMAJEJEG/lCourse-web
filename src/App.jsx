import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ShoppingList from './pages/ShoppingList';
import Cookbook from './pages/Cookbook';
import IngredientDatabase from './pages/IngredientDatabase';
import { ShoppingProvider } from './context/ShoppingContext';


function App() {
  return (
    <ShoppingProvider>
    <BrowserRouter>
      <Routes>
        {/* On utilise Layout comme parent pour toutes nos pages privées */}
        <Route path="/" element={<Layout />}>
          <Route index element={<ShoppingList />} />
          <Route path="recipes" element={<Cookbook />} />
          <Route path="management" element={<IngredientDatabase />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </ShoppingProvider>
  );
}

export default App;