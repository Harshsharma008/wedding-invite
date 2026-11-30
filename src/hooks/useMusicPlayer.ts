"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SESSION_PREF_KEY = "royal_invite_music_pref";

interface UseMusicPlayerOptions {
  src?: string;
  enabled: boolean;
  hasAudioAsset: boolean;
}

export interface UseMusicPlayerReturn {
  isPlaying: boolean;
  isAvailable: boolean;
  isSynthesizedFallback: boolean;
  play: () => Promise<void>;
  pause: () => void;
  toggle: () => Promise<void>;
  startFromInteraction: () => Promise<void>;
}

/**
 * Manages royal invitation background music with:
 * - Strict user-interaction start (browser autoplay compliant)
 * - Session preference persistence (sessionStorage)
 * - Graceful handling when audio asset is missing (soft Raag ambient Web Audio pad, zero 404 console errors)
 */
export function useMusicPlayer({
  src,
  enabled,
  hasAudioAsset,
}: UseMusicPlayerOptions): UseMusicPlayerReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoadFailed, setAudioLoadFailed] = useState(false);
  const usingSynth = !hasAudioAsset || audioLoadFailed;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthGainRef = useRef<GainNode | null>(null);
  const synthOscillatorsRef = useRef<OscillatorNode[]>([]);
  const chimeIntervalRef = useRef<number | null>(null);

  const isConfigured = Boolean(enabled && src?.trim());

  const stopSynth = useCallback(() => {
    if (chimeIntervalRef.current !== null) {
      window.clearInterval(chimeIntervalRef.current);
      chimeIntervalRef.current = null;
    }

    const ctx = synthCtxRef.current;
    const gain = synthGainRef.current;
    if (ctx && gain) {
      try {
        gain.gain.cancelScheduledValues(ctx.currentTime);
        gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      } catch {
        // Ignore AudioContext cleanup errors
      }
    }

    const oscs = synthOscillatorsRef.current;
    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore
        }
      });
      synthOscillatorsRef.current = [];
    }, 350);
  }, []);

  const startSynth = useCallback(async () => {
    if (typeof window === "undefined") return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      if (!synthCtxRef.current) {
        synthCtxRef.current = new AudioCtx();
      }
      const ctx = synthCtxRef.current;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      // Clear any previous oscillators
      synthOscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore
        }
      });
      synthOscillatorsRef.current = [];

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.8);
      masterGain.connect(ctx.destination);
      synthGainRef.current = masterGain;

      // Warm Tanpura-inspired drone (C3, G3, C4) with gentle low-pass filter
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(620, ctx.currentTime);
      filter.connect(masterGain);

      const droneFreqs = [130.81, 196.0, 261.63];
      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.2, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        synthOscillatorsRef.current.push(osc);
      });

      // Soft Raag Bhupali pentatonic bell notes (C, D, E, G, A)
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0];
      let noteStep = 0;

      const triggerChime = () => {
        if (!synthCtxRef.current || !synthGainRef.current) return;
        const c = synthCtxRef.current;
        const noteOsc = c.createOscillator();
        const noteGain = c.createGain();
        const freq = scale[noteStep % scale.length];
        noteStep += 2;

        noteOsc.type = "sine";
        noteOsc.frequency.setValueAtTime(freq, c.currentTime);

        noteGain.gain.setValueAtTime(0.0001, c.currentTime);
        noteGain.gain.linearRampToValueAtTime(0.18, c.currentTime + 0.08);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 3.2);

        noteOsc.connect(noteGain);
        noteGain.connect(synthGainRef.current);
        noteOsc.start();
        noteOsc.stop(c.currentTime + 3.4);
      };

      triggerChime();
      chimeIntervalRef.current = window.setInterval(triggerChime, 3600);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (!isConfigured || !hasAudioAsset || !src) {
      audioRef.current = null;
      return;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.4;
    audio.preload = "none";

    const handleError = () => {
      setAudioLoadFailed(true);
      audioRef.current = null;
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("error", handleError);
    audio.addEventListener("ended", handleEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, [isConfigured, hasAudioAsset, src]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (synthCtxRef.current) {
        synthCtxRef.current.close().catch(() => {});
        synthCtxRef.current = null;
      }
    };
  }, [stopSynth]);

  const saveSessionPreference = useCallback((state: "playing" | "paused") => {
    try {
      window.sessionStorage.setItem(SESSION_PREF_KEY, state);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const play = useCallback(async () => {
    if (!isConfigured) return;

    if (audioRef.current && !usingSynth) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        saveSessionPreference("playing");
        return;
      } catch {
        // Fallback to soft synth if file playback fails
        setAudioLoadFailed(true);
      }
    }

    const started = await startSynth();
    if (started) {
      setIsPlaying(true);
      saveSessionPreference("playing");
    }
  }, [isConfigured, usingSynth, startSynth, saveSessionPreference]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
    saveSessionPreference("paused");
  }, [stopSynth, saveSessionPreference]);

  const toggle = useCallback(async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  }, [isPlaying, pause, play]);

  const startFromInteraction = useCallback(async () => {
    if (!isConfigured) return;
    try {
      const pref = window.sessionStorage.getItem(SESSION_PREF_KEY);
      if (pref === "paused") return;
    } catch {
      // Ignore
    }
    await play();
  }, [isConfigured, play]);

  return {
    isPlaying,
    isAvailable: isConfigured,
    isSynthesizedFallback: usingSynth,
    play,
    pause,
    toggle,
    startFromInteraction,
  };
}
