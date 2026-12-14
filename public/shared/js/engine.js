// @ts-check
// Game engine: scene rendering, hotspots, typewriter narration, modals,
// inventory, timer, hints, transitions. Rooms interact ONLY through the
// exported `game` object — see docs/ROOM_CONTRACT.md.

import { state, saveState, resetState, getSaveKey, TOTAL_SECONDS } from './state.js';
import * as audio from './audio.js';
import { getItem, getCombo } from './items.js';
import { initGus } from './gus-core.js';
import { touchGrowth } from './hit-area.js';
import { noteSmallDrawing } from './phone.js';
import { initLandscapeAndPwa } from './landscape-pwa.js';

/** @typedef {import('./state.js').SaveState} SaveState */

/**
 * A clickable region over the scene. Coordinates are in the scene's 1600x900
 * space; the engine converts them to percentages.
 * @typedef {Object} Hotspot
 * @property {number} x
 * @property {number} y
 * @property {number} w
 * @property {number} h
 * @property {string} [label]
 * @property {(game: GameAPI) => void} onInteract
 */

/**
 * One rung of a room's hint ladder. cost overrides the default tier cost.
 * @typedef {Object} Hint
 * @property {string} text
 * @property {number} [cost]  seconds; defaults to the tier cost (60/120/240)
 */

/**
 * The API handed to a puzzle's render() so it can report the outcome.
 * @typedef {Object} PuzzleAPI
 * @property {() => void} close
 * @property {(opts?: { message?: string }) => void} solved
 * @property {(msg?: string) => void} fail
 * @property {(msg: string, cls?: string) => void} setFeedback
 */

/**
 * A puzzle modal definition.
 * @typedef {Object} PuzzleDef
 * @property {string} title
 * @property {string} [id]
 * @property {boolean} [wide]
 * @property {(body: HTMLElement, api: PuzzleAPI) => void} render
 * @property {() => void} [onCleanup]
 */

/**
 * A room module. Each game's rooms export objects of this shape; the engine
 * drives them. See docs/ROOM_CONTRACT.md.
 * @typedef {Object} RoomModule
 * @property {string} id
 * @property {string} title
 * @property {string} [intro]
 * @property {(state: SaveState) => string} scene            inline SVG markup for the scene
 * @property {(state: SaveState) => Hotspot[]} hotspots
 * @property {(game: GameAPI) => void} [onEnter]
 * @property {Hint[] | ((state: SaveState) => Hint[])} [hints]
 * @property {(state: SaveState) => string} [hintContext]    key for multi-ladder rooms
 */

/**
 * Per-game configuration passed to initEngine.
 * @typedef {Object} GameConfig
 * @property {import('./gus-core.js').GusForm} gusForm
 * @property {string} [journalTitle]
 * @property {string} [journalEmpty]
 * @property {string} [collectiblesTitle]
 * @property {(entry: import('./state.js').JournalEntry) => string} [renderCollectible]
 * @property {(entry: import('./state.js').JournalEntry) => string} [collectibleToast]
 * @property {string} [collectibleSfx] playSfx name for a 'sun' collectible add (default 'page')
 * @property {{ title: string, heading: string, story: string, art?: string, poster?: string }} [victory]
 * @property {{ title: string, heading: string, story: string, art?: string, poster?: string, retryLabel?: string, restartLabel?: string }} [defeat]
 * @property {string} [restartConfirm]
 * @property {string} [assetBase] absolute base URL for resolving a scene's
 *   relative `art/…` refs (deploy-proof across Pages/Vercel/localhost).
 * @property {string | (() => string)} [ambience] audio.startAmbience() kind; a
 *   function is evaluated at start (e.g. per-role). Omit for the default 'cave'.
 * @property {(nextIdx: number) => void} [onRoomAdvance]
 * @property {(idx: number, proceed: () => void) => boolean} [onBeforeAdvance]
 */

/**
 * The public game object every room interacts through.
 * @typedef {Object} GameAPI
 * @property {SaveState} state
 * @property {string | null} selectedItem
 * @property {(text: string) => void} say
 * @property {() => void} clearSay
 * @property {(id: string, opts?: { from?: { x: number, y: number }, silent?: boolean }) => void} addItem
 * @property {(id: string) => boolean} hasItem
 * @property {(id: string) => void} removeItem
 * @property {() => string | null} useSelected
 * @property {(key: string, value?: unknown) => void} setFlag
 * @property {(key: string) => unknown} getFlag
 * @property {{ add: (id: string, entry: Omit<import('./state.js').JournalEntry, 'id'>) => void, has: (id: string) => boolean }} journal
 * @property {() => void} refreshScene
 * @property {(opts: { title?: string, html?: string, wide?: boolean, buttons?: ModalButton[] | null, onClose?: (() => void) | null }) => ModalHandle} dialog
 * @property {(def: PuzzleDef) => ModalHandle} openPuzzle
 * @property {(opts?: { delay?: number }) => void} completeRoom
 * @property {(seconds: number, reason?: string) => void} penalize
 * @property {(name: string) => void} playSfx
 * @property {(freq: number) => void} playBell
 */

