"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";

const MotionPreferenceContext = createContext<{
  reduced: boolean;
  toggle: () => void;
}>({ reduced: false, toggle: () => {} });

const STORAGE_KEY = "motion-preference";

export function MotionPreferenceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    try {
      setReduced(localStorage.getItem(STORAGE_KEY) === "off");
    } catch {}
  }, []);

  function toggle() {
    setReduced((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "off" : "on");
      } catch {}
      return next;
    });
  }

  return (
    <MotionPreferenceContext.Provider value={{ reduced, toggle }}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
        {children}
      </MotionConfig>
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
