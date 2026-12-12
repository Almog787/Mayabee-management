"use client";

import React, { useEffect, useState } from "react";

export async function requestLandscapeExperience() {
  try {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen && !document.fullscreenElement) {
      await docEl.requestFullscreen();
    }
  } catch {
    /* ignore if browser disallows fullscreen */
  }
  try {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (lockType: string) => Promise<void>;
    };
    if (orientation?.lock) {
      await orientation.lock("landscape");
    }
  } catch {
    /* iOS Safari and desktop windows do not support programmatic orientation.lock */
  }
}

export const LandscapeGuard: React.FC = () => {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const evaluate = () => {
      const portrait =
        window.innerHeight > window.innerWidth ||
        window.matchMedia("(orientation: portrait)").matches;
      setIsPortrait(portrait);
      document.documentElement.classList.toggle("is-portrait-locked", portrait);
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    window.addEventListener("orientationchange", evaluate);
    screen.orientation?.addEventListener?.("change", evaluate);

    // Opportunistically lock to landscape when Maya taps any room entry on touch devices
    const onRoomClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a.show-card, a.btn-play")) {
        if (window.matchMedia("(pointer: coarse)").matches) {
          void requestLandscapeExperience();
        }
      }
    };
    document.addEventListener("click", onRoomClick, true);

    return () => {
      window.removeEventListener("resize", evaluate);
      window.removeEventListener("orientationchange", evaluate);
      screen.orientation?.removeEventListener?.("change", evaluate);
      document.removeEventListener("click", onRoomClick, true);
      document.documentElement.classList.remove("is-portrait-locked");
    };
  }, []);

  return (
    <div
      id="landscape-guard"
      className={isPortrait ? "is-blocking" : ""}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isPortrait}
      aria-labelledby="landscape-guard-title"
      dir="rtl"
    >
      <div className="landscape-guard-card">
        <div className="landscape-phone-anim" aria-hidden="true">
          <div className="landscape-phone-shell">
            <span className="landscape-phone-dot" />
          </div>
          <span className="landscape-rotate-arrow">&#8635;</span>
        </div>
        <p className="landscape-guard-kicker">חוויית מסך על הצד · מאיה וברונו</p>
        <h2 id="landscape-guard-title">חובה לסובב את המסך לרוחב כדי לשחק</h2>
        <p className="landscape-guard-desc">
          כדי לראות את כל החדרים בבירור, לשלוט בחידות בנוחות ולהפיק את המקסימום מהמשחק של מאיה שקד וברונו — סובבי את המכשיר על הצד (או הרחיבי את חלון הדפדפן לרוחב).
        </p>
        <button
          type="button"
          className="btn-play landscape-guard-btn"
          onClick={() => void requestLandscapeExperience()}
        >
          עברי למסך מלא לרוחב &#8635;
        </button>
      </div>
    </div>
  );
};