/**
 * @typedef {Object} ModalButton
 * @property {string} label
 * @property {string} [class]
 * @property {() => void} [onClick]
 * @property {boolean} [closes]
 */

/**
 * @typedef {Object} ModalHandle
 * @property {HTMLElement} card
 * @property {HTMLElement} body
 * @property {() => void} close
 */

/** @type {(sel: string) => HTMLElement} — every id here exists in the game shell */
const $ = (sel) => /** @type {HTMLElement} */ (document.querySelector(sel));

/** @type {RoomModule[]} */
let rooms = [];               // ordered room modules
/** @type {Partial<GameConfig>} */
let cfg = /** @type {any} */ (null);   // per-game config passed to initEngine
/** @type {RoomModule} — always set before any use (enterRoom runs first) */
let currentRoom = /** @type {any} */ (null);
/** @type {number | null} */
let timerHandle = null;
/** @type {number | null} */
let emberHandle = null;
/** @type {string[]} */
let messageQueue = [];
let typing = false;
/** @type {number | null} */
let typeHandle = null;
/** @type {number | null} */
let hideHandle = null;
/** @type {((reason: string) => void) | null} */
let onGameEnd = null;         // callback into main.js (show title screen etc.)

/* ============================================================
   PUBLIC GAME API (what room modules use)
   ============================================================ */

/** @type {GameAPI} */
export const game = {
  get state() { return state; },
  selectedItem: null,

  /* ---- narration ---- */
  // A new line interrupts whatever is showing rather than queuing behind it, so
  // clicking around the scene always shows the most recent thing you touched
  // (repeated clicks don't stack up the same narration).
  say(text) {
    messageQueue = [text];
    stopTyping();
    nextMessage();
  },
  clearSay() {
    messageQueue = [];
    stopTyping();
    $('#message-card').classList.add('hidden');
  },

  /* ---- inventory ---- */
  addItem(id, opts = {}) {
    if (state.inventory.includes(id)) return;
    state.inventory.push(id);
    saveState();
    audio.playSfx('pickup');
    renderInventory(id);
    if (opts.from) flyToInventory(id, opts.from);
    const item = getItem(id);
    if (!opts.silent) game.say(`לקחת את: ${item.name}.`);
  },
  hasItem(id) { return state.inventory.includes(id); },
  removeItem(id) {
    const i = state.inventory.indexOf(id);
    if (i >= 0) state.inventory.splice(i, 1);
    if (game.selectedItem === id) game.selectedItem = null;
    saveState();
    renderInventory();
  },
  useSelected() {
    if (game.selectedItem) {
      const id = game.selectedItem;
      game.removeItem(id);
      return id;
    }
    return null;
  },

  /* ---- flags ---- */
  setFlag(key, value = true) { state.flags[key] = value; saveState(); },
  getFlag(key) { return state.flags[key]; },

  /* ---- pilgrim's journal ---- */
  journal: {
    // entry: { title, category: 'sun'|'note', html?, sun?: {rays, letter} }
    add(id, entry) {
      if (state.journal.some(e => e.id === id)) return;
      state.journal.push({ id, ...entry });
      saveState();
      audio.playSfx(entry.category === 'sun' && cfg.collectibleSfx ? cfg.collectibleSfx : 'page');
      const btn = $('#btn-journal');
      btn.classList.remove('badge-pulse');
      void btn.offsetWidth;
      btn.classList.add('badge-pulse');
      const sun = /** @type {{ rays: number, letter: string }} */ (entry.sun);
      toast(entry.category === 'sun'
        ? (cfg.collectibleToast
            ? cfg.collectibleToast(/** @type {import('./state.js').JournalEntry} */ (entry))
            : `חריטת שמש נרשמה ביומן: ${sun.rays} קרניים — "${sun.letter}"`)
        : `נרשם ביומן: ${entry.title}`);
    },
    has(id) { return state.journal.some(e => e.id === id); },
  },

  /* ---- scene ---- */
  refreshScene() { renderScene(false); },

  /* ---- modals ---- */

  // Simple narrative/examine modal. html may contain .parchment-note markup.
  dialog({ title, html, wide = false, buttons = null, onClose = null }) {
    return openModal({ title, html, wide, buttons, onClose });
  },

  // Puzzle modal. def: { id, title, wide?, render(body, api), onCleanup? }
  // api passed to render: { close(), solved(opts), fail(msg), setFeedback(msg, cls) }
  openPuzzle(def) {
    const modal = openModal({
      title: def.title,
      html: '',
      wide: def.wide !== false,
      onClose: def.onCleanup || null,
    });
    /** @type {PuzzleAPI} */
    const api = {
      close: modal.close,
      solved(opts = {}) {
        audio.playSfx('solve');
        burst();
        modal.close();
        if (opts.message) game.say(opts.message);
        saveState();
      },
      fail(msg) {
        audio.playSfx('wrong');
        modal.card.classList.remove('shake');
        void modal.card.offsetWidth; // restart animation
        modal.card.classList.add('shake');
        if (msg) api.setFeedback(msg, 'bad');
      },
      setFeedback(msg, cls = '') {
        const fb = modal.card.querySelector('.puzzle-feedback');
        if (fb) {
          fb.textContent = msg;
          fb.className = `puzzle-feedback ${cls}`;
        }
      },
    };
    def.render(modal.body, api);
    // phone held upright: if the puzzle's drawing is too small to read, say to turn it
    requestAnimationFrame(() => noteSmallDrawing(modal.body));
    return modal;
  },

  /* ---- progression ---- */
  completeRoom(opts = {}) {
    const idx = state.currentRoom;
    const proceed = () => {
      state.flags[`room${idx}_done`] = true;
      saveState();
      audio.playSfx('unlock');
      $('#scene-wrap').classList.add('rumble');
      setTimeout(() => $('#scene-wrap').classList.remove('rumble'), 800);

      const advance = () => {
        if (idx + 1 >= rooms.length) {
          victory();
        } else {
          if (cfg.onRoomAdvance) cfg.onRoomAdvance(idx + 1);
          transitionToRoom(idx + 1);
        }
      };
      if (opts.delay === 0) advance();
      else setTimeout(advance, opts.delay ?? 1400);
    };
    if (cfg.onBeforeAdvance && !cfg.onBeforeAdvance(idx, proceed)) return;
    proceed();
  },

  /* ---- time ---- */
  penalize(seconds, reason) {
    state.timeLeft = Math.max(0, state.timeLeft - seconds);
    state.penaltySeconds += seconds;
    saveState();
    updateTimerDisplay();
    if (reason) toast(`${reason}`, seconds >= 60 ? `−${Math.round(seconds / 60)} דק׳` : `−${seconds} שנ׳`);
  },

  /* ---- audio passthrough ---- */
  playSfx: audio.playSfx,
  playBell: audio.playBell,
};

