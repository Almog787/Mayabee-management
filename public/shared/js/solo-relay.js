// Solo Relay Coordinator: adapts multi-role (2-player & 4-player) escape rooms
// into seamless Single-Player adventures for Maya Shaked & Bruno, while
// keeping the multi-screen co-op capability intact when ?coop=1 (or ?duo=1 /
// ?role=...) is requested in the URL.

import { state, freshState, configureSave, hasSave, loadState, saveState, resetState } from './state.js';
import { startRun, reloadActiveRoom, game } from './engine.js';

export function isCoopMode() {
  try {
    const p = new URLSearchParams(location.search);
    return p.get('coop') === '1' || p.get('duo') === '1' || p.has('role');
  } catch {
    return false;
  }
}

/**
 * @param {{
 *   slug: string,
 *   roles: { id: string, label: string, who?: string }[],
 *   setRole: (r: any) => void,
 *   getRole: () => string,
 *   saveKeyForRole: () => string,
 *   collectiblesByRoom?: Record<number, { role: string, id: string }[]>,
 *   onEnterCoop?: () => void,
 *   howSoloHtml?: string,
 * }} opts
 */
export function setupSoloRelay(opts) {
  const {
    slug,
    roles,
    setRole,
    getRole,
    saveKeyForRole,
    collectiblesByRoom = {},
    howSoloHtml,
  } = opts;

  if (isCoopMode()) return { solo: false };

  const roleIds = roles.map(r => r.id);
  const roleLabel = (id) => roles.find(r => r.id === id)?.label || id;
  const saveKeyOf = (id) => `${slug}-${id}-save-v1`;

  // Mount slim solo station-switcher bar under #hud inside #game-screen
  function ensureBar() {
    let bar = document.getElementById('solo-relay-bar');
    if (bar) return bar;
    const gs = document.getElementById('game-screen');
    const stage = document.getElementById('stage');
    if (!gs || !stage) return null;
    bar = document.createElement('div');
    bar.id = 'solo-relay-bar';
    bar.dir = 'rtl';
    bar.innerHTML = `
      <span class="solo-bar-lbl">עמדת תצפית (מאיה וברונו):</span>
      <div class="solo-tabs" role="tablist" aria-label="מעבר בין עמדות החדר"></div>
    `;
    gs.insertBefore(bar, stage);
    const tabs = bar.querySelector('.solo-tabs');
    for (const r of roles) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'solo-tab';
      btn.dataset.role = r.id;
      btn.setAttribute('role', 'tab');
      btn.textContent = r.who ? `${r.who} · ${r.label}` : r.label;
      btn.addEventListener('click', () => switchRole(r.id));
      tabs.appendChild(btn);
    }
    return bar;
  }

  function paintBar() {
    const cur = getRole();
    const bar = ensureBar();
    if (!bar) return;
    bar.querySelectorAll('.solo-tab').forEach(btn => {
      const active = btn.dataset.role === cur;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function mergeJournal(intoJournal, fromJournal) {
    const out = Array.isArray(intoJournal) ? [...intoJournal] : [];
    for (const entry of fromJournal || []) {
      if (!out.some(e => e.id === entry.id)) out.push(entry);
    }
    return out;
  }

  // Merge journals across all saved roles so Maya never misses collectibles/notes
  function pullAllJournals() {
    let combined = [...(state.journal || [])];
    for (const id of roleIds) {
      try {
        const raw = localStorage.getItem(saveKeyOf(id));
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        combined = mergeJournal(combined, parsed.journal);
      } catch { /* ignore */ }
    }
    state.journal = combined;
  }

  function syncSiblings(nextRoomIdx) {
    const shared = {
      currentRoom: typeof nextRoomIdx === 'number' ? nextRoomIdx : state.currentRoom,
      timeLeft: state.timeLeft,
      started: state.started,
      finished: state.finished,
      startedAt: state.startedAt,
      totalHints: state.totalHints,
      penaltySeconds: state.penaltySeconds,
      journal: state.journal,
    };
    const cur = getRole();
    for (const id of roleIds) {
      if (id === cur) continue;
      const key = saveKeyOf(id);
      let s = freshState();
      try {
        const raw = localStorage.getItem(key);
        if (raw) s = Object.assign(freshState(), JSON.parse(raw));
      } catch { /* ignore */ }
      s.currentRoom = shared.currentRoom;
      s.timeLeft = shared.timeLeft;
      s.started = shared.started;
      s.finished = shared.finished;
      s.startedAt = s.startedAt || shared.startedAt;
      s.totalHints = Math.max(s.totalHints || 0, shared.totalHints || 0);
      s.penaltySeconds = Math.max(s.penaltySeconds || 0, shared.penaltySeconds || 0);
      s.journal = mergeJournal(s.journal, shared.journal);
      try { localStorage.setItem(key, JSON.stringify(s)); } catch { /* ignore */ }
    }
  }

  function switchRole(targetRole) {
    const cur = getRole();
    if (cur === targetRole) return;
    pullAllJournals();
    saveState();
    const snap = {
      currentRoom: state.currentRoom,
      timeLeft: state.timeLeft,
      started: state.started,
      finished: state.finished,
      startedAt: state.startedAt,
      totalHints: state.totalHints,
      penaltySeconds: state.penaltySeconds,
      journal: [...(state.journal || [])],
    };

    setRole(targetRole);
    configureSave(saveKeyForRole());
    const loaded = loadState();
    if (!loaded) resetState();

    state.currentRoom = snap.currentRoom;
    state.timeLeft = snap.timeLeft;
    state.started = true;
    state.finished = snap.finished;
    state.startedAt = state.startedAt || snap.startedAt;
    state.totalHints = Math.max(state.totalHints || 0, snap.totalHints || 0);
    state.penaltySeconds = Math.max(state.penaltySeconds || 0, snap.penaltySeconds || 0);
    state.journal = mergeJournal(state.journal, snap.journal);
    saveState();

    paintBar();
    reloadActiveRoom();
  }

  function resetAllSoloSaves() {
    for (const id of roleIds) {
      try { localStorage.removeItem(saveKeyOf(id)); } catch { /* ignore */ }
    }
  }

  function anyRoleHasSave() {
    for (const id of roleIds) {
      setRole(id);
      configureSave(saveKeyForRole());
      if (hasSave()) return id;
    }
    return null;
  }

  function enterSolo() {
    ensureBar();
    const savedId = anyRoleHasSave();
    if (savedId) {
      setRole(savedId);
      configureSave(saveKeyForRole());
      loadState();
      pullAllJournals();
      saveState();
      paintBar();
      document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
      document.getElementById('game-screen').classList.remove('hidden');
      startRun(true);
    } else {
      resetAllSoloSaves();
      setRole(roleIds[0]);
      configureSave(saveKeyForRole());
      resetState();
      paintBar();
      document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
      document.getElementById('game-screen').classList.remove('hidden');
      startRun(false);
    }
  }

  function restartSolo() {
    resetAllSoloSaves();
    setRole(roleIds[0]);
    configureSave(saveKeyForRole());
    resetState();
    paintBar();
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById('game-screen').classList.remove('hidden');
    startRun(false);
  }

  // Called by engine before advancing to the next room: ensures Maya doesn't
  // accidentally leave a room before grabbing a collectible held on Bruno's view.
  function onBeforeAdvance(roomIdx, proceed) {
    pullAllJournals();
    const reqs = collectiblesByRoom[roomIdx] || [];
    const missing = reqs.find(req => !state.journal.some(e => e.id === req.id));
    if (!missing) return true;
    const where = roleLabel(missing.role);
    game.dialog({
      title: 'רגע מאיה — תג איסוף ממתין אצל ברונו',
      html: `<p>בעמדה של <strong>${where}</strong> עדיין מחכה פריט איסוף בחדר הזה שתזדקקי לו בסיום ההרפתקה. לעבור לשם עכשיו?</p>`,
      buttons: [
        { label: `עבורי אל ${where}`, class: 'btn-primary', onClick: () => switchRole(missing.role) },
        { label: 'המשיכי לחדר הבא בכל זאת', class: 'btn-ghost', onClick: proceed },
      ],
    });
    return false;
  }

  // Rewire title screen buttons from Role Select -> Direct Solo Start
  const beginBtn = document.getElementById('btn-begin');
  if (beginBtn) {
    const clone = beginBtn.cloneNode(true);
    clone.textContent = anyRoleHasSave() ? 'המשיכי בהרפתקה (מאיה וברונו)' : 'התחילי את ההרפתקה';
    beginBtn.replaceWith(clone);
    clone.addEventListener('click', enterSolo);
  }

  // Replace "How to play" dialog with clear Solo + Bruno station switching explanation
  const howBtn = document.getElementById('btn-how');
  if (howBtn) {
    const clone = howBtn.cloneNode(true);
    howBtn.replaceWith(clone);
    clone.addEventListener('click', () => {
      game.dialog({
        title: 'איך משחקים — מאיה וברונו (שחקנית יחידה)',
        html: howSoloHtml || `
          <p><strong>הרפתקת שחקנית יחידה למאיה שקד ולברונו חתול הטוקסידו!</strong> ההרפתקה הותאמה כך שתוכלי לפתור את כולה לבד, בלי צורך בשני מכשירים.</p>
          <p><strong>מעבר בין עמדות (מאיה וברונו).</strong> בחלק העליון של המסך מופיעה שורת מעבר בין העמדות בחדר (${roles.map(r => r.label).join(' · ')}). בלחיצה אחת תעברי בין נקודת המבט שלך לזו של ברונו כדי לקרוא קודים, להעביר רמזים ולאסוף את כל הפריטים.</p>
          <p><strong>יומן משותף ומעקב אוטומטי.</strong> כל הפתקים ופריטי האיסוף נאספים ליומן אחד, וכל עמדה זוכרת בדיוק מה פתרת בה. תקועה? לחצי על <strong>ברונו</strong> שבפינה לשלוש דרגות רמזים.</p>`,
        buttons: [
          { label: 'סגירה', class: 'btn-ghost' },
          { label: 'התחילי עכשיו', class: 'btn-primary', onClick: enterSolo },
        ],
      });
    });
  }

  // Adjust title-screen texts for Single Player + Maya & Bruno
  const foot = document.querySelector('#title-screen .title-foot');
  if (foot) {
    foot.textContent = 'מותאם לשחקנית יחידה · מאיה שקד וברונו · נבנה על ידי Almog787';
  }
  const kicker = document.querySelector('#title-screen .title-kicker');
  if (kicker) {
    kicker.textContent = kicker.textContent
      .replace(/שיתוף פעולה לשתי שומרות/g, 'שחקנית יחידה · מאיה וברונו')
      .replace(/שוד לשני מסכים/g, 'שחקנית יחידה · מאיה וברונו')
      .replace(/שוד קבוצתי[^·]*/g, 'שחקנית יחידה · מאיה וברונו')
      .replace(/שיתוף פעולה והסקה חברתית[^·]*/g, 'שחקנית יחידה · מאיה וברונו')
      .replace(/4 עד 8 מושבעים/g, 'מאיה וברונו')
      .replace(/3 עד 6 שותפות/g, 'מאיה וברונו');
  }

  return {
    solo: true,
    onBeforeAdvance,
    onRoomAdvance: (nextIdx) => syncSiblings(nextIdx),
    restartSolo,
    enterSolo,
  };
}
