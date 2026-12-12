// @ts-check
// Shared PWA install button, offline badge, Service Worker registration,
// fullscreen toggle, and mandatory Landscape Orientation Guard for all 12 rooms.

/** @typedef {Event & { prompt: () => Promise<void>, userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }} BeforeInstallPromptEvt */

/** @type {BeforeInstallPromptEvt | null} */
let deferredPrompt = null;
let initialized = false;

export async function requestLandscapeFullscreen() {
  try {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen && !document.fullscreenElement) {
      await docEl.requestFullscreen();
    }
  } catch {
    /* ignore if blocked by browser */
  }
  try {
    const orient = /** @type {ScreenOrientation & { lock?: (mode: string) => Promise<void> }} */ (screen.orientation);
    if (orient && typeof orient.lock === 'function') {
      await orient.lock('landscape');
    }
  } catch {
    /* ignore where programmatic lock is unsupported (desktop / iOS Safari) */
  }
}

function isStandaloneApp() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    /** @type {{ standalone?: boolean }} */ (window.navigator).standalone === true
  );
}

function isIOSDevice() {
  const ua = window.navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/**
 * @param {{
 *   dialog: (opts: { title: string, html: string, buttons?: { label: string, class?: string, onClick?: () => void }[] }) => void,
 *   onOrientationChange?: (isPortrait: boolean) => void,
 * }} opts
 */
export function initLandscapeAndPwa({ dialog, onOrientationChange }) {
  if (initialized) return;
  initialized = true;

  // 1. Service Worker registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  }

  // 2. Capture native install prompt
  const win = /** @type {Window & { __deferredPWAInstall?: BeforeInstallPromptEvt | null }} */ (window);
  if (win.__deferredPWAInstall) {
    deferredPrompt = win.__deferredPWAInstall;
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = /** @type {BeforeInstallPromptEvt} */ (e);
    win.__deferredPWAInstall = deferredPrompt;
    updateInstallBtnVisibility();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    win.__deferredPWAInstall = null;
    updateInstallBtnVisibility();
  });

  // 3. Mandatory Landscape Guard overlay
  let guard = document.getElementById('landscape-guard');
  if (!guard) {
    guard = document.createElement('div');
    guard.id = 'landscape-guard';
    guard.setAttribute('role', 'dialog');
    guard.setAttribute('aria-modal', 'true');
    guard.setAttribute('aria-labelledby', 'landscape-guard-title');
    guard.dir = 'rtl';
    guard.innerHTML = `
      <div class="landscape-guard-card">
        <div class="landscape-phone-anim" aria-hidden="true">
          <div class="landscape-phone-shell"><span class="landscape-phone-dot"></span></div>
          <span class="landscape-rotate-arrow">&#8635;</span>
        </div>
        <p class="landscape-guard-kicker">חוויית מסך על הצד · מאיה וברונו</p>
        <h2 id="landscape-guard-title">חובה לסובב את המסך לרוחב כדי לשחק</h2>
        <p class="landscape-guard-desc">כדי לראות את כל החידות בבירור, לשלוט בחפצים בנוחות ולהפיק את המקסימום מהמשחק של מאיה שקד וברונו — יש לשחק במסך על הצד (או להרחיב את החלון אופקית). השעון נעצר אוטומטית עד שתסובבי.</p>
        <button type="button" class="btn btn-primary landscape-guard-btn" id="btn-force-landscape">עברי למסך מלא לרוחב &#8635;</button>
      </div>`;
    document.body.appendChild(guard);
    const forceBtn = guard.querySelector('#btn-force-landscape');
    if (forceBtn) {
      forceBtn.addEventListener('click', () => { void requestLandscapeFullscreen(); });
    }
  }

  let wasPortrait = false;
  const checkOrientation = () => {
    const portrait =
      window.innerHeight > window.innerWidth ||
      window.matchMedia('(orientation: portrait)').matches;
    if (guard) {
      guard.classList.toggle('is-blocking', portrait);
      guard.setAttribute('aria-hidden', portrait ? 'false' : 'true');
    }
    document.documentElement.classList.toggle('is-portrait-locked', portrait);
    if (portrait !== wasPortrait) {
      wasPortrait = portrait;
      if (onOrientationChange) onOrientationChange(portrait);
    }
  };
  checkOrientation();
  window.addEventListener('resize', checkOrientation);
  window.addEventListener('orientationchange', checkOrientation);
  screen.orientation?.addEventListener?.('change', checkOrientation);

  // 4. Opportunistic landscape lock when pressing primary play actions on touch devices
  document.addEventListener('click', (e) => {
    const target = /** @type {HTMLElement | null} */ (e.target);
    if (!target) return;
    if (target.closest('#btn-new-game, #btn-continue, #btn-begin')) {
      if (window.matchMedia('(pointer: coarse)').matches) {
        void requestLandscapeFullscreen();
      }
    }
  }, true);

  // 5. Fullscreen / landscape button inside HUD
  const hudRight = document.querySelector('#hud .hud-right');
  if (hudRight && !document.getElementById('btn-fullscreen')) {
    const fsBtn = document.createElement('button');
    fsBtn.type = 'button';
    fsBtn.id = 'btn-fullscreen';
    fsBtn.className = 'hud-btn';
    fsBtn.title = 'מסך מלא לרוחב לשליטה ותצוגה מיטבית';
    fsBtn.setAttribute('aria-label', 'מסך מלא לרוחב');
    fsBtn.innerHTML = '<span class="hud-btn-icon">&#x26F6;</span>';
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen().catch(() => {});
      } else {
        void requestLandscapeFullscreen();
      }
    });
    const homeLink = hudRight.querySelector('a.hud-btn');
    if (homeLink) hudRight.insertBefore(fsBtn, homeLink);
    else hudRight.appendChild(fsBtn);
  }

  // 6. Recommended Download / Install button on Title Screen
  const titleButtons = document.querySelector('#title-screen .title-buttons');
  /** @type {HTMLButtonElement | null} */
  let installBtn = null;
  function updateInstallBtnVisibility() {
    if (!installBtn) return;
    installBtn.classList.toggle('hidden', isStandaloneApp());
  }

  if (titleButtons && !document.getElementById('btn-install-app')) {
    installBtn = document.createElement('button');
    installBtn.type = 'button';
    installBtn.id = 'btn-install-app';
    installBtn.className = 'btn btn-install-rec';
    installBtn.title = 'מומלץ להוריד כאפליקציית דפדפן לצפייה חדה ושליטה טובה יותר במסך לרוחב';
    installBtn.innerHTML = '&#11015;&nbsp; הורידי כאפליקציה (מומלץ)';
    installBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          deferredPrompt = null;
          win.__deferredPWAInstall = null;
          updateInstallBtnVisibility();
          return;
        }
      }
      const inIframe = window.self !== window.top;
      const steps = isIOSDevice()
        ? `<ol style="margin:12px 0;padding-inline-start:20px;line-height:1.6;">
             <li>לחצי על כפתור <strong>השיתוף (Share)</strong> בספארי.</li>
             <li>בחרי <strong>&ldquo;הוספה למסך הבית&rdquo; (Add to Home Screen)</strong>.</li>
             <li>פתחי מהאייקון במסך הבית למשחק מלא לרוחב.</li>
           </ol>`
        : `<ol style="margin:12px 0;padding-inline-start:20px;line-height:1.6;">
             ${inIframe ? `<li>פתחי קודם בלשונית מלאה: <a href="${location.href}" target="_blank" rel="noopener noreferrer" style="color:var(--gold-bright);text-decoration:underline;">פתיחה בחלון חדש</a>.</li>` : ''}
             <li>לחצי על סמל <strong>ההתקנה</strong> בשורת הכתובת של Chrome / Edge (או תפריט &vellip; &larr; התקנת אפליקציה).</li>
             <li>שחקי מאייקון האפליקציה במסך מלא לרוחב לשליטה וראייה מיטבית.</li>
           </ol>`;
      dialog({
        title: 'המלצה להורדה — אפליקציית מאיה וברונו',
        html: `<p>הורדת האפליקציה בדפדפן מסתירה סרגלים מיותרים, מגדילה את זירת החידות ומשפרת משמעותית את השליטה במצב מסך על הצד.</p>${steps}`,
        buttons: [{ label: 'סגירה', class: 'btn-primary' }],
      });
    });
    titleButtons.appendChild(installBtn);
    updateInstallBtnVisibility();
  }

  // 7. Offline status badge inside games
  const offlineEl = document.createElement('div');
  offlineEl.className = 'pwa-offline-pill hidden';
  offlineEl.dir = 'rtl';
  offlineEl.setAttribute('role', 'status');
  offlineEl.innerHTML = '<span class="pwa-offline-dot" aria-hidden="true"></span><span>מצב אופליין — פועל מהזיכרון המקומי</span>';
  document.body.appendChild(offlineEl);
  const syncOnline = () => offlineEl.classList.toggle('hidden', navigator.onLine !== false);
  syncOnline();
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
}
