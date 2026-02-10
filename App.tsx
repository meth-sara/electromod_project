
import React from 'react';
import { Scene } from './components/3d/Scene';
import { HUD } from './components/HUD';

const App: React.FC = () => {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* 3D Canvas Layer */}
      <Scene />
      
      {/* UI Layer */}
      <HUD />
      
      {/* Loading Overlay (Optional simple version) */}
      <div className="fixed bottom-4 left-4 text-[10px] text-white/20 uppercase tracking-[0.2em] pointer-events-none">
        Powered by R3F & Cannon Physics • v1.0.4-EV
      </div>
    </div>
  );
};

export default App;
