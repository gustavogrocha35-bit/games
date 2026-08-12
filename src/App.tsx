import React, { useState, useEffect, useMemo } from 'react';
import { Game, Category, SortOption, CustomGameInput } from './types';
import { 
  getAllGames, 
  getFavoriteIds, 
  toggleFavoriteId, 
  getRecentlyPlayedIds, 
  addRecentlyPlayedId, 
  saveCustomGame 
} from './utils/storage';
import { Header } from './components/Header';
import { CategoryPills } from './components/CategoryPills';
import { GameCard } from './components/GameCard';
import { GamePlayer } from './components/GamePlayer';
import { AddGameModal } from './components/AddGameModal';
import { JsonViewerModal } from './components/JsonViewerModal';
import { Footer } from './components/Footer';
import { Sparkles, Flame, Play, ShieldAlert, ArrowUpDown, Search, Gamepad2 } from 'lucide-react';

export type Theme = 'gaming' | 'slate';

export default function App() {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortOption, setSortOption] = useState<SortOption>('popular');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [recentlyPlayedIds, setRecentlyPlayedIds] = useState<string[]>([]);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('slate');

  // Initial load
  useEffect(() => {
    const loadedGames = getAllGames();
    setGames(loadedGames);
    setFavoriteIds(getFavoriteIds());
    setRecentlyPlayedIds(getRecentlyPlayedIds());

    // Check hash for direct game link
    const hash = window.location.hash.replace('#game=', '');
    if (hash) {
      const match = loadedGames.find((g) => g.id === hash);
      if (match) {
        setSelectedGame(match);
        addRecentlyPlayedId(match.id);
      }
    }
  }, []);

  // Update URL hash when selecting or exiting game
  const handleSelectGame = (game: Game) => {
    setSelectedGame(game);
    window.location.hash = `game=${game.id}`;
    const updatedRecent = addRecentlyPlayedId(game.id);
    setRecentlyPlayedIds(updatedRecent);
  };

  const handleBackToCatalog = () => {
    setSelectedGame(null);
    window.location.hash = '';
  };

  // Favorite toggle
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = toggleFavoriteId(id);
    setFavoriteIds(updated);
  };

  // Add custom game
  const handleAddCustomGame = (input: CustomGameInput) => {
    const created = saveCustomGame(input);
    const updatedList = getAllGames();
    setGames(updatedList);
    handleSelectGame(created);
  };

  // Filter & Sort logic
  const filteredAndSortedGames = useMemo(() => {
    let result = [...games];

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q)) ||
          g.description.toLowerCase().includes(q)
      );
    }

    // Filter by Category
    if (activeCategory === 'Favorites') {
      result = result.filter((g) => favoriteIds.includes(g.id));
    } else if (activeCategory === 'Recent') {
      result = result.filter((g) => recentlyPlayedIds.includes(g.id));
    } else if (activeCategory !== 'All') {
      result = result.filter((g) => g.category === activeCategory);
    }

    // Sort
    result.sort((a, b) => {
      if (sortOption === 'popular') return b.plays - a.plays;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'alphabetical') return a.title.localeCompare(b.title);
      return 0;
    });

    return result;
  }, [games, searchQuery, activeCategory, sortOption, favoriteIds, recentlyPlayedIds]);

  // Featured Game for Hero section
  const featuredGame = useMemo(() => {
    return games.find((g) => g.featured) || games[0];
  }, [games]);

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans transition-colors ${
      theme === 'gaming' ? 'selection:bg-cyan-500 selection:text-slate-950' : 'selection:bg-emerald-500 selection:text-slate-950'
    }`}>
      
      {/* Top Navbar */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenJsonModal={() => setIsJsonModalOpen(true)}
        theme={theme}
        setTheme={setTheme}
        favoritesCount={favoriteIds.length}
        onSelectCategory={setActiveCategory}
        activeCategory={activeCategory}
        totalGames={games.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* IF A GAME IS SELECTED: RENDER GAME PLAYER */}
        {selectedGame ? (
          <GamePlayer
            game={selectedGame}
            onBack={handleBackToCatalog}
            isFavorite={favoriteIds.includes(selectedGame.id)}
            onToggleFavorite={handleToggleFavorite}
            relatedGames={games.filter((g) => g.id !== selectedGame.id && g.category === selectedGame.category)}
            onSelectGame={handleSelectGame}
          />
        ) : (
          /* CATALOG HOME VIEW */
          <>
            {/* HERO SPOTLIGHT BANNER (Only shown when not searching & on 'All' category) */}
            {!searchQuery && activeCategory === 'All' && featuredGame && (
              <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/90 shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-t via-slate-950/70 from-slate-950 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
                
                <img
                  src={featuredGame.thumbnail}
                  alt={featuredGame.title}
                  className="w-full h-[320px] sm:h-[400px] object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 z-20 space-y-3 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold font-mono uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      FEATURED GAME
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {featuredGame.category}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight">
                    {featuredGame.title}
                  </h1>

                  <p className="text-slate-300 text-sm sm:text-base line-clamp-2 leading-relaxed">
                    {featuredGame.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => handleSelectGame(featuredGame)}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-xl shadow-emerald-500/20 hover:scale-105 transition cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>PLAY NOW</span>
                    </button>

                    <button
                      onClick={() => setIsJsonModalOpen(true)}
                      className="px-4 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm font-mono flex items-center gap-2 transition"
                    >
                      <span>Inspect iframe in games.json</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* CATEGORY PILLS BAR */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
                
                {/* Category Selector Pills */}
                <CategoryPills
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                  favoritesCount={favoriteIds.length}
                  recentCount={recentlyPlayedIds.length}
                />

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs text-slate-400 font-mono">Sort:</span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="bg-slate-800/80 border border-slate-700/80 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="alphabetical">Alphabetical</option>
                  </select>
                </div>

              </div>
            </div>

            {/* RESULTS COUNT & SEARCH HEADER */}
            {searchQuery && (
              <div className="flex items-center justify-between text-sm text-slate-400 font-mono">
                <span>
                  Showing results for "<strong className="text-emerald-400">{searchQuery}</strong>" ({filteredAndSortedGames.length} found)
                </span>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-slate-500 hover:text-slate-300 underline"
                >
                  Clear Search
                </button>
              </div>
            )}

            {/* GAMES GRID */}
            {filteredAndSortedGames.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredAndSortedGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onSelectGame={handleSelectGame}
                    isFavorite={favoriteIds.includes(game.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              /* EMPTY STATE */
              <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-4 max-w-md mx-auto">
                <div className="p-4 rounded-full bg-slate-800/80 w-16 h-16 mx-auto flex items-center justify-center text-slate-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-200">No Games Found</h3>
                <p className="text-xs text-slate-400 px-6">
                  {activeCategory === 'Favorites'
                    ? "You haven't saved any games to your favorites list yet. Click the heart icon on any game card to add it!"
                    : activeCategory === 'Recent'
                    ? "You haven't played any games recently. Click on any game card above to start playing!"
                    : `No unblocked games matched your filter criteria.`}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition"
                  >
                    View All Games
                  </button>
                </div>
              </div>
            )}

          </>
        )}

      </main>

      {/* FOOTER */}
      <Footer
        totalGames={games.length}
        onOpenJsonModal={() => setIsJsonModalOpen(true)}
        onAddModal={() => setIsAddModalOpen(true)}
        onSelectCategory={setActiveCategory}
      />

      {/* MODALS */}
      <AddGameModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddGame={handleAddCustomGame}
      />

      <JsonViewerModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        games={games}
      />

    </div>
  );
}
