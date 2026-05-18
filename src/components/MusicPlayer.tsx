import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  { id: 1, title: 'AI Neon Synthesis', artist: 'AutoFreq', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Dreams', artist: 'NeuralNet', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Algorithm Beats v3', artist: 'Synapse', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  // Update volume and mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Auto-play prevented", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  // When track changes, play immediately if was playing
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error(e));
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setProgress(newTime);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div id="music-player-container" className="w-full max-w-lg mx-auto bg-[#ff4e00]/5 backdrop-blur-[30px] border border-[#ffc896]/10 rounded-3xl p-6 shadow-2xl">
      
      <audio 
        id="audio-element"
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Now Playing Info */}
      <div id="now-playing-info" className="flex items-center gap-5 mb-8">
        <div id="album-art" className="relative w-16 h-16 rounded-xl bg-[#1a0f0a] flex flex-shrink-0 items-center justify-center border border-[#ff4e00]/30 overflow-hidden">
           {isPlaying && (
             <motion.div 
               id="album-glow"
               className="absolute inset-0 bg-[#ff4e00]/20"
               animate={{ opacity: [0.1, 0.4, 0.1] }}
               transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
             />
           )}
           <Music id="album-icon" className={`text-[#ff4e00] opacity-80 ${isPlaying ? 'animate-pulse' : ''}`} size={24} />
        </div>
        
        <div id="track-details" className="flex-1 overflow-hidden">
          <div id="track-status" className="text-[10px] font-mono text-[#ff4e00] uppercase tracking-[0.2em] mb-1 opacity-70">
            Playing {isPlaying ? 'Live' : 'Paused'}
          </div>
          <motion.h3 
            id="track-title"
            key={currentTrack.id}
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-xl font-display font-medium text-white truncate text-shadow-sm"
          >
            {currentTrack.title}
          </motion.h3>
          <div id="track-artist" className="text-sm font-mono text-[#e0d8d0]/60 truncate">
             {currentTrack.artist}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div id="progress-container" className="mb-8 flex items-center justify-between gap-4">
        <span id="time-current" className="text-[11px] font-mono text-[#e0d8d0]/50 w-10 text-right">{formatTime(progress)}</span>
        <input 
          id="progress-slider"
          type="range" 
          min={0} 
          max={duration || 100} 
          value={progress}
          onChange={handleProgressChange}
          className="flex-1 h-1.5 bg-black/50 rounded-lg appearance-none cursor-pointer accent-[#ff4e00] hover:accent-[#ff7a40] transition-all"
          style={{
            background: `linear-gradient(to right, #ff4e00 ${(progress / (duration || 1)) * 100}%, rgba(0,0,0,0.5) 0%)`
          }}
        />
        <span id="time-total" className="text-[11px] font-mono text-[#e0d8d0]/50 w-10">{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div id="controls-container" className="flex items-center justify-between px-2">
        <div id="volume-wrapper" className="flex items-center gap-3">
          <button id="mute-btn" onClick={() => setIsMuted(!isMuted)} className="text-[#e0d8d0]/60 hover:text-white transition-colors">
            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input 
            id="volume-slider"
            type="range" 
            min="0" max="1" step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-20 h-1.5 bg-black/50 rounded-lg appearance-none cursor-pointer accent-[#e0d8d0]/80"
            style={{
              background: `linear-gradient(to right, rgba(224,216,208,0.8) ${(isMuted ? 0 : volume) * 100}%, rgba(0,0,0,0.5) 0%)`
            }}
          />
        </div>

        <div id="playback-controls" className="flex items-center gap-6">
          <button 
            id="prev-btn"
            onClick={handlePrev}
            className="text-[#e0d8d0]/60 hover:text-white transition-all transform hover:scale-110"
          >
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button 
            id="play-pause-btn"
            onClick={togglePlayPause}
            className="flex items-center justify-center w-14 h-14 bg-[#ff4e00] hover:bg-[#ff7a40] text-white rounded-full shadow-[0_0_15px_rgba(255,78,0,0.4)] transition-all active:scale-95"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            id="next-btn"
            onClick={handleNext}
            className="text-[#e0d8d0]/60 hover:text-white transition-all transform hover:scale-110"
          >
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>
        
        <div id="layout-spacer" className="w-[102px] hidden sm:block" /> {/* Layout balancer */}
      </div>

    </div>
  );
}
