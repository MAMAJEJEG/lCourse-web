import { NavLink } from 'react-router-dom';
import { ShoppingBag, BookOpen, Settings, LayoutGrid } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Shopping List', path: '/', icon: <ShoppingBag size={20} /> },
    { name: 'Recipes', path: '/recipes', icon: <BookOpen size={20} /> },
    { name: 'Management', path: '/management', icon: <LayoutGrid size={20} /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col p-6">
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="bg-fresh-green p-1.5 rounded-lg text-white">
          <ShoppingBag size={24} />
        </div>
        <span className="text-xl font-bold text-fresh-dark">FreshCart</span>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-fresh transition-all duration-200 ${
                isActive
                  ? 'bg-fresh-green text-white shadow-md shadow-green-200'
                  : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;