/* ============================================================
   BOOT / ROOM FLOW
   ============================================================ */

// config: {
//   gusForm,                        // the GUS object from the game's gus.js
//   journalTitle, journalEmpty,     // journal modal title + empty-state text
//   collectiblesTitle,              // journal section header for 'sun' entries
//   renderCollectible(entry),       // card inner-html for a 'sun' entry
//   collectibleToast(entry),        // toast text when a 'sun' entry is added
//   victory: { title, heading, story },
//   defeat:  { title, heading, story, retryLabel, restartLabel },
//   restartConfirm,                 // text for the manual-restart dialog
// }
/**
 * @param {RoomModule[]} roomModules
 * @param {{ onEnd: (reason: string) => void, config: GameConfig }} opts
 */
export function initEngine(roomModules, { onEnd, config }) {
  rooms = roomModules;
  onGameEnd = onEnd;
  cfg = config || {};

  initGus({
    form: /** @type {import('./gus-core.js').GusForm} */ (cfg.gusForm),
    getRoom: () => currentRoom,
    getState: () => state,
    dialog: (opts) => game.dialog(opts),
    penalize: (s) => game.penalize(s),
    save: saveState,
    playSfx: audio.playSfx,
  });
  $('#btn-journal').addEventListener('click', openJournal);
  $('#btn-sound').addEventListener('click', () => {
    const muted = audio.toggleMute();
    syncSoundButton();
    if (!muted) audio.startAmbience(ambienceKind());
  });
  syncSoundButton();
  $('#btn-restart').addEventListener('click', confirmRestart);
  $('#message-card').addEventListener('click', () => {
    if (typing) skipTyping();
    else nextMessage();
  });
  // Touch screens have no hover to show what's clickable: tapping empty space
  // in the scene makes every hotspot glow for a moment instead.
  $('#hotspots').addEventListener('click', (e) => {
    if (e.target === e.currentTarget && matchMedia('(hover: none)').matches) revealHotspots();
  });
  initLandscapeAndPwa({
    dialog: (opts) => game.dialog(opts),
    onOrientationChange: (portrait) => { orientationPaused = portrait; },
  });
  mountDevSkip();
}

/* ============================================================
   DEV: room jumper (inspect any room without solving)
   A floating panel injected into every game. Prev / room-select /
   next jump straight to a room, bypassing the puzzles; from the
   title/role screen the first jump also boots the game.
   ============================================================ */

/** True only in local development (or with an explicit ?dev), so the room
 *  jumper never ships to players on the deployed hosts. */
function isDevEnv() {
  const h = location.hostname;
  if (h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '' || h.endsWith('.local')) return true;
  try { return new URLSearchParams(location.search).has('dev'); } catch { return false; }
}

