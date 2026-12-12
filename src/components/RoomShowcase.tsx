"use client"

import { useEffect, useMemo, useRef } from "react"
import { rooms, sections, type Room } from "../data/rooms"

const REPS = 3
const AUTO_SPEED = 0.5

const svgModules = import.meta.glob("../svg/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

const coverModules = import.meta.glob("../covers/*.{webp,jpg,png}", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>

function coverUrl(art: string): string | null {
  return (
    coverModules[`../covers/${art}.webp`] ??
    coverModules[`../covers/${art}.jpg`] ??
    coverModules[`../covers/${art}.png`] ??
    null
  )
}

function artDataUrl(art: string): string {
  const svg = (svgModules[`../svg/${art}.svg`] ?? "").trim()
  const vb = svg.match(/viewBox="([-\d.\s]+)"/)
  let w = 400
  let h = 190
  if (vb) {
    const p = vb[1].trim().split(/\s+/).map(Number)
    if (p.length === 4) {
      w = p[2]
      h = p[3]
    }
  }
  const sized = /<svg[^>]*\swidth=/.test(svg) ? svg : svg.replace(/<svg/, `<svg width="${w}" height="${h}"`)
  return "data:image/svg+xml," + encodeURIComponent(sized)
}

function Placard({ room, clone }: { room: Room; clone?: boolean }) {
  const url = coverUrl(room.art) ?? artDataUrl(room.art)
  const concept = room.status === "concept"
  const isFlagship = room.id === "maya-and-bruno"

  const inner = (
    <>
      <img className="show-card-img" src={url} alt="" draggable={false} loading="lazy" />
      <div className="show-card-grad" />
      {isFlagship ? <span className="show-card-flagship">סיפור הדגל · פיתוח עצמי</span> : null}
      <div className="show-card-meta" dir="rtl">
        <span className="show-card-kicker">{room.kicker}</span>
        <h3 className="show-card-title">{room.title}</h3>
        {room.teaser ? <p className="show-card-desc">{room.teaser}</p> : null}
        {concept ? (
          <span className="show-card-soon">בקרוב</span>
        ) : (
          <span className="show-card-cta">&lsaquo; {room.cta ?? "היכנסי"}</span>
        )}
      </div>
    </>
  )

  const hidden = clone ? { "aria-hidden": true as const, tabIndex: -1 } : {}

  return concept ? (
    <div className="show-card concept" aria-label={clone ? undefined : `${room.title} — בקרוב`} {...hidden}>
      {inner}
    </div>
  ) : (
    <a
      className={`show-card${isFlagship ? " is-flagship" : ""}`}
      href={room.href}
      aria-label={clone ? undefined : `היכנסי אל ${room.title}`}
      {...hidden}
    >
      {inner}
    </a>
  )
}

function Row({
  mode,
  title,
  sub,
  how,
  count,
}: {
  mode: string
  title: string
  sub: string
  how: string
  count?: string
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const sectionRooms = useMemo(() => rooms.filter((r) => r.mode === mode), [mode])
  const label = count ?? `${sectionRooms.filter((r) => r.status === "live").length} חדרים פעילים`

  useEffect(() => {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport) return

    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const copyWidth = () => track.scrollWidth / REPS

    let pos: number | null = null
    let paused = false
    let suspendWrap = false
    let idleTimer: number | undefined
    let wrapTimer: number | undefined

    const releaseSoon = () => {
      if (idleTimer) window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => (paused = false), 2200)
    }
    const onInteract = () => {
      paused = true
      releaseSoon()
    }
    track.addEventListener("wheel", onInteract, { passive: true })
    track.addEventListener("touchstart", onInteract, { passive: true })
    track.addEventListener("pointerdown", onInteract)

    let raf = 0
    const tick = () => {
      const w = copyWidth()
      if (w > 0) {
        if (pos === null) pos = w
        if (Math.abs(track.scrollLeft - pos) > 1) pos = track.scrollLeft
        const hovering = viewport.matches(":hover")
        if (!reduceMq.matches && !paused && !hovering) pos += AUTO_SPEED
        if (suspendWrap) {
          pos = track.scrollLeft
        } else {
          if (pos < w * 0.5) pos += w
          else if (pos >= w * 1.5) pos -= w
          track.scrollLeft = pos
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    ;(track as any)._nudge = (dir: number) => {
      paused = true
      suspendWrap = true
      releaseSoon()
      track.scrollBy({ left: dir * Math.min(track.clientWidth * 0.85, 720), behavior: "smooth" })
      if (wrapTimer) window.clearTimeout(wrapTimer)
      wrapTimer = window.setTimeout(() => (suspendWrap = false), 500)
    }

    return () => {
      cancelAnimationFrame(raf)
      track.removeEventListener("wheel", onInteract)
      track.removeEventListener("touchstart", onInteract)
      track.removeEventListener("pointerdown", onInteract)
      if (idleTimer) window.clearTimeout(idleTimer)
      if (wrapTimer) window.clearTimeout(wrapTimer)
    }
  }, [sectionRooms.length])

  const nudge = (dir: number) => (trackRef.current as any)?._nudge?.(dir)

  return (
    <section className="show-row" data-mode={mode}>
      <div className="show-row-head">
        <h2>{title}</h2>
        <span className="row-help">
          <button className="row-help-btn" aria-label={`איך ${title} עובד`}>?</button>
          <span className="row-help-tip" role="tooltip">
            {how}
          </span>
        </span>
        <span className="show-row-count">{label}</span>
      </div>
      <p className="show-row-sub">{sub}</p>
      <div className="row-viewport" ref={viewportRef} dir="ltr">
        <button className="row-arrow row-arrow-prev" aria-label={`גללי ${title} שמאלה`} onClick={() => nudge(-1)}>
          &lsaquo;
        </button>
        <div className="row-track" ref={trackRef}>
          {Array.from({ length: REPS }).flatMap((_, copy) =>
            sectionRooms.map((room) => <Placard key={`${copy}-${room.id}`} room={room} clone={copy > 0} />),
          )}
        </div>
        <button className="row-arrow row-arrow-next" aria-label={`גללי ${title} ימינה`} onClick={() => nudge(1)}>
          &rsaquo;
        </button>
      </div>
    </section>
  )
}

export default function RoomShowcase() {
  return (
    <div className="showcase">
      {sections.map((sec) => (
        <Row key={sec.mode} mode={sec.mode} title={sec.title} sub={sec.sub} how={sec.how} count={sec.count} />
      ))}
    </div>
  )
}
