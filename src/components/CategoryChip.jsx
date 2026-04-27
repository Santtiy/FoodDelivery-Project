export function CategoryChip({ category, active, onClick }) {
  return (
    <button
      onClick={() => onClick(category.id)}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
        active
          ? 'bg-primary text-white shadow-md'
          : 'bg-secondary-container text-on-secondary-container'
      }`}
    >
      <span className="text-base">{category.icon}</span>
      <span>{category.name}</span>
    </button>
  );
}