function mountDevSkip() {
  if (!isDevEnv()) return;
  if (document.getElementById('dev-skip')) return;
  const bar = document.createElement('div');
  bar.id = 'dev-skip';
  bar.title = 'Dev tool: jump to any room without solving (inspection only)';
  bar.innerHTML = `
    <span class="dev-tag">DEV</span>
    <button class="dev-btn" data-dev="-1" aria-label="Previous room" title="Previous room">&#9664;</button>
    <select id="dev-room" aria-label="Jump to room"></select>
    <button class="dev-btn" data-dev="1" aria-label="Next room" title="Next room">&#9654;</button>`;
  document.body.appendChild(bar);

  const sel = /** @type {HTMLSelectElement} */ (bar.querySelector('#dev-room'));
  rooms.forEach((r, i) => {
    const o = document.createElement('option');
    o.value = String(i);
    o.textContent = `${i + 1}/${rooms.length} · ${r.title}`;
    sel.appendChild(o);
  });
  sel.addEventListener('change', () => devGoToRoom(Number(sel.value)));
  /** @type {NodeListOf<HTMLElement>} */
  (bar.querySelectorAll('[data-dev]')).forEach(btn => btn.addEventListener('click', () => {
    devGoToRoom((state.currentRoom || 0) + Number(btn.dataset.dev));
  }));
  syncDevSkip();
}

/** @param {number} idx target room index (wraps) */
function devGoToRoom(idx) {
  const N = rooms.length;
  if (!N) return;
  idx = ((idx % N) + N) % N;
  if (!state.started) {
    // reveal the in-game screen generically, then boot a fresh run
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    const gs = document.getElementById('game-screen');
    if (gs) gs.classList.remove('hidden');
    startRun(false);
  }
  state.timeLeft = TOTAL_SECONDS;   // don't let the clock end an inspection pass
  updateTimerDisplay();
  if (state.currentRoom !== idx) enterRoom(idx);
  else syncDevSkip();
}

function syncDevSkip() {
  const sel = /** @type {HTMLSelectElement | null} */ (document.getElementById('dev-room'));
  if (sel) sel.value = String(state.currentRoom);
}

// The ambience theme for this game, resolved fresh each start so a per-role
// function (e.g. Deep Six's diver/tender split) is re-evaluated on entry.
function ambienceKind() {
  const a = cfg.ambience;
  return typeof a === 'function' ? a() : a;
}

// Point the sound button's icon and tooltip at the current mute state (which
// persists across rooms/games/reloads; the game starts muted by default).
function syncSoundButton() {
  const m = audio.isMuted();
  const icon = document.getElementById('sound-icon');
  if (icon) icon.innerHTML = m ? '&#215;' : '&#9834;';
  const btn = document.getElementById('btn-sound');
  if (btn) btn.title = m ? 'הצליל כבוי — לחצי להפעלה' : 'הצליל פעיל — לחצי להשתקה';
}

/** @param {boolean} [resumed] */
export function startRun(resumed = false) {
  if (!resumed) {
    resetState();
    state.started = true;
    state.startedAt = Date.now();
    saveState();
  }
  audio.init();
  audio.startAmbience(ambienceKind());
  renderInventory();
  startTimer();
  startEmbers();
  enterRoom(state.currentRoom, true);
}

/** Reload the active room view after switching solo stations without resetting timers. */
export function reloadActiveRoom() {
  audio.startAmbience(ambienceKind());
  renderInventory();
  updateTimerDisplay();
  enterRoom(state.currentRoom, true);
}

/**
 * @param {number} idx
 * @param {boolean} [immediate]
 */
function enterRoom(idx, immediate = false) {
  state.currentRoom = idx;
  saveState();
  currentRoom = rooms[idx];
  game.selectedItem = null;

  $('#room-badge').textContent = `${romanNumeral(idx + 1)} / ${romanNumeral(rooms.length)}`;
  $('#room-title').textContent = currentRoom.title;

  renderScene(true);
  game.clearSay();
  maybeTouchTip();
  if (currentRoom.intro && !state.flags[`room${idx}_introSeen`]) {
    state.flags[`room${idx}_introSeen`] = true;
    saveState();
    game.say(currentRoom.intro);
  }
  if (currentRoom.onEnter) currentRoom.onEnter(game);
  syncDevSkip();
}

/** @param {number} idx */
function transitionToRoom(idx) {
  const fader = $('#fader');
  fader.classList.add('active');
  setTimeout(() => {
    enterRoom(idx);
    setTimeout(() => fader.classList.remove('active'), 150);
  }, 650);
}

/* ============================================================
   SCENE + HOTSPOTS
   ============================================================ */

