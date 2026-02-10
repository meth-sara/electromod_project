
export type AppMode = 'config' | 'drive';

export interface CarConfig {
  color: string;
  rims: 'standard' | 'sport';
  interior: 'dark' | 'light';
  doorOpen: boolean;
}

export interface RangeParams {
  speed: number;
  ac: number; // 0, 1, 2
  terrain: number; // 0: flat, 1: hilly
}

export interface AppState {
  mode: AppMode;
  config: CarConfig;
  rangeParams: RangeParams;
  setMode: (mode: AppMode) => void;
  updateConfig: (updates: Partial<CarConfig>) => void;
  updateRangeParams: (updates: Partial<RangeParams>) => void;
  calculateRange: () => number;
  calculatePrice: () => number;
}
