import React, { useState } from 'react';
import { Game } from '../types';
import { Star, Play, Heart, Eye, Sparkles } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onSelectGame: (game: Game) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  onSelectGame,
  isFavorite,
  onToggleFavorite,
}) => {
  const [imgError, setImgError] = useState(false);

  // Format play count for display (e.g. 154.2K)
  const formatPlays = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return `${num}`;
  };

  return (
    <div
      onClick={() => onSelectGame(game)}
      className="group relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/10 cursor-pointer flex flex-col justify-between"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        {!imgError ? (
          <img
            src={game.thumbnail}
            alt={game.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950 flex flex-col items-center justify-center p-4 text-center">
            <Sparkles className="w-8 h-8 text-emerald-400 mb-2 opacity-80" />
            <span className="font-bold text-sm text-slate-200">{game.title}</span>
          </div>
        )}

        {/* Category Pill */}
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-950/80 backdrop-blur-md text-emerald-400 border border-emerald-500/20">
          {game.category}
        </span>

        {/* Custom Game Badge */}
        {game.isCustom && (
          <span className="absolute top-2.5 right-10 px-2 py-0.5 text-[10px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Custom
          </span>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => onToggleFavorite(game.id, e)}
          className={`absolute top-2.5 right-2.5 p-1.5 rounded-lg backdrop-blur-md transition ${
            isFavorite
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30 scale-110'
              : 'bg-slate-950/60 text-slate-300 hover:text-rose-400 hover:bg-slate-900/80'
          }`}
          title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Overlay with Play Button */}
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-xl shadow-emerald-500/30 scale-95 group-hover:scale-100 transition-transform">
            <Play className="w-4 h-4 fill-current" />
            <span>PLAY NOW</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col justify-between flex-1 gap-2">
        <div>
          <h3 className="font-bold text-slate-100 text-base leading-snug group-hover:text-emerald-400 transition-colors line-clamp-1">
            {game.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
        </div>

        {/* Tags & Stats */}
        <div className="pt-2 border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-1 text-amber-400 font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{game.rating.toFixed(1)}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400">
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>{formatPlays(game.plays)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
