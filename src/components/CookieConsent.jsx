import { tr } from '../i18n'
import React, { useEffect, useState } from 'react';
import { loadAnalytics, readConsent, removeAnalyticsCookies, saveConsent } from '../analytics';

export default function CookieConsent() {
  const [choice, setChoice] = useState(() => readConsent());
  const [open, setOpen] = useState(() => !readConsent());

  useEffect(() => {
    if (choice === 'granted') loadAnalytics();
  }, [choice]);

  const decide = (value) => {
    const hadAnalytics = choice === 'granted';
    saveConsent(value);
    setChoice(value);
    setOpen(false);
    if (value === 'denied' && hadAnalytics) {
      removeAnalyticsCookies();
      window.location.reload();
    }
  };

  if (!open) {
    return (
      <button type="button" className="cookie-reopen" onClick={() => setOpen(true)}>
        {tr("Cookie-uri")}
      </button>
    );
  }

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label={tr("Cookie-uri")}>
      <p>
        {tr("Folosim Google Analytics ca să vedem câți vizitatori are site-ul și ce pagini citesc. Cookie-urile de analiză se pun doar dacă ești de acord.")}
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn cookie-btn-secondary" onClick={() => decide('denied')}>
          {tr("Refuz")}
        </button>
        <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => decide('granted')}>
          {tr("Accept")}
        </button>
      </div>
    </div>
  );
}
