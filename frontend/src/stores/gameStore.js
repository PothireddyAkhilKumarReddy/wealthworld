import { create } from 'zustand';
import { GAME_PHASE, TURN_PHASE } from '../data/constants';

const useGameStore = create((set, get) => ({
  // Room context
  roomId: null,
  isHost: false,
  roomConfig: null,

  // Game State
  gamePhase: GAME_PHASE.WAITING,
  players: [], // { id, name, color, avatar, money, position, inJail, jailTurns, properties: [], cards: [] }
  currentPlayerIndex: 0,
  turnPhase: TURN_PHASE.PRE_ROLL,
  
  diceValues: [1, 1],
  doublesCount: 0,
  
  mapConfig: null, // the selected map array (smallMap or bigMap)
  properties: {},  // { tileId: { ownerId: string|null, houses: number, hotel: boolean, mortgaged: boolean } }
  
  availableHouses: 32,
  availableHotels: 12,
  
  freeParkingPool: 0,
  
  log: [], // { timestamp, message, type }
  
  // Actions
  setRoomConfig: (config) => set({ roomConfig: config }),
  setMapConfig: (map) => set({ mapConfig: map }),
  setGamePhase: (phase) => set({ gamePhase: phase }),
  
  initGame: (players, config, mapData) => {
    const initialProperties = {};
    mapData.forEach(tile => {
      if (tile.type === 'property' || tile.type === 'airport' || tile.type === 'utility') {
        initialProperties[tile.id] = { ownerId: null, houses: 0, hotel: false, mortgaged: false };
      }
    });

    // Players initialized with starting money at GO (index 0)
    const initializedPlayers = players.map((p, i) => ({
      ...p,
      money: config.startingMoney,
      position: 0,
      inJail: false,
      jailTurns: 0,
      properties: [],
      cards: [],
      bankrupt: false,
      order: i
    }));

    set({
      roomConfig: config,
      mapConfig: mapData,
      gamePhase: GAME_PHASE.PLAYING,
      players: initializedPlayers,
      currentPlayerIndex: 0,
      turnPhase: TURN_PHASE.PRE_ROLL,
      diceValues: [1, 1],
      doublesCount: 0,
      properties: initialProperties,
      availableHouses: 32,
      availableHotels: 12,
      freeParkingPool: 0,
      log: [{ timestamp: Date.now(), message: 'Game started!', type: 'system' }]
    });
  },

  addLog: (message, type = 'info') => set((state) => ({
    log: [...state.log, { timestamp: Date.now(), message, type }]
  })),

  // Modals / UI State bound to game
  activeModal: null, // { type: 'buy'|'pay_rent'|'chance'|'trade'|'auction', data: any }
  setActiveModal: (modal) => set({ activeModal: modal }),

  // Basic player updates
  updatePlayer: (playerId, updates) => set((state) => ({
    players: state.players.map(p => p.id === playerId ? { ...p, ...updates } : p)
  })),

  updateProperty: (tileId, updates) => set((state) => ({
    properties: {
      ...state.properties,
      [tileId]: { ...state.properties[tileId], ...updates }
    }
  })),

  // Game Engine Hooks will use these primitive setters
  setTurnPhase: (phase) => set({ turnPhase: phase }),
  setDiceValues: (values) => set({ diceValues: values }),
  setDoublesCount: (count) => set({ doublesCount: count }),
  setCurrentPlayerIndex: (index) => set({ currentPlayerIndex: index }),

}));

export default useGameStore;
