"use client";

import { type ComponentType, useCallback, useEffect, useRef, useState } from "react";
import { Header } from "@/components/global/Header";

interface LoadedOverlays {
  MenuOverlay: ComponentType<{
    open: boolean;
    onClose: () => void;
    restoreFocusTo: React.RefObject<HTMLButtonElement | null>;
  }>;
  Cursor: ComponentType;
  FloatingContact: ComponentType;
  ConsentBanner: ComponentType;
}

export function GlobalChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overlays, setOverlays] = useState<LoadedOverlays | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([
      import("@/components/global/MenuOverlay"),
      import("@/components/global/Cursor"),
      import("@/components/global/FloatingContact"),
      import("@/components/global/ConsentBanner"),
    ]).then(([menuMod, cursorMod, contactMod, consentMod]) => {
      if (cancelled) return;
      setOverlays({
        MenuOverlay: menuMod.MenuOverlay,
        Cursor: cursorMod.Cursor,
        FloatingContact: contactMod.FloatingContact,
        ConsentBanner: consentMod.ConsentBanner,
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return (
    <>
      <Header menuOpen={menuOpen} onOpenMenu={openMenu} menuButtonRef={menuButtonRef} />
      {overlays ? (
        <>
          <overlays.MenuOverlay
            open={menuOpen}
            onClose={closeMenu}
            restoreFocusTo={menuButtonRef}
          />
          <overlays.Cursor />
          <overlays.FloatingContact />
          <overlays.ConsentBanner />
        </>
      ) : null}
    </>
  );
}
