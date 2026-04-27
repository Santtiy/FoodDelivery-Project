import { useState } from 'react';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryChip } from '../components/CategoryChip';
import { FoodCard } from '../components/FoodCard';
import { categories, popularFoods } from '../data/mockData';

export function HomeScreen({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('1');

  const filtered = activeCategory
    ? popularFoods.filter((f) => f.categoryId === activeCategory)
    : popularFoods;

  const displayed = filtered.length > 0 ? filtered : popularFoods;

  return (
    <div className="pb-24">
      <Header />
      <div className="px-5 mt-2">
        <h1 className="text-2xl font-bold text-on-surface leading-tight">
          Find Your <span className="text-primary">Favorite</span> Food 🍔
        </h1>
        <p className="text-sm text-secondary mt-1">Order food & get it delivered fast</p>
      </div>

      <SearchBar />

      {/* Banner */}
      <div className="mx-5 mt-3 rounded-xl overflow-hidden h-36 relative bg-primary">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
          alt="Promo banner"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-5">
          <p className="text-white text-xs font-medium uppercase tracking-widest">Limited Offer</p>
          <p className="text-white text-xl font-bold leading-tight">Get 40% off<br/>Your first order</p>
          <button className="mt-2 bg-white text-primary text-xs font-bold px-4 py-1.5 rounded-full w-fit">
            Order Now
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="mt-5">
        <div className="flex items-center justify-between px-5 mb-3">
          <h2 className="text-base font-bold text-on-surface">Categories</h2>
          <button className="text-xs font-semibold text-primary">See All</button>
        </div>
        <div className="flex gap-3 px-5 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              category={cat}
              active={activeCategory === cat.id}
              onClick={setActiveCategory}
            />
          ))}
        </div>
      </div>

      {/* Popular Foods */}
      <div className="mt-5">
        <div className="flex items-center justify-between px-5 mb-3">
          <h2 className="text-base font-bold text-on-surface">Popular Items</h2>
          <button className="text-xs font-semibold text-primary">See All</button>
        </div>
        <div className="grid grid-cols-2 gap-4 px-5">
          {displayed.map((food) => (
            <FoodCard key={food.id} food={food} onNavigate={onNavigate} />
          ))}
          {/* Always show all foods below the grid for discovery */}
          {filtered.length > 0 && filtered.length < popularFoods.length && popularFoods.filter(f => f.categoryId !== activeCategory).map((food) => (
            <FoodCard key={food.id + '-extra'} food={food} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  );
}
