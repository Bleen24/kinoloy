import React, { useRef, useState } from 'react';
import { X, Download, Upload, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function BackupModal({
  isOpen,
  onClose,
  watchedMedia,
  watchedCw,
  watchedRebellion,
  onImportData,
  onResetAll,
  stats
}) {
  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    const payload = {
      app: 'HOLOCRON_STAR_WARS_CANON',
      version: 2,
      exportedAt: new Date().toISOString(),
      watchedMedia,
      watchedCw,
      watchedRebellion
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const datePart = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `holocron-star-wars-progres-${datePart}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setFeedback({ type: 'success', text: 'Fișierul JSON de backup a fost descărcat cu succes!' });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (
          typeof parsed !== 'object' ||
          (!parsed.watchedMedia && !parsed.watchedCw && !parsed.watchedRebellion)
        ) {
          throw new Error('Format nerecunoscut');
        }
        onImportData({
          watchedMedia: parsed.watchedMedia || {},
          watchedCw: parsed.watchedCw || {},
          watchedRebellion: parsed.watchedRebellion || {}
        });
        setFeedback({
          type: 'success',
          text: 'Progresul a fost restaurat cu succes din fișierul de backup!'
        });
      } catch {
        setFeedback({
          type: 'error',
          text: 'Fișier invalid! Alege un fișier .json exportat anterior din Holocron.'
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" style={{ maxWidth: '620px' }} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          style={{
            float: 'right',
            background: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid var(--border-subtle)',
            color: '#fff',
            width: 36,
            height: 36,
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.74rem', color: 'var(--holo-cyan)', letterSpacing: '0.14em' }}>
          ARHIVA PERSONALĂ // SALVARE & RESTAURARE
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: '#fff', marginTop: '0.2rem', marginBottom: '0.6rem' }}>
          Progres Vizionare & Backup JSON
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
          Progresul tău este salvat automat în memoria browserului. Folosește opțiunile de mai jos pentru a salva o copie pe disc (ca să o muți pe alt PC/browser sau să nu o pierzi la ștergerea datelor de navigare).
        </p>

        {/* Breakdown KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem', marginBottom: '1.25rem' }}>
          <div className="kpi-card">
            <div className="kpi-value">{stats.mediaWatched} / {stats.mediaTotal}</div>
            <div className="kpi-label">Producții Media Canon</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value" style={{ color: '#7dd3fc' }}>{stats.cwWatched} / {stats.cwTotal}</div>
            <div className="kpi-label">The Clone Wars (134 intrări)</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value" style={{ color: '#fb923c' }}>{stats.andorWatched} / {stats.andorTotal}</div>
            <div className="kpi-label">Andor Sezoanele 1–2</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value" style={{ color: '#c084fc' }}>{stats.rebelsWatched} / {stats.rebelsTotal}</div>
            <div className="kpi-label">Star Wars Rebels S1–S4</div>
          </div>
        </div>

        {feedback && (
          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '10px',
              marginBottom: '1rem',
              fontSize: '0.86rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: feedback.type === 'success' ? 'rgba(16, 185, 129, 0.16)' : 'rgba(239, 68, 68, 0.16)',
              border: `1px solid ${feedback.type === 'success' ? '#10b981' : '#ef4444'}`,
              color: feedback.type === 'success' ? '#6ee7b7' : '#fca5a5'
            }}
          >
            {feedback.type === 'success' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
            {feedback.text}
          </div>
        )}

        {/* Export / Import Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.4rem' }}>
          <button
            type="button"
            className="watch-btn"
            style={{
              flex: 1,
              justifyContent: 'center',
              padding: '0.75rem 1rem',
              borderColor: 'var(--holo-cyan)',
              background: 'rgba(56, 189, 248, 0.16)',
              color: '#fff'
            }}
            onClick={handleExport}
          >
            <Download size={16} /> Exportă Progres (.json)
          </button>

          <button
            type="button"
            className="watch-btn"
            style={{
              flex: 1,
              justifyContent: 'center',
              padding: '0.75rem 1rem',
              borderColor: '#10b981',
              background: 'rgba(16, 185, 129, 0.15)',
              color: '#fff'
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} /> Importă din Fișier (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        {/* Safe Reset */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Vrei să reîncepi maratonul de la zero?
          </span>
          {!confirmReset ? (
            <button
              type="button"
              className="watch-btn"
              style={{ borderColor: 'rgba(239, 68, 68, 0.45)', color: '#fca5a5' }}
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} /> Resetează tot progresul
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="watch-btn"
                style={{ background: 'rgba(239, 68, 68, 0.25)', borderColor: '#ef4444', color: '#fff' }}
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setFeedback({ type: 'success', text: 'Tot progresul a fost resetat la zero.' });
                }}
              >
                Confirmă ștergerea
              </button>
              <button
                type="button"
                className="watch-btn"
                onClick={() => setConfirmReset(false)}
              >
                Anulează
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
