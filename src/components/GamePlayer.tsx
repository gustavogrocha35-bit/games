import React, { useState, useRef, useEffect } from 'react';
import { Game } from '../types';
import { 
  Maximize2, 
  RotateCcw, 
  ExternalLink, 
  Heart, 
  ArrowLeft, 
  Tv, 
  Info, 
  Keyboard, 
  Star, 
  Eye, 
  Code, 
  Share2,
  AlertTriangle,
  Check
} from 'lucide-react';

interface GamePlayerProps {
  game: Game;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  relatedGames: Game[];
  onSelectGame: (game: Game) => void;
}

export const GamePlayer: React.FC<GamePlayerProps> = ({
  game,
  onBack,
  isFavorite,
  onToggleFavorite,
  relatedGames,
  onSelectGame,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [isTheater, setIsTheater] = useState(false);
  const [copied, setCopied] = useState(false);
  const [useFallbackSrcDoc, setUseFallbackSrcDoc] = useState(false);

  // Auto-scroll to top when a game is loaded
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setUseFallbackSrcDoc(false);
  }, [game.id]);

  // Handle browser native fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error('Error attempting to enable fullscreen:', err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.error('Error exiting fullscreen:', err);
      });
    }
  };

  // Reload the iframe
  const reloadGame = () => {
    if (iframeRef.current) {
      const currentSrc = iframeRef.current.src;
      iframeRef.current.src = 'about:blank';
      setTimeout(() => {
        if (iframeRef.current) iframeRef.current.src = currentSrc;
      }, 100);
    }
  };

  // Stealth mode: Open in About:Blank tab (prevents browser history tracking)
  const openInStealthTab = () => {
    const win = window.open('about:blank', '_blank');
    if (win) {
      const doc = win.document;
      doc.title = game.title;
      const iframe = doc.createElement('iframe');
      iframe.style.width = '100vw';
      iframe.style.height = '100vh';
      iframe.style.border = 'none';
      iframe.style.position = 'fixed';
      iframe.style.top = '0';
      iframe.style.left = '0';
      iframe.src = game.iframeUrl;
      doc.body.style.margin = '0';
      doc.body.appendChild(iframe);
    }
  };

  // Copy share URL
  const copyShareLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-semibold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
          <span>Back to Games Catalog</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => onToggleFavorite(game.id, e)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-semibold transition ${
              isFavorite
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{isFavorite ? 'Favorited' : 'Add Favorite'}</span>
          </button>

          <button
            onClick={copyShareLink}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 font-semibold text-sm transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Copied Link!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Game Container & Controls */}
      <div
        ref={containerRef}
        className={`relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl transition-all ${
          isTheater ? 'max-w-none w-full ring-2 ring-emerald-500/30' : ''
        }`}
      >
        {/* Iframe Viewport Header Bar */}
        <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-bold text-slate-200 truncate">{game.title}</span>
            <span className="hidden sm:inline px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              {game.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Toggle Source to Fallback srcDoc if needed */}
            {game.srcDoc && (
              <button
                onClick={() => setUseFallbackSrcDoc(!useFallbackSrcDoc)}
                className={`px-2.5 py-1 rounded text-[11px] font-sans font-bold transition border ${
                  useFallbackSrcDoc
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                }`}
                title="Switch to Offline HTML5 Canvas Mode"
              >
                {useFallbackSrcDoc ? 'Source: Offline HTML5' : 'Source: Web Embed'}
              </button>
            )}

            {/* Restart Iframe */}
            <button
              onClick={reloadGame}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
              title="Restart / Reload Game"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Theater Mode Toggle */}
            <button
              onClick={() => setIsTheater(!isTheater)}
              className={`p-1.5 rounded hover:bg-slate-800 transition ${
                isTheater ? 'text-emerald-400 bg-slate-800' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Toggle Theater Wide View"
            >
              <Tv className="w-4 h-4" />
            </button>

            {/* Fullscreen API */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
              title="Native Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Stealth Tab */}
            <button
              onClick={openInStealthTab}
              className="p-1.5 rounded hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 transition"
              title="Open in Stealth (about:blank) Tab"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* The Game Iframe Frame */}
        <div className={`relative w-full bg-black ${isTheater ? 'h-[75vh]' : 'aspect-video min-h-[400px] sm:min-h-[500px] lg:min-h-[580px]'}`}>
          <iframe
            ref={iframeRef}
            key={`${game.id}-${useFallbackSrcDoc ? 'fallback' : 'main'}`}
            src={!useFallbackSrcDoc ? game.iframeUrl : undefined}
            srcDoc={useFallbackSrcDoc ? game.srcDoc : undefined}
            title={game.title}
            className="w-full h-full border-0 block"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            sandbox="allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-same-origin allow-scripts allow-downloads"
          />
        </div>

        {/* Quick Iframe Controls Tip Bar */}
        <div className="px-4 py-2 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Click inside the game screen to enable keyboard & mouse controls.</span>
          </div>

          <button
            onClick={openInStealthTab}
            className="hidden sm:flex items-center gap-1 text-emerald-400 hover:underline font-mono text-[11px]"
          >
            <span>Blocked? Open in Stealth Mode</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Game Details, Controls & Tags */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Description & Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 space-y-4">
            
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700/60">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-100">{game.title}</h1>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">
                  Category: <span className="text-emerald-400 font-bold">{game.category}</span>
                  {game.developer && ` • Dev: ${game.developer}`}
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm font-mono">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold bg-slate-900/80 px-3 py-1.5 rounded-xl border border-amber-500/20">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{game.rating.toFixed(1)}</span>
                  <span className="text-xs text-slate-400">({game.ratingCount.toLocaleString()})</span>
                </div>

                <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-700">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>{game.plays.toLocaleString()} plays</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">About Game</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {game.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs text-slate-400 font-mono">Tags:</span>
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-700/60 text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>

          </div>

          {/* Key Controls Card */}
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-slate-100 font-bold text-base">
              <Keyboard className="w-5 h-5 text-emerald-400" />
              <span>Game Controls Guide</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {game.controls.map((ctrl, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60 flex items-center justify-between gap-3"
                >
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                    {ctrl.key}
                  </span>
                  <span className="text-xs text-slate-300 font-medium text-right">
                    {ctrl.action}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Related Games Sidebar */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-200 flex items-center gap-2">
            <span>More Unblocked Games</span>
          </h2>

          <div className="space-y-3">
            {relatedGames.slice(0, 5).map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectGame(rel)}
                className="group p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-emerald-500/40 transition cursor-pointer flex items-center gap-3"
              >
                <img
                  src={rel.thumbnail}
                  alt={rel.title}
                  className="w-16 h-12 object-cover rounded-lg bg-slate-900 shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-slate-200 group-hover:text-emerald-400 truncate">
                    {rel.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1 font-mono">
                    <span className="text-emerald-400">{rel.category}</span>
                    <span>•</span>
                    <span className="text-amber-400 flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-current" />
                      {rel.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