/** @param {boolean} withEntrance */
function renderScene(withEntrance) {
  const sceneEl = $('#scene');
  let html = currentRoom.scene(state);
  // Resolve relative `art/…` asset refs against the game's absolute base so they
  // work regardless of the page's trailing slash / deploy base path (Pages vs Vercel).
  if (cfg && cfg.assetBase) html = html.replace(/(href|src|poster)="art\//g, `$1="${cfg.assetBase}art/`);
  sceneEl.innerHTML = html;
  if (withEntrance) {
    sceneEl.classList.remove('scene-enter');
    void sceneEl.offsetWidth;
    sceneEl.classList.add('scene-enter');
  }
  renderHotspots();
}

/** @type {number} */
let revealHandle = 0;
/** Make every hotspot glow briefly (touch screens: tap on empty scene space). */
function revealHotspots() {
  const layer = $('#hotspots');
  layer.classList.remove('reveal');
  void layer.offsetWidth;   // restart the glow if it's already running
  layer.classList.add('reveal');
  clearTimeout(revealHandle);
  revealHandle = window.setTimeout(() => layer.classList.remove('reveal'), 1600);
}

/** Once a session, tell a touch player how to find what they can tap. */
let touchTipDone = false;
function maybeTouchTip() {
  if (touchTipDone || !matchMedia('(hover: none)').matches) return;
  touchTipDone = true;
  try {
    if (sessionStorage.getItem('escape-touch-tip')) return;
    sessionStorage.setItem('escape-touch-tip', '1');
  } catch { /* private mode: show it anyway */ }
  window.setTimeout(() => toast('טיפ: הקישי על מקום ריק בסצנה כדי להאיר את כל האזורים הלחיצים.'), 2500);
}

function renderHotspots() {
  const layer = $('#hotspots');
  layer.innerHTML = '';
  const spots = currentRoom.hotspots(state) || [];
  // touch screens: how far each small hotspot's hit area may grow into free space
  const growth = touchGrowth(spots);
  for (const [i, spot] of spots.entries()) {
    const el = document.createElement('button');
    el.className = 'hotspot';
    el.dataset.label = spot.label || '';
    el.setAttribute('aria-label', spot.label || 'אינטראקציה');
    // scene coordinates: 1600 x 900
    el.style.left = `${(spot.x / 1600) * 100}%`;
    el.style.top = `${(spot.y / 900) * 100}%`;
    el.style.width = `${(spot.w / 1600) * 100}%`;
    el.style.height = `${(spot.h / 900) * 100}%`;
    const g = growth[i];
    if (g.l || g.r || g.t || g.b) {
      // .hotspot::before (touch only): left/right are % of the hotspot's width, top/bottom of its height
      el.style.setProperty('--hit-l', `${(g.l / spot.w) * 100}%`);
      el.style.setProperty('--hit-r', `${(g.r / spot.w) * 100}%`);
      el.style.setProperty('--hit-t', `${(g.t / spot.h) * 100}%`);
      el.style.setProperty('--hit-b', `${(g.b / spot.h) * 100}%`);
    }
    if (spot.y < 120) el.classList.add('label-below');
    el.addEventListener('click', () => {
      audio.playSfx('click');
      spot.onInteract(game);
    });
    layer.appendChild(el);
  }
}

/* ============================================================
   TYPEWRITER NARRATION
   ============================================================ */

function nextMessage() {
  const card = $('#message-card');
  if (hideHandle) { clearTimeout(hideHandle); hideHandle = null; }
  if (messageQueue.length === 0) {
    card.classList.add('hidden');
    return;
  }
  const text = /** @type {string} */ (messageQueue.shift());   // guarded: queue non-empty above
  card.classList.remove('hidden', 'done');
  const target = $('#message-text');
  target.textContent = '';
  typing = true;
  let i = 0;
  const step = () => {
    if (i >= text.length) { finishTyping(); return; }
    target.textContent += text[i++];
    typeHandle = setTimeout(step, text[i - 1] === '.' ? 90 : 17);
  };
  typeHandle = setTimeout(step, 60);
  card.dataset.fullText = text;
}

function skipTyping() {
  const card = $('#message-card');
  stopTyping();
  $('#message-text').textContent = card.dataset.fullText || '';
  card.classList.add('done');
}

function finishTyping() {
  typing = false;
  $('#message-card').classList.add('done');
  // narration lives in its own bar below the scene (never covers it);
  // auto-advance after a comfortable read so the bar stays fresh
  if (hideHandle) clearTimeout(hideHandle);
  hideHandle = setTimeout(() => {
    if (!typing) nextMessage();
  }, 9000);
}

function stopTyping() {
  typing = false;
  if (typeHandle) { clearTimeout(typeHandle); typeHandle = null; }
}

/* ============================================================
   INVENTORY
   ============================================================ */

/** @param {string | null} [justAddedId] */
function renderInventory(justAddedId = null) {
  const slots = $('#inv-slots');
  slots.innerHTML = '';
  for (const id of state.inventory) {
    const item = getItem(id);
    const el = document.createElement('div');
    el.className = 'inv-item';
    el.dataset.name = item.name;
    el.innerHTML = item.icon;
    if (id === justAddedId) el.classList.add('just-added');
    if (id === game.selectedItem) el.classList.add('selected');
    el.addEventListener('click', () => {
      if (game.selectedItem === id) {
        game.selectedItem = null;
        renderInventory();
      } else if (game.selectedItem) {
        // holding A, clicked B -> try to combine
        const combo = getCombo(game.selectedItem, id);
        if (combo) {
          const held = game.selectedItem;
          game.selectedItem = null;
          combo.onCombine(game, held, id);
          renderInventory();
        } else {
          game.say('שני הפריטים האלה לא מתחברים זה לזה.');
          game.selectedItem = id;
          renderInventory();
        }
      } else {
        game.selectedItem = id;
        renderInventory();
        game.say(`${item.name} בידך. ${item.description}`);
      }
      audio.playSfx('click');
    });
    slots.appendChild(el);
  }
}

// animate an item icon flying from a scene point into the inventory bar
/**
 * @param {string} itemId
 * @param {{ x: number, y: number }} from
 */
function flyToInventory(itemId, from) {
  const wrap = $('#scene-wrap').getBoundingClientRect();
  const startX = wrap.left + (from.x / 1600) * wrap.width;
  const startY = wrap.top + (from.y / 900) * wrap.height;
  const slots = $('#inv-slots');
  const lastSlot = slots.lastElementChild?.getBoundingClientRect();
  const inv = $('#inventory').getBoundingClientRect();
  const endX = lastSlot ? lastSlot.left + lastSlot.width / 2 : inv.right - 100;
  const endY = lastSlot ? lastSlot.top + lastSlot.height / 2 : inv.top + inv.height / 2;

  const el = document.createElement('div');
  el.className = 'fly-item';
  el.innerHTML = getItem(itemId).icon;
  el.style.left = `${startX - 23}px`;
  el.style.top = `${startY - 23}px`;
  $('#fly-layer').appendChild(el);

  el.animate([
    { transform: 'translate(0,0) scale(1.4)', opacity: 1 },
    { transform: `translate(${(endX - startX) * 0.5}px, ${(endY - startY) * 0.3 - 60}px) scale(1.1)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.35)`, opacity: 0.2 },
  ], { duration: 750, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' }).onfinish = () => el.remove();
}

/* ============================================================
   MODALS
   ============================================================ */

/**
 * @param {{ title?: string, html?: string, wide?: boolean, buttons?: ModalButton[] | null, onClose?: (() => void) | null }} opts
 * @returns {ModalHandle}
 */
function openModal({ title, html, wide, buttons, onClose }) {
  const root = $('#modal-root');
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const card = document.createElement('div');
  card.className = 'modal-card' + (wide ? ' wide' : '');

  card.innerHTML = `
    <div class="modal-head">
      <span class="modal-title"></span>
      <button class="modal-close" aria-label="סגירה">&#10005;</button>
    </div>
    <div class="modal-body"></div>
  `;
  /** @type {HTMLElement} */ (card.querySelector('.modal-title')).textContent = title || '';
  const body = /** @type {HTMLElement} */ (card.querySelector('.modal-body'));
  if (typeof html === 'string') body.innerHTML = html;

  if (buttons && buttons.length) {
    const foot = document.createElement('div');
    foot.className = 'modal-foot';
    for (const b of buttons) {
      const btn = document.createElement('button');
      btn.className = `btn ${b.class || ''}`;
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        if (b.onClick) b.onClick();
        if (b.closes !== false) close();
      });
      foot.appendChild(btn);
    }
    card.appendChild(foot);
  }

  root.appendChild(backdrop);
  root.appendChild(card);
  requestAnimationFrame(() => {
    backdrop.classList.add('show');
    card.classList.add('show');
  });

  let closed = false;
  function close() {
    if (closed) return;
    closed = true;
    document.removeEventListener('keydown', onKey);
    backdrop.classList.remove('show');
    card.classList.remove('show');
    setTimeout(() => { backdrop.remove(); card.remove(); }, 350);
    if (onClose) onClose();
  }
  /** @param {KeyboardEvent} e */
  function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }
  document.addEventListener('keydown', onKey);
  backdrop.addEventListener('click', close);
  /** @type {HTMLElement} */ (card.querySelector('.modal-close')).addEventListener('click', close);

  return { close, card, body };
}

function burst() {
  const el = document.createElement('div');
  el.className = 'solve-burst';
  $('#scene-wrap').appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

/* ============================================================
   PILGRIM'S JOURNAL
   ============================================================ */

/**
 * @param {number} rays
 * @param {string} letter
 */
function sunSketch(rays, letter) {
  // small hand-sketched sun: circle + N rays + letter beneath
  const cx = 40, cy = 34, r = 13;
  let rayLines = '';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + Math.cos(a) * (r + 3), y1 = cy + Math.sin(a) * (r + 3);
    const x2 = cx + Math.cos(a) * (r + 12), y2 = cy + Math.sin(a) * (r + 12);
    rayLines += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#c9a227" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 80 92" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#c9a227" stroke-width="2.6"/>
    ${rayLines}
    <text x="${cx}" y="82" text-anchor="middle" font-size="24" fill="#e8d9b0"
      font-family="Palatino Linotype, Georgia, serif">${letter}</text>
  </svg>`;
}

