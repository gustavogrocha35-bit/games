import React, { useState } from 'react';
import { Game } from '../types';
import { X, FileJson, Copy, Check, Download, Search, Sparkles } from 'lucide-react';

interface JsonViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  games: Game[];
}

export const JsonViewerModal: React.FC<JsonViewerModalProps> = ({
  isOpen,
  onClose,
  games,
}) => {
  const [copied, setCopied] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');

  if (!isOpen) return null;

  // Format games list for clean JSON presentation
  const formattedGames = games
    .filter((g) =>
      searchFilter
        ? g.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
          g.category.toLowerCase().includes(searchFilter.toLowerCase())
        : true
    )
    .map((g) => ({
      id: g.id,
      title: g.title,
      category: g.category,
      thumbnail: g.thumbnail,
      iframeUrl: g.iframeUrl,
      description: g.description,
      controls: g.controls,
      rating: g.rating,
      ratingCount: g.ratingCount,
      plays: g.plays,
      tags: g.tags,
      featured: g.featured ?? false,
      developer: g.developer ?? 'Community',
    }));

  const jsonString = JSON.stringify(formattedGames, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'games.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col h-[85vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-800/80 border-b border-slate-700/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <FileJson className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-slate-100 font-bold text-lg flex items-center gap-2">
                <span>games.json File Store</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {formattedGames.length} Game Items
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                All game titles, category tags, and iframe embed URLs stored in standard JSON format.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar Bar */}
        <div className="px-6 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter JSON entries..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold flex items-center gap-1.5 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied JSON!' : 'Copy Raw JSON'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold flex items-center gap-1.5 transition hover:bg-emerald-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download games.json</span>
            </button>
          </div>

        </div>

        {/* JSON Content Area */}
        <div className="flex-1 p-6 overflow-auto bg-slate-950 text-slate-300 font-mono text-xs leading-relaxed">
          <pre className="selection:bg-emerald-500 selection:text-slate-950">
            {jsonString}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-900 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Formatted as standard RFC 8259 JSON</span>
          <span>Ready for static hosting & iframe embeds</span>
        </div>

      </div>
    </div>
  );
};
