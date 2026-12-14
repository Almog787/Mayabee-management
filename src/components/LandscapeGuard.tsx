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
  const [dismissed, setDismissed] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem("escape-portrait-ok", "1");
    } catch {
      /* ignore storage errors */
    }
  };

  useEffect(() => {
    let initialDismissed = false;
    try {
      initialDismissed = sessionStorage.getItem("escape-portrait-ok") === "1";
    } catch {
      initialDismissed = false;
    }
    if (initialDismissed) {
      setDismissed(true);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const evaluate = () => {
      const portrait =
        window.innerHeight > window.innerWidth ||
        window.matchMedia("(orientation: portrait)").matches;
      setIsPortrait(portrait);
      document.documentElement.classList.toggle("is-portrait-locked", portrait && !dismissed);
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    window.addEventListener("orientationchange", evaluate);
    screen.orientation?.addEventListener?.("change", evaluate);

    return () => {
      window.removeEventListener("resize", evaluate);
      window.removeEventListener("orientationchange", evaluate);
      screen.orientation?.removeEventListener?.("change", evaluate);
      document.documentElement.classList.remove("is-portrait-locked");
    };
  }, [dismissed, hydrated]);

  const showModal = hydrated && isPortrait && !dismissed;

  return (
    <div
      id="landscape-guard"
      className={showModal ? "is-blocking" : ""}
      role="dialog"
      aria-modal="true"
      aria-hidden={!showModal}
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
        <p className="landscape-guard-kicker">חוויית מסך על הצד · מומלץ</p>
        <h2 id="landscape-guard-title">המלצה: כדאי לסובב את המכשיר לרוחב לחוויה מיטבית</h2>
        <p className="landscape-guard-desc">
          ניתן לשחק במצב אנכי או מאוזן, אך סיבוב המכשיר למצב רוחב (או מעבר למסך מלא) מעניק תצוגה גדולה ומדויקת יותר לחידות של מאיה וברונו.
        </p>
        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
          <button
            type="button"
            className="btn-play landscape-guard-btn"
            onClick={() => void requestLandscapeExperience()}
          >
            עברי למסך מלא לרוחב &#8635;
          </button>
          <button
            type="button"
            className="btn-info"
            style={{ width: "100%", justifyContent: "center", padding: "10px" }}
            onClick={handleDismiss}
          >
            שחקי במצב אנכי בכל זאת
          </button>
        </div>
      </div>
    </div>
  );
};
