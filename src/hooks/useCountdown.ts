"use client";

import { useEffect, useState } from "react";
import { getTargetTimestampInTimezone } from "@/lib/date-utils";

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  isMounted: boolean;
}

const INITIAL_COUNTDOWN: CountdownState = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isExpired: false,
  isMounted: false,
};

function calculateRemaining(targetTimestamp: number): CountdownState {
  const now = Date.now();
  const diff = targetTimestamp - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
      isMounted: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
    isMounted: true,
  };
}

export function useCountdown(
  date: string,
  startTime?: string,
  timezone: string = "Asia/Kolkata"
): CountdownState {
  const [countdown, setCountdown] = useState<CountdownState>(INITIAL_COUNTDOWN);

  useEffect(() => {
    const targetTimestamp = getTargetTimestampInTimezone(date, startTime, timezone);

    const tick = () => {
      setCountdown(calculateRemaining(targetTimestamp));
    };

    tick();
    const intervalId = window.setInterval(tick, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [date, startTime, timezone]);

  return countdown;
}
