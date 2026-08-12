import React from 'react';
import { Category } from '../types';
import { Flame, Sparkles, Gamepad, Puzzle, Trophy, History, Heart, Car, Compass, Zap } from 'lucide-react';

interface CategoryPillsProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  favoritesCount: number;
  recentCount: number;
}

const CATEGORIES: { name: Category; label: string; icon: React.ReactNode }[] = [
  { name: 'All', label: 'All Games', icon: <Compass className="w-4 h-4" /> },
  { name: 'Favorites', label: 'Favorites', icon: <Heart className="w-4 h-4 fill-current text-rose-500" /> },
  { name: 'Recent', label: 'Recently Played', icon: <History className="w-4 h-4" /> },
  { name: 'Action', label: 'Action', icon: <Zap className="w-4 h-4 text-amber-400" /> },
  { name: 'Arcade', label: 'Arcade', icon: <Gamepad className="w-4 h-4 text-cyan-400" /> },
  { name: 'Puzzle', label: 'Puzzle', icon: <Puzzle className="w-4 h-4 text-purple-400" /> },
  { name: 'Retro', label: 'Retro', icon: <Sparkles className="w-4 h-4 text-pink-400" /> },
  { name: 'Sports', label: 'Sports', icon: <Trophy className="w-4 h-4 text-emerald-400" /> },
  { name: 'Driving', label: 'Driving', icon: <Car className="w-4 h-4 text-blue-400" /> },
  { name: 'Strategy', label: 'Strategy', icon: <Flame className="w-4 h-4 text-orange-400" /> },
  { name: 'Casual', label: 'Casual', icon: <Sparkles className="w-4 h-4 text-teal-400" /> },
];

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  activeCategory,
  onSelectCategory,
  favoritesCount,
  recentCount,
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar scroll-smooth">
      {CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat.name;
        
        let countBadge = null;
        if (cat.name === 'Favorites' && favoritesCount > 0) {
          countBadge = (
            <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-rose-500/20 text-rose-300">
              {favoritesCount}
            </span>
          );
        } else if (cat.name === 'Recent' && recentCount > 0) {
          countBadge = (
            <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-cyan-500/20 text-cyan-300">
              {recentCount}
            </span>
          );
        }

        return (
          <button
            key={cat.name}
            onClick={() => onSelectCategory(cat.name)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
              isActive
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-105'
                : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-700/60 hover:text-white hover:border-slate-600'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
            {countBadge}
          </button>
        );
      })}
    </div>
  );
};