/** @param {import('./state.js').JournalEntry} e — always a 'sun' entry here */
function defaultCollectibleCard(e) {
  const sun = /** @type {{ rays: number, letter: string }} */ (e.sun);
  return `${sunSketch(sun.rays, sun.letter)}
    <div class="journal-sun-cap">${sun.rays} קרניים &middot; ${e.title}</div>`;
}

function openJournal() {
  audio.playSfx('page');
  const suns = state.journal.filter(e => e.category === 'sun');
  const notes = state.journal.filter(e => e.category !== 'sun');
  const renderCard = cfg.renderCollectible || defaultCollectibleCard;

  const sunsHtml = suns.length
    ? `<div class="journal-section-title">${cfg.collectiblesTitle || 'שמשות הדרך'}</div>
       <div class="journal-suns">${suns.map(e =>
         `<div class="journal-sun" title="${e.title}">${renderCard(e)}</div>`).join('')}</div>`
    : '';

  const notesHtml = notes.length
    ? `<div class="journal-section-title">פתקים ומסמכים</div>` + notes.map(e =>
        `<details class="journal-entry"><summary>${e.title}</summary><div class="journal-entry-body">${e.html || ''}</div></details>`).join('')
    : '';

  game.dialog({
    title: cfg.journalTitle || 'יומן',
    wide: true,
    html: (suns.length || notes.length)
      ? sunsHtml + notesHtml
      : `<p style="color: var(--text-dim);">${cfg.journalEmpty ||
         'דפים ריקים שממתינים לך, מאיה. כל דבר שחשוב לזכור ייכתב כאן ברגע שתבחני אותו.'}</p>`,
  });
}

