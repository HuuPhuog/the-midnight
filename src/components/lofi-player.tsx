"use client";

import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Music, CloudRain, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LofiPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.5);
  const [rainVolume, setRainVolume] = useState(0.3);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);

  const musicAudioRef = useRef<HTMLAudioElement | null>(null);
  const rainAudioRef = useRef<HTMLAudioElement | null>(null);

  const tracks = [
    {
      name: "Midnight Jazz Lofi",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    },
    {
      name: "Cozy Cafe Rain Beat",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    },
  ];

  // Rain ambient sound URL
  const rainSoundUrl = "https://assets.mixkit.co/active_storage/sfx/2433/2433-preview.mp3";

  useEffect(() => {
    musicAudioRef.current = new Audio(tracks[currentTrack].url);
    musicAudioRef.current.loop = true;
    
    rainAudioRef.current = new Audio(rainSoundUrl);
    rainAudioRef.current.loop = true;

    return () => {
      if (musicAudioRef.current) musicAudioRef.current.pause();
      if (rainAudioRef.current) rainAudioRef.current.pause();
    };
  }, []);

  // Update track when index changes
  useEffect(() => {
    if (musicAudioRef.current) {
      const wasPlaying = isPlaying;
      musicAudioRef.current.pause();
      musicAudioRef.current = new Audio(tracks[currentTrack].url);
      musicAudioRef.current.loop = true;
      musicAudioRef.current.volume = isMuted ? 0 : musicVolume;
      if (wasPlaying) {
        musicAudioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [currentTrack]);

  // Handle Play/Pause
  const handleTogglePlay = () => {
    if (!musicAudioRef.current || !rainAudioRef.current) return;

    if (isPlaying) {
      musicAudioRef.current.pause();
      rainAudioRef.current.pause();
      setIsPlaying(false);
    } else {
      musicVolumeChange(musicVolume);
      rainVolumeChange(rainVolume);
      
      const playPromise1 = musicAudioRef.current.play();
      const playPromise2 = rainAudioRef.current.play();

      Promise.all([playPromise1, playPromise2])
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log("Audio play blocked by browser. User interaction required first.", err);
          // Try to play just music
          musicAudioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
        });
    }
  };

  const musicVolumeChange = (val: number) => {
    setMusicVolume(val);
    if (musicAudioRef.current) {
      musicAudioRef.current.volume = isMuted ? 0 : val;
    }
  };

  const rainVolumeChange = (val: number) => {
    setRainVolume(val);
    if (rainAudioRef.current) {
      rainAudioRef.current.volume = isMuted ? 0 : val;
    }
  };

  const toggleMute = () => {
    if (!musicAudioRef.current || !rainAudioRef.current) return;
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    musicAudioRef.current.volume = nextMute ? 0 : musicVolume;
    rainAudioRef.current.volume = nextMute ? 0 : rainVolume;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-border/40 bg-background/80 p-2 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-primary/30">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary animate-pulse">
        <Coffee className="h-5 w-5" />
      </div>

      <div className="flex flex-col pr-2 text-xs">
        <span className="font-semibold text-foreground/90">{tracks[currentTrack].name}</span>
        <span className="text-[10px] text-muted-foreground">Ambient Mode</span>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-1 border-l border-border/40 pl-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full text-foreground/80 hover:bg-primary/10 hover:text-primary"
          onClick={() => setCurrentTrack((prev) => (prev === 0 ? 1 : 0))}
          title="Change Track"
        >
          <Music className="h-4 w-4" />
        </Button>

        <Button
          variant="default"
          size="icon"
          className="h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
          onClick={handleTogglePlay}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full text-foreground/80 hover:bg-primary/10 hover:text-primary"
          onClick={toggleMute}
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </Button>
      </div>

      {/* Equalizer Visualizer */}
      {isPlaying && (
        <div className="flex items-end gap-[2px] h-3 px-2">
          <span className="w-[2px] bg-primary animate-[equalizer_0.8s_ease-in-out_infinite_alternate]" style={{ height: "60%" }}></span>
          <span className="w-[2px] bg-primary animate-[equalizer_1.2s_ease-in-out_infinite_alternate]" style={{ height: "100%", animationDelay: "0.2s" }}></span>
          <span className="w-[2px] bg-primary animate-[equalizer_0.9s_ease-in-out_infinite_alternate]" style={{ height: "40%", animationDelay: "0.4s" }}></span>
        </div>
      )}

      {/* Simple style override for equalizer animations */}
      <style jsx global>{`
        @keyframes equalizer {
          0% { transform: scaleY(0.3); }
          100% { transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
