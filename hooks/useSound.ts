"use client";

import { useCallback, useEffect, useRef } from "react";

type SoundName = "click" | "success" | "error" | "hover" | "notification";

const SOUND_FILES: Record<SoundName, string> = {
  click: "/sounds/click.mp3",
  success: "/sounds/success.mp3",
  error: "/sounds/error.mp3",
  hover: "/sounds/hover.mp3",
  notification: "/sounds/notification.mp3",
};

export function useSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const enabledRef = useRef(false);

  const setEnabled = useCallback((enabled: boolean) => {
    enabledRef.current = enabled;
  }, []);

  const playSound = useCallback((soundName: SoundName) => {
    if (!enabledRef.current) return;

    try {
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.volume = 0.3;
      }

      const src = SOUND_FILES[soundName];
      if (!src) return;

      audioRef.current.src = src;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Audio play may fail due to browser restrictions — silently ignore
      });
    } catch {
      // Silently ignore audio errors
    }
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return {
    playClick: () => playSound("click"),
    playSuccess: () => playSound("success"),
    playError: () => playSound("error"),
    playHover: () => playSound("hover"),
    playNotification: () => playSound("notification"),
    setSoundEnabled: setEnabled,
  };
}
