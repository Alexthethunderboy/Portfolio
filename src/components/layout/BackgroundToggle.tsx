"use client";

import { useEffect, useState } from "react";
import { isBackgroundPaused, restoreBackgroundChoice, setBackgroundPaused } from "@/lib/background-motion";

export default function BackgroundToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    restoreBackgroundChoice();
    setPaused(isBackgroundPaused());
  }, []);

  return (
    <button
      type="button"
      className="background-toggle text-link"
      onClick={() => {
        setBackgroundPaused(!paused);
        setPaused(!paused);
      }}
    >
      {paused ? "Play" : "Pause"} background
    </button>
  );
}
