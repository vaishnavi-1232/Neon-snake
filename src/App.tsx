import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div id="app-container" className="min-h-screen bg-[#0a0502] text-slate-50 font-sans p-4 sm:p-6 lg:p-8 selection:bg-[#ff4e00]/30 overflow-x-hidden relative">
      
      {/* Background ambient lighting (Atmospheric) */}
      <div id="ambient-light-1" className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_50%_30%,_#3a1510_0%,_transparent_60%)] blur-[60px] opacity-80 pointer-events-none" />
      <div id="ambient-light-2" className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_10%_80%,_#ff4e00_0%,_transparent_50%)] blur-[60px] opacity-60 pointer-events-none" />

      <div id="main-content" className="max-w-6xl mx-auto flex flex-col items-center pt-8 pb-16 relative z-10">
        
        {/* Header */}
        <div id="header-section" className="text-center mb-16 relative w-full">
          <h1 id="main-title" className="text-5xl sm:text-6xl md:text-7xl font-display font-medium text-white mb-4 tracking-tighter">
            Neon Beats
          </h1>
          <p id="subtitle" className="text-[#e0d8d0]/60 font-mono text-sm tracking-widest uppercase flex items-center justify-center gap-4">
            <span className="w-12 h-px bg-[#e0d8d0]/20" />
            Engage Neural Link
            <span className="w-12 h-px bg-[#e0d8d0]/20" />
          </p>
        </div>

        {/* Main Grid Content */}
        <div id="content-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 w-full items-start">
          
          {/* Game Section */}
          <div id="game-wrapper" className="w-full flex justify-center order-2 lg:order-1">
            <SnakeGame />
          </div>

          {/* Music Player Section */}
          <div id="music-player-wrapper" className="w-full flex justify-center order-1 lg:order-2 lg:pt-12">
            <div className="w-full relative">
              <MusicPlayer />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
