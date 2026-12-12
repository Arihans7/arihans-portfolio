"use client";

import { createContext, useContext, useState } from "react";

// Module-level flag: survives client-side navigation, resets on full reload.
let introPlayed = false;
export const markIntroPlayed = () => {
  introPlayed = true;
};

type IntroState = { done: boolean; setDone: (v: boolean) => void };

const IntroContext = createContext<IntroState>({
  done: true,
  setDone: () => {},
});

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [done, setDone] = useState(() => introPlayed);
  return (
    <IntroContext.Provider value={{ done, setDone }}>
      {children}
    </IntroContext.Provider>
  );
}

export const useIntro = () => useContext(IntroContext);
