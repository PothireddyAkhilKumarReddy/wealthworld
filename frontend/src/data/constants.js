// ============================================
// WealthWorld — Game Constants
// ============================================

// Tile Types
export const TILE_TYPE = {
  PROPERTY: 'property',
  AIRPORT: 'airport',
  UTILITY: 'utility',
  CHANCE: 'chance',
  CHEST: 'chest',
  TAX: 'tax',
  GO: 'go',
  JAIL: 'jail',
  FREE_PARKING: 'free_parking',
  GO_TO_JAIL: 'go_to_jail',
};

// Property Color Groups
export const COLOR_GROUP = {
  BROWN: 'brown',
  LIGHT_BLUE: 'lightBlue',
  PINK: 'pink',
  PURPLE: 'purple',
  ORANGE: 'orange',
  RED: 'red',
  GOLD: 'gold',
  GREEN: 'green',
  NAVY: 'navy',
};

// Color group display colors
export const GROUP_COLORS = {
  [COLOR_GROUP.BROWN]: '#8B4513',
  [COLOR_GROUP.LIGHT_BLUE]: '#4FC3F7',
  [COLOR_GROUP.PINK]: '#F48FB1',
  [COLOR_GROUP.PURPLE]: '#AB47BC',
  [COLOR_GROUP.ORANGE]: '#FF9800',
  [COLOR_GROUP.RED]: '#EF5350',
  [COLOR_GROUP.GOLD]: '#FFD600',
  [COLOR_GROUP.GREEN]: '#66BB6A',
  [COLOR_GROUP.NAVY]: '#1565C0',
};

// Game defaults
export const GAME_DEFAULTS = {
  STARTING_MONEY: 1500,
  GO_SALARY: 300,
  JAIL_FEE: 50,
  INCOME_TAX: 200,
  LUXURY_TAX: 100,
  MAX_HOUSES: 4,
  MAX_HOTELS: 1,
  TOTAL_HOUSES: 32,
  TOTAL_HOTELS: 12,
  MORTGAGE_RATE: 0.5,      // 50% of buy price
  UNMORTGAGE_INTEREST: 0.1, // 10% interest
  RECONNECT_TIMEOUT: 60,    // seconds
  ROOM_CLEANUP_TIME: 120,   // seconds (2 minutes)
};

// Room config options
export const ROOM_CONFIG = {
  STARTING_MONEY_OPTIONS: [1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000],
  TURN_TIMER_OPTIONS: [30, 60, 90, 0], // 0 = unlimited
  MAP_SIZES: {
    SMALL: { id: 'small', label: 'Small Map', maxPlayers: 4, tiles: 28 },
    BIG: { id: 'big', label: 'Big Map', maxPlayers: 8, tiles: 40 },
  },
};

// Player token colors
export const PLAYER_COLORS = [
  { id: 0, name: 'Crimson', hex: '#DC2626', light: '#FCA5A5' },
  { id: 1, name: 'Ocean', hex: '#2563EB', light: '#93C5FD' },
  { id: 2, name: 'Emerald', hex: '#059669', light: '#6EE7B7' },
  { id: 3, name: 'Amber', hex: '#D97706', light: '#FCD34D' },
  { id: 4, name: 'Violet', hex: '#7C3AED', light: '#C4B5FD' },
  { id: 5, name: 'Rose', hex: '#DB2777', light: '#F9A8D4' },
  { id: 6, name: 'Teal', hex: '#0D9488', light: '#5EEAD4' },
  { id: 7, name: 'Slate', hex: '#475569', light: '#CBD5E1' },
];

// Player avatars (emoji-based for simplicity)
export const PLAYER_AVATARS = ['🚀', '🎯', '💎', '⚡', '🌟', '🔥', '🎪', '🏆'];

// Airport names
export const AIRPORTS = {
  SMALL: ['Dubai Intl ✈️', 'Heathrow ✈️'],
  BIG: ['Dubai Intl ✈️', 'Heathrow ✈️', 'JFK ✈️', 'Tokyo Haneda ✈️'],
};

// Airport rent based on count owned
export const AIRPORT_RENT = {
  1: 25,
  2: 50,
  3: 100,
  4: 200,
};

// Utility names
export const UTILITIES = {
  POWER: { name: 'Global Power Co.', icon: '⚡' },
  WATER: { name: 'World Water Works', icon: '💧' },
};

// Utility rent multipliers
export const UTILITY_MULTIPLIER = {
  1: 4,  // 4x dice roll
  2: 10, // 10x dice roll
};

// Game phases
export const GAME_PHASE = {
  WAITING: 'waiting',       // In lobby
  PLAYING: 'playing',       // Game in progress
  FINISHED: 'finished',     // Game over
};

// Turn phases
export const TURN_PHASE = {
  PRE_ROLL: 'pre_roll',     // Before rolling dice
  ROLLED: 'rolled',         // After rolling, before action
  ACTION: 'action',         // Choosing to buy/auction/pass
  POST_ACTION: 'post_action', // Building, trading, mortgage
  JAIL_DECISION: 'jail_decision', // Deciding how to leave jail
};

// Trade status
export const TRADE_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  COUNTER: 'counter',
  CANCELLED: 'cancelled',
};

// Trade types
export const TRADE_TYPE = {
  DIRECT: 'direct',
  OPEN: 'open',
};
