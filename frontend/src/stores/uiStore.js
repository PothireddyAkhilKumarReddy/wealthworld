import { create } from 'zustand';

const useUiStore = create((set) => ({
  isRulesOpen: false,
  isSettingsOpen: false,
  isChatOpen: false,
  selectedTileId: null, // For viewing a property card without landing on it
  
  toggleRules: () => set((state) => ({ isRulesOpen: !state.isRulesOpen })),
  toggleSettings: () => set((state) => ({ isSettingsOpen: !state.isSettingsOpen })),
  toggleChat: () => set((state) => ({ isChatOpen: !state.isChatOpen })),
  setSelectedTileId: (id) => set({ selectedTileId: id }),
}));

export default useUiStore;
