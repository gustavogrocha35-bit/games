import { Game, CustomGameInput } from '../types';
import defaultGamesData from '../data/games.json';

const FAVORITES_KEY = 'ubg_favorites_v1';
const RECENT_KEY = 'ubg_recently_played_v1';
const CUSTOM_GAMES_KEY = 'ubg_custom_games_v1';

export function getFavoriteIds(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteId(id: string): string[] {
  const current = getFavoriteIds();
  const exists = current.includes(id);
  const updated = exists ? current.filter((item) => item !== id) : [...current, id];
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save favorites', e);
  }
  return updated;
}

export function getRecentlyPlayedIds(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecentlyPlayedId(id: string): string[] {
  const current = getRecentlyPlayedIds().filter((item) => item !== id);
  const updated = [id, ...current].slice(0, 12);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save recently played', e);
  }
  return updated;
}

export function getCustomGames(): Game[] {
  try {
    const raw = localStorage.getItem(CUSTOM_GAMES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomGame(input: CustomGameInput): Game {
  const existing = getCustomGames();
  const controls = input.controlsStr
    ? input.controlsStr.split(',').map((item) => {
        const [k, v] = item.split(':');
        return { key: (k || 'Key').trim(), action: (v || k || 'Action').trim() };
      })
    : [{ key: 'Mouse/Keyboard', action: 'Standard Game Controls' }];

  const tags = input.tagsStr
    ? input.tagsStr.split(',').map((t) => t.trim()).filter(Boolean)
    : ['Custom', 'User Added'];

  const newGame: Game = {
    id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: input.title.trim() || 'Custom Game',
    category: input.category,
    thumbnail: input.thumbnail?.trim() || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    iframeUrl: input.iframeUrl.trim(),
    description: input.description.trim() || 'Custom unblocked iframe game.',
    controls,
    rating: 5.0,
    ratingCount: 1,
    plays: 1,
    tags,
    isCustom: true,
  };

  const updated = [newGame, ...existing];
  try {
    localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save custom game', e);
  }
  return newGame;
}

export function getAllGames(): Game[] {
  const defaults = defaultGamesData as Game[];
  const custom = getCustomGames();
  // Merge unique by ID
  const map = new Map<string, Game>();
  [...custom, ...defaults].forEach((g) => {
    if (!map.has(g.id)) map.set(g.id, g);
  });
  return Array.from(map.values());
}
