import React, { useEffect, useRef } from 'react';
import { Gamepad2, Search, PlusCircle, FileJson, Moon, Sun, Heart, Sparkles } from 'lucide-react';
import { Theme } from '../App';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onOpenAddModal: () => void;
  onOpenJsonModal: () => void;
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  favoritesCount: number;
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
  totalGames: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onOpenAddModal,
  onOpenJsonModal,
  theme,
  setTheme,
  favoritesCount,
  onSelectCategory,
  activeCategory,
  totalGames,
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-900/80 border-b border-slate-800 text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => onSelectCategory('All')} 
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                UNBLOCKED
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                v2.0
              </span>
            </div>
            <p className="text-[10px] text-slate-400 -mt-1 font-mono tracking-wider">
              {totalGames} GAMES • NO FILTERS
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md relative hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search unblocked games... (Press '/' to focus)"
              className="w-full pl-10 pr-12 py-2 text-sm bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 bg-slate-700/60 border border-slate-600/50 rounded text-slate-400">
              /
            </kbd>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Favorites Filter shortcut */}
          <button
            onClick={() => onSelectCategory('Favorites')}
            className={`relative p-2 rounded-xl border text-sm font-medium transition flex items-center gap-1.5 ${
              activeCategory === 'Favorites'
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-700/60 hover:text-white'
            }`}
            title="View Favorites"
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span className="hidden sm:inline">Favorites</span>
            {favoritesCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Add Custom Game Button */}
          <button
            onClick={onOpenAddModal}
            className="p-2 sm:px-3.5 sm:py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-emerald-400 font-medium text-sm flex items-center gap-2 transition hover:border-emerald-500/40"
            title="Add Game by Iframe URL"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden lg:inline">Add Game</span>
          </button>

          {/* View games.json Modal Button */}
          <button
            onClick={onOpenJsonModal}
            className="p-2 sm:px-3.5 sm:py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-medium text-sm flex items-center gap-2 transition"
            title="View Raw games.json Iframe File"
          >
            <FileJson className="w-4 h-4 text-emerald-400" />
            <span className="hidden lg:inline">games.json</span>
          </button>

          {/* Dark / Dark Gaming Theme Switcher */}
          <button
            onClick={() => setTheme((prev) => (prev === 'gaming' ? 'slate' : 'gaming'))}
            className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition"
            title={`Switch Theme (Current: ${theme})`}
          >
            {theme === 'gaming' ? (
              <Sparkles className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-cyan-400" />
            )}
          </button>
        </div>

      </div>

      {/* Mobile Search Input */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search games..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-800/80 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      </div>
    </header>
  );
};
