"use client";

import { useEffect, useState } from "react";
import { MOTION_CONFIG } from "@/motion/tokens";

export interface MotionEnvironment {
  reduced: boolean;
  lite: boolean;
  desktop: boolean;
  finePointer: boolean;
}

const DEFAULT_ENV: MotionEnvironment = {
  reduced: false,
  lite: false,
  desktop: false,
  finePointer: false,
};

export function useMotionEnvironment(): MotionEnvironment {
  const [env, setEnv] = useState<MotionEnvironment>(DEFAULT_ENV);

  useEffect(() => {
    const reducedMq = window.matchMedia(MOTION_CONFIG.reducedMotionQuery);
    const desktopMq = window.matchMedia(MOTION_CONFIG.desktopQuery);
    const pointerMq = window.matchMedia(MOTION_CONFIG.finePointerQuery);

    const update = () => {
      setEnv({
        reduced: reducedMq.matches,
        lite: document.documentElement.classList.contains("motion-lite"),
        desktop: desktopMq.matches,
        finePointer: pointerMq.matches,
      });
    };

    update();
    reducedMq.addEventListener("change", update);
    desktopMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);

    return () => {
      reducedMq.removeEventListener("change", update);
      desktopMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
    };
  }, []);

  return env;
}
