import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

//Composant qui contient tous les elts qui ne changent jamais et où on injecte les pages.
const Layout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, backgroundColor: '#F8F9FA', padding: '20px' }}>
        {/* React vient injecter la page demandée dans Outlet */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;