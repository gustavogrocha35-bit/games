import React, { useState } from 'react';
import { CustomGameInput, Category } from '../types';
import { X, PlusCircle, Link, Code, Info } from 'lucide-react';

interface AddGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGame: (game: CustomGameInput) => void;
}

const CATEGORIES: Exclude<Category, 'All' | 'Favorites' | 'Recent'>[] = [
  'Action', 'Arcade', 'Puzzle', 'Sports', 'Retro', 'Strategy', 'Driving', 'Casual'
];

export const AddGameModal: React.FC<AddGameModalProps> = ({
  isOpen,
  onClose,
  onAddGame,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<Category, 'All' | 'Favorites' | 'Recent'>>('Arcade');
  const [rawInput, setRawInput] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [description, setDescription] = useState('');
  const [controlsStr, setControlsStr] = useState('WASD/Arrow Keys: Move, Spacebar: Action');
  const [tagsStr, setTagsStr] = useState('Unblocked, Custom, Web');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !rawInput.trim()) return;

    // Extract iframe src if full iframe tag was pasted
    let iframeUrl = rawInput.trim();
    const srcMatch = rawInput.match(/src=["']([^"']+)["']/i);
    if (srcMatch && srcMatch[1]) {
      iframeUrl = srcMatch[1];
    }

    onAddGame({
      title,
      category,
      iframeUrl,
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
      description: description || 'Custom user embedded unblocked game.',
      controlsStr,
      tagsStr,
    });

    // Reset and close
    setTitle('');
    setRawInput('');
    setThumbnail('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-800/80 border-b border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-slate-100 font-bold text-lg">
            <PlusCircle className="w-5 h-5 text-emerald-400" />
            <span>Add Custom Game Iframe</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          
          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
              GAME TITLE *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Slope 3D / Retro Bowl"
              className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
              IFRAME EMBED CODE OR GAME URL *
            </label>
            <textarea
              required
              rows={3}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder='Paste <iframe src="https://..."></iframe> OR direct game URL...'
              className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-sm font-mono focus:outline-none focus:border-emerald-500"
            />
            <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
              <Info className="w-3 h-3 text-emerald-400" />
              <span>Paste full iframe HTML or direct URL to save to your local games.json store.</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
                CATEGORY
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
                THUMBNAIL IMAGE URL
              </label>
              <input
                type="url"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
              SHORT DESCRIPTION
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of how to play..."
              className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-300 mb-1">
              KEY CONTROLS (key: action, comma-separated)
            </label>
            <input
              type="text"
              value={controlsStr}
              onChange={(e) => setControlsStr(e.target.value)}
              placeholder="e.g. WASD: Move, Space: Jump"
              className="w-full px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:scale-105 transition"
            >
              Save Game
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
