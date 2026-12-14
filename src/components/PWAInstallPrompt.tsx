"use client";

import React, { useEffect, useState } from "react";
import { useOnlineStatus, usePWAInstall } from "../hooks/usePWAInstall";

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function InstallGuideModal({
  isIOS,
  inIframe,
  pageUrl,
  onClose,
}: {
  isIOS: boolean;
  inIframe: boolean;
  pageUrl: string;
  onClose: () => void;
}) {
  return (
    <div className="pwa-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="pwa-guide-title" dir="rtl" onClick={onClose}>
      <div className="pwa-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pwa-modal-close" aria-label="סגירה" onClick={onClose}>
          &times;
        </button>
        <p className="pwa-modal-kicker">הורדת אפליקציית הדפדפן · מומלץ</p>
        <h3 id="pwa-guide-title" className="pwa-modal-title">
          התקיני את &ldquo;מאיה וברונו&rdquo; למסך מלא לרוחב
        </h3>
        <p className="pwa-modal-lead">
          הפעלה כאפליקציה מסתירה את סרגלי הדפדפן, מגדילה את זירות החידות, משפרת את השליטה במגע ומאפשרת משחק רציף במסך על הצד.
        </p>

        {isIOS ? (
          <ol className="pwa-steps">
            <li>לחצי על כפתור <strong>השיתוף (Share)</strong> בסרגל התחתון או העליון של Safari.</li>
            <li>גללי למטה ובחרי ב-<strong>&ldquo;הוספה למסך הבית&rdquo; (Add to Home Screen)</strong>.</li>
            <li>אשרי <strong>הוספה</strong> והפעילי מהאייקון על מסך הבית במסך לרוחב.</li>
          </ol>
        ) : (
          <ol className="pwa-steps">
            {inIframe ? (
              <li>
                פתחי תחילה את האתר בלשונית דפדפן עצמאית (מחוץ למסגרת תצוגה) כדי לאפשר התקנה ישירה:{" "}
                <a className="pwa-open-tab" href={pageUrl} target="_blank" rel="noopener noreferrer">
                  פתיחה בחלון מלא &larr;
                </a>
              </li>
            ) : null}
            <li>לחצי על סמל <strong>התקנת האפליקציה</strong> בצד שורת הכתובת של Chrome / Edge, או פתחי את תפריט הדפדפן (&vellip;).</li>
            <li>בחרי ב-<strong>&ldquo;התקנת אפליקציה&rdquo; / &ldquo;הוספה למסך הבית&rdquo;</strong> כדי לקבל גישה מיידית במסך מלא לרוחב.</li>
          </ol>
        )}

        <div className="pwa-modal-actions">
          <button type="button" className="btn-play" onClick={onClose}>
            הבנתי, חזרה למשחק
          </button>
        </div>
      </div>
    </div>
  );
}

export const PWAInstallNavButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [inIframe, setInIframe] = useState(false);
  const [pageUrl, setPageUrl] = useState("/");

  useEffect(() => {
    setInIframe(window.self !== window.top);
    setPageUrl(window.location.href);
  }, []);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        className="pwa-nav-btn"
        onClick={handleClick}
        title="מומלץ להוריד כאפליקציית דפדפן לחוויה מלאה ושליטה טובה יותר במסך לרוחב"
      >
        <DownloadIcon />
        <span>הורידי אפליקציה · מומלץ</span>
      </button>
      {showGuide && (
        <InstallGuideModal isIOS={isIOS} inIframe={inIframe} pageUrl={pageUrl} onClose={() => setShowGuide(false)} />
      )}
    </>
  );
};

export const PWAInstallBanner: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [inIframe, setInIframe] = useState(false);
  const [pageUrl, setPageUrl] = useState("/");

  useEffect(() => {
    setInIframe(window.self !== window.top);
    setPageUrl(window.location.href);
  }, []);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <section className="pwa-recommend-wrap" aria-label="המלצה להורדת אפליקציית הדפדפן" dir="rtl">
        <div className="pwa-recommend-banner">
          <div className="pwa-recommend-icon" aria-hidden="true">
            <img src="/pwa-192x192.png" alt="" width="48" height="48" />
          </div>
          <div className="pwa-recommend-copy">
            <div className="pwa-recommend-eyebrow">
              <span className="pwa-rec-badge">המלצה להורדה</span>
              <span>מותאם למסך מלא על הצד</span>
            </div>
            <h2>הורידי את האתר כאפליקציית דפדפן לראייה חדה ושליטה טובה יותר</h2>
            <p>
              ההורדה מוסיפה אייקון ישיר ללא חנות אפליקציות, מפנה את שורות הכתובת לתצוגה גדולה יותר של החידות ומבטיחה חוויה מלאה במסך לרוחב.
            </p>
          </div>
          <div className="pwa-recommend-cta">
            <button type="button" className="btn-play pwa-banner-btn" onClick={handleClick}>
              <DownloadIcon />
              <span>הורידי עכשיו (מומלץ)</span>
            </button>
          </div>
        </div>
      </section>
      {showGuide && (
        <InstallGuideModal isIOS={isIOS} inIframe={inIframe} pageUrl={pageUrl} onClose={() => setShowGuide(false)} />
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="pwa-offline-pill" role="status" dir="rtl">
      <span className="pwa-offline-dot" aria-hidden="true" />
      <span>מצב אופליין — החדרים השמורים זמינים מהזיכרון המקומי</span>
    </div>
  );
};
