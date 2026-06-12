// ============================================
// WealthWorld — Small Map (28 Tiles, up to 4 players)
// ============================================
// Board layout: 7 tiles per side, clockwise from GO (bottom-right corner)

import { TILE_TYPE, COLOR_GROUP } from './constants';

const smallMap = [
  // ===== BOTTOM ROW (right to left) =====
  // Index 0: GO
  {
    id: 0,
    name: 'GO',
    type: TILE_TYPE.GO,
    side: 'bottom',
    corner: true,
    description: 'Collect 300 WC as you pass',
    icon: '➡️',
  },
  // Index 1: Cairo
  {
    id: 1,
    name: 'Cairo',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.BROWN,
    country: 'Egypt',
    flag: '🇪🇬',
    price: 60,
    rent: [2, 10, 30, 90, 160, 250],
    housePrice: 50,
    mortgage: 30,
  },
  // Index 2: Community Chest
  {
    id: 2,
    name: 'Community Chest',
    type: TILE_TYPE.CHEST,
    side: 'bottom',
    icon: '📦',
  },
  // Index 3: Nairobi
  {
    id: 3,
    name: 'Nairobi',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.BROWN,
    country: 'Kenya',
    flag: '🇰🇪',
    price: 80,
    rent: [4, 20, 60, 180, 320, 450],
    housePrice: 50,
    mortgage: 40,
  },
  // Index 4: Chance
  {
    id: 4,
    name: 'Chance',
    type: TILE_TYPE.CHANCE,
    side: 'bottom',
    icon: '❓',
  },
  // Index 5: Lagos
  {
    id: 5,
    name: 'Lagos',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.LIGHT_BLUE,
    country: 'Nigeria',
    flag: '🇳🇬',
    price: 100,
    rent: [6, 30, 90, 270, 400, 550],
    housePrice: 50,
    mortgage: 50,
  },
  // ===== LEFT COLUMN (bottom to top) =====
  // Index 6: Jail / Just Visiting
  {
    id: 6,
    name: 'Jail',
    type: TILE_TYPE.JAIL,
    side: 'left',
    corner: true,
    description: 'Just Visiting / In Jail',
    icon: '🔒',
  },
  // Index 7: Bangkok
  {
    id: 7,
    name: 'Bangkok',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.LIGHT_BLUE,
    country: 'Thailand',
    flag: '🇹🇭',
    price: 120,
    rent: [8, 40, 100, 300, 450, 600],
    housePrice: 50,
    mortgage: 60,
  },
  // Index 8: Mumbai
  {
    id: 8,
    name: 'Mumbai',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.LIGHT_BLUE,
    country: 'India',
    flag: '🇮🇳',
    price: 140,
    rent: [10, 50, 150, 450, 625, 750],
    housePrice: 100,
    mortgage: 70,
  },
  // Index 9: Airport 1
  {
    id: 9,
    name: 'Dubai Intl',
    type: TILE_TYPE.AIRPORT,
    side: 'left',
    icon: '✈️',
    price: 200,
    mortgage: 100,
  },
  // Index 10: Istanbul
  {
    id: 10,
    name: 'Istanbul',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PURPLE,
    country: 'Turkey',
    flag: '🇹🇷',
    price: 160,
    rent: [12, 60, 180, 500, 700, 900],
    housePrice: 100,
    mortgage: 80,
  },
  // Index 11: Dubai
  {
    id: 11,
    name: 'Dubai',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PURPLE,
    country: 'UAE',
    flag: '🇦🇪',
    price: 180,
    rent: [14, 70, 200, 550, 750, 950],
    housePrice: 100,
    mortgage: 90,
  },
  // ===== TOP ROW (left to right) =====
  // Index 12: Free Parking
  {
    id: 12,
    name: 'Free Parking',
    type: TILE_TYPE.FREE_PARKING,
    side: 'top',
    corner: true,
    description: 'Collect accumulated tax pool',
    icon: '🅿️',
  },
  // Index 13: Sydney
  {
    id: 13,
    name: 'Sydney',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.RED,
    country: 'Australia',
    flag: '🇦🇺',
    price: 200,
    rent: [16, 80, 220, 600, 800, 1000],
    housePrice: 150,
    mortgage: 100,
  },
  // Index 14: Chance
  {
    id: 14,
    name: 'Chance',
    type: TILE_TYPE.CHANCE,
    side: 'top',
    icon: '❓',
  },
  // Index 15: Seoul
  {
    id: 15,
    name: 'Seoul',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.RED,
    country: 'South Korea',
    flag: '🇰🇷',
    price: 220,
    rent: [18, 90, 250, 700, 875, 1050],
    housePrice: 150,
    mortgage: 110,
  },
  // Index 16: Tokyo
  {
    id: 16,
    name: 'Tokyo',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.ORANGE,
    country: 'Japan',
    flag: '🇯🇵',
    price: 240,
    rent: [20, 100, 300, 750, 925, 1100],
    housePrice: 150,
    mortgage: 120,
  },
  // Index 17: Community Chest
  {
    id: 17,
    name: 'Community Chest',
    type: TILE_TYPE.CHEST,
    side: 'top',
    icon: '📦',
  },
  // ===== RIGHT COLUMN (top to bottom) =====
  // Index 18: Go To Jail
  {
    id: 18,
    name: 'Go To Jail',
    type: TILE_TYPE.GO_TO_JAIL,
    side: 'right',
    corner: true,
    description: 'Go directly to Jail!',
    icon: '🚔',
  },
  // Index 19: Hong Kong
  {
    id: 19,
    name: 'Hong Kong',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GOLD,
    country: 'China',
    flag: '🇭🇰',
    price: 280,
    rent: [24, 120, 360, 850, 1025, 1200],
    housePrice: 150,
    mortgage: 140,
  },
  // Index 20: Shanghai
  {
    id: 20,
    name: 'Shanghai',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GOLD,
    country: 'China',
    flag: '🇨🇳',
    price: 300,
    rent: [26, 130, 390, 900, 1100, 1275],
    housePrice: 200,
    mortgage: 150,
  },
  // Index 21: Luxury Tax
  {
    id: 21,
    name: 'Luxury Tax',
    type: TILE_TYPE.TAX,
    side: 'right',
    icon: '💎',
    amount: 100,
    description: 'Pay 100 WC luxury tax',
  },
  // Index 22: Airport 2
  {
    id: 22,
    name: 'Heathrow',
    type: TILE_TYPE.AIRPORT,
    side: 'right',
    icon: '✈️',
    price: 200,
    mortgage: 100,
  },
  // Index 23: Los Angeles
  {
    id: 23,
    name: 'Los Angeles',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.NAVY,
    country: 'USA',
    flag: '🇺🇸',
    price: 350,
    rent: [35, 175, 500, 1100, 1300, 1500],
    housePrice: 200,
    mortgage: 175,
  },
  // Index 24: Community Chest
  {
    id: 24,
    name: 'Community Chest',
    type: TILE_TYPE.CHEST,
    side: 'right',
    icon: '📦',
  },
  // Index 25: New York
  {
    id: 25,
    name: 'New York',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.NAVY,
    country: 'USA',
    flag: '🇺🇸',
    price: 400,
    rent: [50, 200, 600, 1400, 1700, 2000],
    housePrice: 200,
    mortgage: 200,
  },
];

// Property group definitions for this map
export const smallMapGroups = {
  [COLOR_GROUP.BROWN]: [1, 3],
  [COLOR_GROUP.LIGHT_BLUE]: [5, 7, 8],
  [COLOR_GROUP.PURPLE]: [10, 11],
  [COLOR_GROUP.RED]: [13, 15],
  [COLOR_GROUP.ORANGE]: [16],
  [COLOR_GROUP.GOLD]: [19, 20],
  [COLOR_GROUP.NAVY]: [23, 25],
};

// Total tiles per side (including corners shared)
export const SMALL_MAP_CONFIG = {
  tilesPerSide: 7,  // including corners
  totalTiles: 26,   // actual count (corners counted once)
  airports: [9, 22],
  utilities: [],
  chances: [4, 14],
  chests: [2, 17, 24],
  taxes: [21],
};

export default smallMap;
