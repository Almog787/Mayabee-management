"use client"

import { Fragment, useEffect, useMemo, useRef, useState } from "react"
import { liveRooms } from "../data/rooms"

const coverModules = import.meta.glob("../covers/*.{webp,jpg,png}", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>

const cover = (art: string): string | undefined =>
  coverModules[`../covers/${art}.webp`] ??
  coverModules[`../covers/${art}.jpg`] ??
  coverModules[`../covers/${art}.png`]

const CYCLE_MS = 8000
const SWIPE_PX = 56

export default function Billboard() {
  const slides = useMemo(() => liveRooms, [])
  const n = slides.length
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const near = (i: number) => [i, (i + 1) % n, (i - 1 + n) % n]
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set(near(0)))
  useEffect(() => {
    setLoaded((s) => (near(idx).every((i) => s.has(i)) ? s : new Set([...s, ...near(idx)])))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, n])
  const drag = useRef({ x: 0, active: false, moved: false })

  const step = (dir: number) => {
    setPaused(true)
    setIdx((i) => (i + dir + n) % n)
  }
  const goTo = (i: number) => {
    setPaused(true)
    setIdx(i)
  }

  useEffect(() => {
    if (n < 2 || paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % n), CYCLE_MS)
    return () => window.clearTimeout(t)
  }, [idx, paused, n])

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, active: true, moved: false }
    setPaused(true)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (drag.current.active && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.x
    drag.current.active = false
    if (Math.abs(dx) > SWIPE_PX) setIdx((i) => (i + (dx > 0 ? 1 : -1) + n) % n)
  }
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <section
      className="billboard"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (drag.current.active = false)}
      onClickCapture={onClickCapture}
      style={{ touchAction: "pan-y" }}
    >
      {slides.map((r, i) => (
        <img
          key={r.id}
          className={`billboard-img${i === idx ? " is-active" : ""}`}
          src={loaded.has(i) ? cover(r.art) : undefined}
          fetchPriority={i === 0 ? "high" : "auto"}
          decoding="async"
          alt=""
          draggable={false}
          aria-hidden={i !== idx}
        />
      ))}
      <div className="billboard-scrim" />

      {slides.map((r, i) => (
        <div
          key={r.id}
          className={`billboard-content${i === idx ? " is-active" : ""}`}
          aria-hidden={i !== idx}
        >
          <p className="billboard-kicker">מאיה שקד וברונו &middot; {r.kicker} &middot; Almog787</p>
          <h1 className="billboard-title">{r.title}</h1>
          <div className="billboard-meta">
            {r.id === "maya-and-bruno" ? (
              <span className="badge-flagship">&#9733; סיפור הדגל · בפיתוח עצמי</span>
            ) : (
              <span className="badge-live">&#9679; זמין למשחק</span>
            )}
            {r.chips.map((c, ci) => (
              <Fragment key={ci}>
                <span className="dot">&middot;</span>
                <span>{c}</span>
              </Fragment>
            ))}
          </div>
          <p className="billboard-blurb">{r.blurb}</p>
          <div className="billboard-actions">
            <a className="btn-play" href={r.href} tabIndex={i === idx ? 0 : -1} draggable={false}>
              &#9664;&nbsp; {r.cta ?? "היכנסי"}
            </a>
            <a className="btn-info" href="#rooms" tabIndex={i === idx ? 0 : -1} draggable={false}>
              &#9776;&nbsp; כל החדרים
            </a>
          </div>
        </div>
      ))}

      <button className="bb-arrow bb-arrow-next" aria-label="החדר הבא" onClick={() => step(1)}>
        &rsaquo;
      </button>
      <button className="bb-arrow bb-arrow-prev" aria-label="החדר הקודם" onClick={() => step(-1)}>
        &lsaquo;
      </button>

      <div className="billboard-dots" role="tablist" aria-label="חדרים מומלצים">
        {slides.map((r, i) => (
          <button
            key={r.id}
            className={`bb-dot${i === idx ? " on" : ""}`}
            role="tab"
            aria-selected={i === idx}
            aria-label={`הציגי את ${r.title}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  )
}
