import React from 'react';
import { Gamepad2, ShieldCheck, FileJson, Heart, Sparkles, Keyboard } from 'lucide-react';

interface FooterProps {
  totalGames: number;
  onOpenJsonModal: () => void;
  onOpenAddModal: () => void;
  onSelectCategory: (cat: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  totalGames,
  onOpenJsonModal,
  onAddModal,
  onSelectCategory,
}: any) => {
  return (
    <footer className="mt-16 bg-slate-900 border-t border-slate-800 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg text-slate-100 tracking-tight">
                UNBLOCKED GAMES HUB
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Fast, unblocked HTML5 arcade and puzzle games catalog. Every game is stored as an iframe embed in our standalone <code className="text-emerald-400 font-mono">games.json</code> file with fallback offline HTML5 game engines.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                SSL & Iframe Sandbox Safe
              </span>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
              Game Categories
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={() => onSelectCategory('Action')} className="hover:text-emerald-400 transition">
                  Action & Runner
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Arcade')} className="hover:text-emerald-400 transition">
                  Classic Arcade
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Puzzle')} className="hover:text-emerald-400 transition">
                  Logic & Puzzles
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Retro')} className="hover:text-emerald-400 transition">
                  Retro Classics
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Sports')} className="hover:text-emerald-400 transition">
                  Sports & Strategy
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Developer & JSON Utilities */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
              JSON File & Tools
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button onClick={onOpenJsonModal} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <FileJson className="w-3.5 h-3.5 text-emerald-400" />
                  <span>View games.json</span>
                </button>
              </li>
              <li>
                <button onClick={onAddModal} className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Embed Custom Game</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Favorites')} className="hover:text-emerald-400 transition">
                  Saved Favorites
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Hotkey Cheatsheet & Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Keyboard className="w-3.5 h-3.5 text-slate-400" />
              <span>Press <kbd className="px-1 py-0.5 bg-slate-800 rounded text-slate-300">/</kbd> to Search</span>
            </span>
            <span>•</span>
            <span>Catalog: {totalGames} Total Games</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <span>Powered by HTML5, CSS & Clean JSON Iframe Store</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
