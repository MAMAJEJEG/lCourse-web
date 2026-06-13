const Header = ({ title, subtitle, children }) => {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
      <div>
        <h1 style={{ margin: 0 }}>{title}</h1>
        <p style={{ color: 'gray', margin: 0 }}>{subtitle}</p>
      </div>
      
      {/* C'est ici que les boutons spécifiques apparaîtront */}
      <div className="header-actions">
        {children}
      </div>
    </header>
  );
};

export default Header;