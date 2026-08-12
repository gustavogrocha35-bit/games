export type Category = 
  | 'All' 
  | 'Action' 
  | 'Arcade' 
  | 'Puzzle' 
  | 'Sports' 
  | 'Retro' 
  | 'Strategy' 
  | 'Driving' 
  | 'Casual' 
  | 'Favorites' 
  | 'Recent';

export interface GameControl {
  key: string;
  action: string;
}

export interface Game {
  id: string;
  title: string;
  category: Exclude<Category, 'All' | 'Favorites' | 'Recent'>;
  thumbnail: string;
  iframeUrl: string;
  srcDoc?: string; // Embedded HTML5 fallback srcDoc to guarantee 100% unblocked playability
  description: string;
  controls: GameControl[];
  rating: number; // e.g. 4.8
  ratingCount: number;
  plays: number;
  tags: string[];
  featured?: boolean;
  developer?: string;
  isCustom?: boolean;
}

export interface CustomGameInput {
  title: string;
  category: Exclude<Category, 'All' | 'Favorites' | 'Recent'>;
  iframeUrl: string;
  thumbnail?: string;
  description: string;
  controlsStr?: string;
  tagsStr?: string;
}

export type SortOption = 'popular' | 'rating' | 'newest' | 'alphabetical';
