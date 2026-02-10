
import { create } from 'zustand';
import { AppState, AppMode, CarConfig, RangeParams } from '../types';

export const useConfigStore = create<AppState>((set, get) => ({
  mode: 'config',
  config: {
    color: '#2563EB', // Electric Blue
    rims: 'standard',
    interior: 'dark',
    doorOpen: false,
  },
  rangeParams: {
    speed: 100,
    ac: 1,
    terrain: 0,
  },
  setMode: (mode: AppMode) => set({ mode }),
  updateConfig: (updates: Partial<CarConfig>) => 
    set((state) => ({ config: { ...state.config, ...updates } })),
  updateRangeParams: (updates: Partial<RangeParams>) => 
    set((state) => ({ rangeParams: { ...state.rangeParams, ...updates } })),
  
  calculateRange: () => {
    const { speed, ac, terrain } = get().rangeParams;
    const baseRange = 450;
    // Mock algorithm
    const range = baseRange - (speed * 0.8) - (ac * 25) - (terrain * 40);
    return Math.max(0, Math.round(range));
  },

  calculatePrice: () => {
    const { config } = get();
    let price = 45000;
    if (config.rims === 'sport') price += 2500;
    if (config.color !== '#2563EB') price += 1200;
    return price;
  },
}));