/** @type {HTMLElement | null} */
let toastEl = null;
/**
 * @param {string} text
 * @param {string} [costLabel]
 */
function toast(text, costLabel = '') {
  if (toastEl) toastEl.remove();
  toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.innerHTML = `<span></span>${costLabel ? `<span class="toast-cost">${costLabel}</span>` : ''}`;
  /** @type {HTMLElement} */ (toastEl.querySelector('span')).textContent = text;
  document.body.appendChild(toastEl);
  const el = toastEl;
  setTimeout(() => {
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 450);
  }, 5200);
}

/* ============================================================
   TIMER
   ============================================================ */

let orientationPaused = false;

function startTimer() {
  stopTimer();
  updateTimerDisplay();
  timerHandle = setInterval(() => {
    if (orientationPaused) return;
    state.timeLeft -= 1;
    if (state.timeLeft % 15 === 0) saveState();
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      stopTimer();
      defeat();
    }
  }, 1000);
}

function stopTimer() {
  if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
}

function updateTimerDisplay() {
  const t = Math.max(0, state.timeLeft);
  const m = Math.floor(t / 60);
  const s = t % 60;
  const el = $('#timer');
  el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  el.classList.toggle('warn', t <= 600 && t > 300);
  el.classList.toggle('crit', t <= 300);
}

/* ============================================================
   EMBERS (ambient particles)
   ============================================================ */

function startEmbers() {
  stopEmbers();
  const layer = $('#embers');
  emberHandle = setInterval(() => {
    if (document.hidden || layer.childElementCount > 26) return;
    const e = document.createElement('div');
    e.className = 'ember';
    e.style.left = `${Math.random() * 100}%`;
    e.style.setProperty('--sz', `${2 + Math.random() * 3.5}px`);
    e.style.setProperty('--dur', `${5 + Math.random() * 6}s`);
    e.style.setProperty('--driftX', `${-40 + Math.random() * 80}px`);
    e.style.setProperty('--rise', `${45 + Math.random() * 45}vh`);
    e.style.setProperty('--peak', `${0.4 + Math.random() * 0.5}`);
    e.addEventListener('animationend', () => e.remove());
    layer.appendChild(e);
  }, 800);
}

function stopEmbers() {
  if (emberHandle) { clearInterval(emberHandle); emberHandle = null; }
}

/* ============================================================
   END STATES
   ============================================================ */

/** A cinematic video banner for the end screen, resolved against the game's
 *  asset base so it works under any deploy path. Empty when no art is set.
 *  @param {string | undefined} art @param {string | undefined} poster */
function endHeroHtml(art, poster) {
  if (!art) return '';
  const base = cfg.assetBase || '';
  if (!/\.(mp4|webm)$/i.test(art)) {
    return `<div class="end-hero"><img src="${base}${art}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"/></div>`;
  }
  const posterAttr = poster ? ` poster="${base}${poster}"` : '';
  return `<div class="end-hero"><video autoplay muted loop playsinline${posterAttr}><source src="${base}${art}" type="video/mp4"></video></div>`;
}

