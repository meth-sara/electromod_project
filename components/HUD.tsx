
import React from 'react';
import { 
  Zap, 
  Settings, 
  Play, 
  ChevronRight, 
  RotateCcw, 
  Thermometer, 
  Mountain, 
  Gauge, 
  Palette 
} from 'lucide-react';
import { useConfigStore } from '../store/useConfigStore';

export const HUD: React.FC = () => {
  const { 
    mode, 
    setMode, 
    config, 
    updateConfig, 
    rangeParams, 
    updateRangeParams,
    calculateRange,
    calculatePrice 
  } = useConfigStore();

  const colors = [
    { name: 'Electric Blue', value: '#2563EB' },
    { name: 'Sleek Charcoal', value: '#1F2937' },
    { name: 'Titanium Silver', value: '#D1D5DB' },
    { name: 'Deep Crimson', value: '#991B1B' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 md:p-10">
      {/* Top Bar */}
      <div className="flex justify-between items-center pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.5)]">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">ElectroMod</h1>
        </div>
        
        <div className="glass px-6 py-3 rounded-2xl flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">Total Est. Price</span>
            <span className="text-xl font-bold font-mono text-white">${calculatePrice().toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex justify-between items-end gap-10">
        
        {/* Left Control Panel (Config Only) */}
        {mode === 'config' && (
          <div className="flex flex-col gap-4 pointer-events-auto max-w-xs">
            <div className="glass p-6 rounded-3xl">
              <div className="flex items-center gap-2 mb-4 text-blue-400">
                <Palette size={18} />
                <span className="text-xs font-bold uppercase tracking-widest">Visual Customization</span>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs text-white/50 block mb-2">Exterior Paint</label>
                  <div className="flex gap-3">
                    {colors.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => updateConfig({ color: c.value })}
                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                          config.color === c.value ? 'border-white scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/50 block mb-2">Performance Rims</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => updateConfig({ rims: 'standard' })}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        config.rims === 'standard' ? 'bg-white text-black' : 'bg-white/5 text-white'
                      }`}
                    >
                      Aero-18
                    </button>
                    <button
                      onClick={() => updateConfig({ rims: 'sport' })}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        config.rims === 'sport' ? 'bg-white text-black' : 'bg-white/5 text-white'
                      }`}
                    >
                      Turbine-21
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Right Range Estimator */}
        <div className="flex flex-col gap-4 pointer-events-auto w-80">
          <div className="glass p-6 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl -z-10" />
            
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Zap size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">Range Estimator</span>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-baseline">
                <span className="text-4xl font-black font-mono">{calculateRange()}</span>
                <span className="text-sm font-bold text-white/50 ml-1">KM EST.</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-blue-500 h-full transition-all duration-500" 
                  style={{ width: `${(calculateRange() / 450) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold text-white/50">
                  <div className="flex items-center gap-1"><Gauge size={10} /> Speed</div>
                  <span>{rangeParams.speed} km/h</span>
                </div>
                <input 
                  type="range" min="60" max="180" step="5"
                  value={rangeParams.speed}
                  onChange={(e) => updateRangeParams({ speed: parseInt(e.target.value) })}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => updateRangeParams({ ac: rangeParams.ac === 2 ? 0 : rangeParams.ac + 1 })}
                  className="glass p-3 rounded-xl flex items-center justify-between group hover:bg-white/10"
                >
                  <Thermometer size={16} className="text-blue-400" />
                  <div className="text-right">
                    <span className="block text-[8px] uppercase text-white/50">AC Mode</span>
                    <span className="text-[10px] font-bold">{rangeParams.ac === 0 ? 'ECO' : rangeParams.ac === 1 ? 'NORM' : 'MAX'}</span>
                  </div>
                </button>
                <button 
                  onClick={() => updateRangeParams({ terrain: rangeParams.terrain === 0 ? 1 : 0 })}
                  className="glass p-3 rounded-xl flex items-center justify-between group hover:bg-white/10"
                >
                  <Mountain size={16} className="text-blue-400" />
                  <div className="text-right">
                    <span className="block text-[8px] uppercase text-white/50">Terrain</span>
                    <span className="text-[10px] font-bold uppercase">{rangeParams.terrain === 0 ? 'Flat' : 'Hilly'}</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setMode(mode === 'config' ? 'drive' : 'config')}
            className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all ${
              mode === 'config' 
              ? 'bg-blue-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:bg-blue-500' 
              : 'bg-white text-black hover:bg-gray-200'
            }`}
          >
            {mode === 'config' ? (
              <>
                <Play size={20} className="fill-current" />
                Virtual Test Drive
              </>
            ) : (
              <>
                <RotateCcw size={20} />
                Return to Showroom
              </>
            )}
          </button>
        </div>
      </div>

      {/* Controls Overlay (Drive Mode) */}
      {mode === 'drive' && (
        <div className="fixed top-1/2 left-10 -translate-y-1/2 glass p-6 rounded-3xl pointer-events-auto">
          <div className="text-xs font-bold uppercase text-blue-400 mb-4 border-b border-white/10 pb-2">Simulator Controls</div>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                <div className="w-8 h-8 rounded border border-white/20 flex items-center justify-center text-xs font-bold">W</div>
              </div>
              <span className="text-xs text-white/70">Accelerate</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                <div className="w-8 h-8 rounded border border-white/20 flex items-center justify-center text-xs font-bold">A</div>
                <div className="w-8 h-8 rounded border border-white/20 flex items-center justify-center text-xs font-bold">S</div>
                <div className="w-8 h-8 rounded border border-white/20 flex items-center justify-center text-xs font-bold">D</div>
              </div>
              <span className="text-xs text-white/70">Steer & Brake</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-3 h-8 rounded border border-white/20 flex items-center justify-center text-[10px] font-bold uppercase">SPACE</div>
              <span className="text-xs text-white/70">Handbrake</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
