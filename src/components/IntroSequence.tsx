"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { liveRooms } from "../data/rooms";
import { ImageStreamHero, type StreamImage } from "./ui/image-stream-hero";

const coverModules = import.meta.glob("../covers/*.{webp,jpg,png}", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>;

const cover = (art: string): string | undefined =>
  coverModules[`../covers/${art}.webp`] ??
  coverModules[`../covers/${art}.jpg`] ??
  coverModules[`../covers/${art}.png`];

const doorCount = (n: number): string =>
  n === 1 ? "דלת אחת" : `${n} דלתות`;

const SEEN_KEY = "escape-intro-seen";
const HOLD_MS = 6800;
const EXIT_MS = 850;

export default function IntroSequence() {
  const [active, setActive] = useState(false);
  const [exiting, setExiting] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);
  const holdTimer = useRef<number>(0);
  const exitTimer = useRef<number>(0);

  const reveal = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode */
    }
    window.scrollTo(0, 0);
    document.documentElement.setAttribute("data-intro", "seen");
  }, []);

  const flyThrough = useCallback(() => {
    window.clearTimeout(holdTimer.current);
    setExiting((already) => {
      if (already) return already;
      reveal();
      exitTimer.current = window.setTimeout(() => setActive(false), EXIT_MS);
      return true;
    });
  }, [reveal]);

  const skip = useCallback(() => {
    window.clearTimeout(holdTimer.current);
    window.clearTimeout(exitTimer.current);
    reveal();
    setActive(false);
  }, [reveal]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* treat unreadable storage as first visit */
    }
    if (seen) {
      document.documentElement.setAttribute("data-intro", "seen");
      return;
    }
    (window as unknown as { __introMounted?: boolean }).__introMounted = true;
    document.documentElement.setAttribute("data-intro", "play");
    window.scrollTo(0, 0);
    setActive(true);
    holdTimer.current = window.setTimeout(flyThrough, HOLD_MS);
    return () => {
      window.clearTimeout(holdTimer.current);
      window.clearTimeout(exitTimer.current);
    };
  }, [flyThrough]);

  useEffect(() => {
    if (!active) return;
    enterRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flyThrough();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, flyThrough, skip]);

  if (!active) return null;

  const images: StreamImage[] = liveRooms
    .map((r) => ({ src: cover(r.art) as string, alt: r.title }))
    .filter((im) => im.src);

  return (
    <div
      className={`intro-overlay${exiting ? " is-exiting" : ""}`}
      role="dialog"
      aria-label="חדרי הבריחה של מאיה שקד — פתיחה"
      dir="rtl"
    >
      <ImageStreamHero
        images={images}
        cards={10}
        speed={16}
        axis={52}
        className="intro-corridor"
      >
        <div className="intro-veil" />

        <div className="intro-copy">
          <div className="intro-top">
            <p className="intro-kicker">מהדורת שחקנית יחידה · מאיה שקד וברונו · נבנה על ידי Almog787</p>
            <h1 className="intro-word">חדרי הבריחה של מאיה וברונו</h1>
          </div>
          <div className="intro-bottom">
            <p className="intro-sub">
              {doorCount(liveRooms.length)} ממתינות לך ולברונו חתול הטוקסידו. בחרי את הדלת שלך.
            </p>
            <div className="intro-actions">
              <button ref={enterRef} className="intro-enter" onClick={flyThrough}>
                היכנסי להרפתקה &nbsp;&#9664;
              </button>
            </div>
          </div>
        </div>

        <button className="intro-skip" onClick={skip} aria-label="דלגי על הפתיח">
          &lsaquo; דלגי
        </button>
      </ImageStreamHero>
    </div>
  );
}
