// ============================================
// WealthWorld — Big Map (40 Tiles, up to 8 players)
// ============================================
// Board layout: 10 tiles per side, clockwise from GO (bottom-right corner)

import { TILE_TYPE, COLOR_GROUP } from './constants';

const bigMap = [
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
  // Index 1: Nairobi
  {
    id: 1,
    name: 'Nairobi',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.BROWN,
    country: 'Kenya',
    flag: '🇰🇪',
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
  // Index 3: Lagos
  {
    id: 3,
    name: 'Lagos',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.BROWN,
    country: 'Nigeria',
    flag: '🇳🇬',
    price: 80,
    rent: [4, 20, 60, 180, 320, 450],
    housePrice: 50,
    mortgage: 40,
  },
  // Index 4: Income Tax
  {
    id: 4,
    name: 'Income Tax',
    type: TILE_TYPE.TAX,
    side: 'bottom',
    icon: '💰',
    amount: 200,
    description: 'Pay 200 WC income tax',
  },
  // Index 5: Dubai Intl Airport
  {
    id: 5,
    name: 'Dubai Intl',
    type: TILE_TYPE.AIRPORT,
    side: 'bottom',
    icon: '✈️',
    price: 200,
    mortgage: 100,
  },
  // Index 6: Mumbai
  {
    id: 6,
    name: 'Mumbai',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.LIGHT_BLUE,
    country: 'India',
    flag: '🇮🇳',
    price: 100,
    rent: [6, 30, 90, 270, 400, 550],
    housePrice: 50,
    mortgage: 50,
  },
  // Index 7: Chance
  {
    id: 7,
    name: 'Chance',
    type: TILE_TYPE.CHANCE,
    side: 'bottom',
    icon: '❓',
  },
  // Index 8: Bangkok
  {
    id: 8,
    name: 'Bangkok',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.LIGHT_BLUE,
    country: 'Thailand',
    flag: '🇹🇭',
    price: 120,
    rent: [8, 40, 100, 300, 450, 600],
    housePrice: 50,
    mortgage: 60,
  },
  // Index 9: Jakarta
  {
    id: 9,
    name: 'Jakarta',
    type: TILE_TYPE.PROPERTY,
    side: 'bottom',
    group: COLOR_GROUP.LIGHT_BLUE,
    country: 'Indonesia',
    flag: '🇮🇩',
    price: 140,
    rent: [10, 50, 150, 450, 625, 750],
    housePrice: 50,
    mortgage: 70,
  },

  // ===== LEFT COLUMN (bottom to top) =====
  // Index 10: Jail / Just Visiting
  {
    id: 10,
    name: 'Jail',
    type: TILE_TYPE.JAIL,
    side: 'left',
    corner: true,
    description: 'Just Visiting / In Jail',
    icon: '🔒',
  },
  // Index 11: Buenos Aires
  {
    id: 11,
    name: 'Buenos Aires',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PINK,
    country: 'Argentina',
    flag: '🇦🇷',
    price: 140,
    rent: [10, 50, 150, 450, 625, 750],
    housePrice: 100,
    mortgage: 70,
  },
  // Index 12: Global Power Co.
  {
    id: 12,
    name: 'Global Power Co.',
    type: TILE_TYPE.UTILITY,
    side: 'left',
    icon: '⚡',
    price: 150,
    mortgage: 75,
  },
  // Index 13: São Paulo
  {
    id: 13,
    name: 'São Paulo',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PINK,
    country: 'Brazil',
    flag: '🇧🇷',
    price: 160,
    rent: [12, 60, 180, 500, 700, 900],
    housePrice: 100,
    mortgage: 80,
  },
  // Index 14: Mexico City
  {
    id: 14,
    name: 'Mexico City',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PINK,
    country: 'Mexico',
    flag: '🇲🇽',
    price: 180,
    rent: [14, 70, 200, 550, 750, 950],
    housePrice: 100,
    mortgage: 90,
  },
  // Index 15: Heathrow Airport
  {
    id: 15,
    name: 'Heathrow',
    type: TILE_TYPE.AIRPORT,
    side: 'left',
    icon: '✈️',
    price: 200,
    mortgage: 100,
  },
  // Index 16: Istanbul
  {
    id: 16,
    name: 'Istanbul',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PURPLE,
    country: 'Turkey',
    flag: '🇹🇷',
    price: 200,
    rent: [16, 80, 220, 600, 800, 1000],
    housePrice: 100,
    mortgage: 100,
  },
  // Index 17: Community Chest
  {
    id: 17,
    name: 'Community Chest',
    type: TILE_TYPE.CHEST,
    side: 'left',
    icon: '📦',
  },
  // Index 18: Dubai
  {
    id: 18,
    name: 'Dubai',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PURPLE,
    country: 'UAE',
    flag: '🇦🇪',
    price: 220,
    rent: [18, 90, 250, 700, 875, 1050],
    housePrice: 100,
    mortgage: 110,
  },
  // Index 19: Singapore
  {
    id: 19,
    name: 'Singapore',
    type: TILE_TYPE.PROPERTY,
    side: 'left',
    group: COLOR_GROUP.PURPLE,
    country: 'Singapore',
    flag: '🇸🇬',
    price: 240,
    rent: [20, 100, 300, 750, 925, 1100],
    housePrice: 100,
    mortgage: 120,
  },

  // ===== TOP ROW (left to right) =====
  // Index 20: Free Parking
  {
    id: 20,
    name: 'Free Parking',
    type: TILE_TYPE.FREE_PARKING,
    side: 'top',
    corner: true,
    description: 'Collect accumulated tax pool',
    icon: '🅿️',
  },
  // Index 21: Tokyo
  {
    id: 21,
    name: 'Tokyo',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.ORANGE,
    country: 'Japan',
    flag: '🇯🇵',
    price: 260,
    rent: [22, 110, 330, 800, 975, 1150],
    housePrice: 150,
    mortgage: 130,
  },
  // Index 22: Chance
  {
    id: 22,
    name: 'Chance',
    type: TILE_TYPE.CHANCE,
    side: 'top',
    icon: '❓',
  },
  // Index 23: Osaka
  {
    id: 23,
    name: 'Osaka',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.ORANGE,
    country: 'Japan',
    flag: '🇯🇵',
    price: 280,
    rent: [24, 120, 360, 850, 1025, 1200],
    housePrice: 150,
    mortgage: 140,
  },
  // Index 24: Seoul
  {
    id: 24,
    name: 'Seoul',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.ORANGE,
    country: 'South Korea',
    flag: '🇰🇷',
    price: 300,
    rent: [26, 130, 390, 900, 1100, 1275],
    housePrice: 150,
    mortgage: 150,
  },
  // Index 25: JFK Airport
  {
    id: 25,
    name: 'JFK',
    type: TILE_TYPE.AIRPORT,
    side: 'top',
    icon: '✈️',
    price: 200,
    mortgage: 100,
  },
  // Index 26: Sydney
  {
    id: 26,
    name: 'Sydney',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.RED,
    country: 'Australia',
    flag: '🇦🇺',
    price: 300,
    rent: [26, 130, 390, 900, 1100, 1275],
    housePrice: 150,
    mortgage: 150,
  },
  // Index 27: Melbourne
  {
    id: 27,
    name: 'Melbourne',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.RED,
    country: 'Australia',
    flag: '🇦🇺',
    price: 320,
    rent: [28, 150, 450, 1000, 1200, 1400],
    housePrice: 150,
    mortgage: 160,
  },
  // Index 28: World Water Works
  {
    id: 28,
    name: 'World Water Works',
    type: TILE_TYPE.UTILITY,
    side: 'top',
    icon: '💧',
    price: 150,
    mortgage: 75,
  },
  // Index 29: Cape Town
  {
    id: 29,
    name: 'Cape Town',
    type: TILE_TYPE.PROPERTY,
    side: 'top',
    group: COLOR_GROUP.RED,
    country: 'South Africa',
    flag: '🇿🇦',
    price: 340,
    rent: [30, 160, 480, 1050, 1250, 1450],
    housePrice: 150,
    mortgage: 170,
  },

  // ===== RIGHT COLUMN (top to bottom) =====
  // Index 30: Go To Jail
  {
    id: 30,
    name: 'Go To Jail',
    type: TILE_TYPE.GO_TO_JAIL,
    side: 'right',
    corner: true,
    description: 'Go directly to Jail!',
    icon: '🚔',
  },
  // Index 31: Rome
  {
    id: 31,
    name: 'Rome',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GOLD,
    country: 'Italy',
    flag: '🇮🇹',
    price: 340,
    rent: [30, 160, 480, 1050, 1250, 1450],
    housePrice: 200,
    mortgage: 170,
  },
  // Index 32: Paris
  {
    id: 32,
    name: 'Paris',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GOLD,
    country: 'France',
    flag: '🇫🇷',
    price: 360,
    rent: [32, 170, 510, 1100, 1300, 1500],
    housePrice: 200,
    mortgage: 180,
  },
  // Index 33: Community Chest
  {
    id: 33,
    name: 'Community Chest',
    type: TILE_TYPE.CHEST,
    side: 'right',
    icon: '📦',
  },
  // Index 34: London
  {
    id: 34,
    name: 'London',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GOLD,
    country: 'UK',
    flag: '🇬🇧',
    price: 380,
    rent: [35, 175, 500, 1100, 1300, 1500],
    housePrice: 200,
    mortgage: 190,
  },
  // Index 35: Tokyo Haneda Airport
  {
    id: 35,
    name: 'Tokyo Haneda',
    type: TILE_TYPE.AIRPORT,
    side: 'right',
    icon: '✈️',
    price: 200,
    mortgage: 100,
  },
  // Index 36: Chance
  {
    id: 36,
    name: 'Chance',
    type: TILE_TYPE.CHANCE,
    side: 'right',
    icon: '❓',
  },
  // Index 37: Shanghai
  {
    id: 37,
    name: 'Shanghai',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GREEN,
    country: 'China',
    flag: '🇨🇳',
    price: 400,
    rent: [40, 200, 600, 1400, 1700, 2000],
    housePrice: 200,
    mortgage: 200,
  },
  // Index 38: Luxury Tax
  {
    id: 38,
    name: 'Luxury Tax',
    type: TILE_TYPE.TAX,
    side: 'right',
    icon: '💎',
    amount: 100,
    description: 'Pay 100 WC luxury tax',
  },
  // Index 39: New York
  {
    id: 39,
    name: 'New York',
    type: TILE_TYPE.PROPERTY,
    side: 'right',
    group: COLOR_GROUP.GREEN,
    country: 'USA',
    flag: '🇺🇸',
    price: 450,
    rent: [50, 200, 600, 1400, 1700, 2000],
    housePrice: 200,
    mortgage: 225,
  },
];

// Property group definitions for big map
export const bigMapGroups = {
  [COLOR_GROUP.BROWN]: [1, 3],
  [COLOR_GROUP.LIGHT_BLUE]: [6, 8, 9],
  [COLOR_GROUP.PINK]: [11, 13, 14],
  [COLOR_GROUP.PURPLE]: [16, 18, 19],
  [COLOR_GROUP.ORANGE]: [21, 23, 24],
  [COLOR_GROUP.RED]: [26, 27, 29],
  [COLOR_GROUP.GOLD]: [31, 32, 34],
  [COLOR_GROUP.GREEN]: [37, 39],
};

// Map config
export const BIG_MAP_CONFIG = {
  tilesPerSide: 10, // including corners
  totalTiles: 40,
  airports: [5, 15, 25, 35],
  utilities: [12, 28],
  chances: [7, 22, 36],
  chests: [2, 17, 33],
  taxes: [4, 38],
};

export default bigMap;
