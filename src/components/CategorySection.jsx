import ItemCard from "./ItemCard";

const CategorySection = ({ name, items, variant = "shopping",onEdit}) => {
  return (
    <div className="flex-1 min-w-[300px] mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-fresh-green"></span>
        <h2 className="text-xs font-bold text-fresh-green tracking-widest uppercase">{name}</h2>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <ItemCard 
            key={item.id}
            item={item}
            variant={variant} // On passe le mode pour itemCard (shopping ou database)
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default CategorySection;