function victory() {
  stopTimer();
  state.finished = true;
  saveState();
  audio.playSfx('victory');

  const t = Math.max(0, state.timeLeft);
  const m = Math.floor(t / 60), s = t % 60;

  // record completion + best time for the series dashboard
  try {
    const key = `${getSaveKey()}-victory`;
    const rec = JSON.parse(localStorage.getItem(key) || '{}');
    rec.completions = (rec.completions || 0) + 1;
    rec.bestTimeLeft = Math.max(rec.bestTimeLeft || 0, t);
    rec.lastFinished = Date.now();
    localStorage.setItem(key, JSON.stringify(rec));
  } catch { /* storage unavailable */ }

  const v = cfg.victory || /** @type {NonNullable<GameConfig['victory']>} */ ({});
  game.dialog({
    title: v.title || 'חירות',
    html: `
      <div class="end-screen">
        ${endHeroHtml(v.art, v.poster)}
        <h2>${v.heading || 'הצלחת להימלט, מאיה!'}</h2>
        <p class="end-story">${v.story || ''}</p>
        <div class="end-stats">
          <div class="end-stat"><div class="num">${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}</div><div class="lbl">זמן שנותר</div></div>
          <div class="end-stat"><div class="num">${state.totalHints}</div><div class="lbl">רמזים בשימוש</div></div>
          <div class="end-stat"><div class="num">${romanNumeral(rooms.length)}</div><div class="lbl">חדרים שפוצחו</div></div>
        </div>
      </div>`,
    buttons: [
      { label: 'שתפי את הבריחה', class: 'btn-primary', closes: false, onClick: () => shareEscape(m, s) },
      { label: 'בריחה חוזרת', class: 'btn-ghost', onClick: () => { if (onGameEnd) onGameEnd('restart'); } },
      { label: 'חזרה למסך הראשי', class: 'btn-ghost', onClick: () => { if (onGameEnd) onGameEnd('title'); } },
    ],
  });
}

// Share the run — the native share sheet on mobile, clipboard copy elsewhere.
/** @param {number} m @param {number} s */
function shareEscape(m, s) {
  const name = document.title.split(/\s[—–-]\s/)[0].trim() || 'חדר הבריחה';
  const time = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  const url = location.origin + location.pathname;
  const line = `מאיה שקד הצליחה להימלט מ״${name}״ כשנותרו ${time} על השעון! תצליחו לעבור אותה?`;
  if (navigator.share) {
    navigator.share({ title: name, text: line, url }).catch(() => { /* dismissed */ });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(`${line} ${url}`).then(
      () => toast('התוצאה הועתקה ללוח'),
      () => toast('לא ניתן להעתיק — לחצי לחיצה ארוכה לבחירה'),
    );
  } else {
    toast(line);
  }
}

function defeat() {
  state.finished = true;
  saveState();
  const fader = $('#fader');
  fader.classList.add('active');
  setTimeout(() => {
    fader.classList.remove('active');
    const d = cfg.defeat || /** @type {NonNullable<GameConfig['defeat']>} */ ({});
    game.dialog({
      title: d.title || 'אזל הזמן',
      html: `
        <div class="end-screen defeat">
          ${endHeroHtml(d.art, d.poster)}
          <h2>${d.heading || 'הזמן תם'}</h2>
          <p class="end-story">${d.story || ''}</p>
        </div>`,
      buttons: [
        { label: d.retryLabel || 'נסי שוב (החדר הזה, 15:00)', class: 'btn-primary', onClick: () => { if (onGameEnd) onGameEnd('retry'); } },
        { label: d.restartLabel || 'התחילי מהתחלה', class: 'btn-ghost', onClick: () => { if (onGameEnd) onGameEnd('restart'); } },
        { label: 'וותרי', class: 'btn-ghost', onClick: () => { if (onGameEnd) onGameEnd('title'); } },
      ],
    });
  }, 900);
}

// Retry after defeat: keep all progress, fresh 15 minutes, same chamber.
export function retryCurrentRoom() {
  state.finished = false;
  state.timeLeft = 15 * 60;
  saveState();
  audio.startAmbience(ambienceKind());
  startTimer();
  startEmbers();
  enterRoom(state.currentRoom, true);
}

function confirmRestart() {
  game.dialog({
    title: 'להתחיל מהתחלה?',
    html: `<p>${cfg.restartConfirm || 'מאיה, האם לנטוש את הבריחה הנוכחית ולהתחיל מחדש? כל ההתקדמות תאבד.'}</p>`,
    buttons: [
      { label: 'המשיכי לשחק', class: 'btn-ghost' },
      { label: 'התחילי מחדש', class: 'btn-danger', onClick: () => { if (onGameEnd) onGameEnd('restart'); } },
    ],
  });
}

/* ============================================================
   UTIL
   ============================================================ */

/** @param {number} n */
function romanNumeral(n) {
  /** @type {[number, string][]} */
  const map = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, sym] of map) while (n >= v) { out += sym; n -= v; }
  return out;
}

export function teardown() {
  stopTimer();
  stopEmbers();
  audio.stopAmbience();
}
