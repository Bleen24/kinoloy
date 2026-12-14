import React, { useRef, useState } from 'react';
import { X, Download, Upload, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function BackupModal({
  isOpen,
  onClose,
  watchedMedia,
  watchedCw,
  watchedRebellion,
  watchedTv,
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
      app: 'KINO_LOY_ARCHIVE',
      version: 3,
      exportedAt: new Date().toISOString(),
      watchedMedia,
      watchedCw,
      watchedRebellion,
      watchedTv
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const datePart = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `kino-loy-progress-${datePart}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setFeedback({ type: 'success', text: 'Backup JSON file downloaded successfully!' });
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
          (!parsed.watchedMedia && !parsed.watchedCw && !parsed.watchedRebellion && !parsed.watchedTv)
        ) {
          throw new Error('Invalid format');
        }
        onImportData({
          watchedMedia: parsed.watchedMedia || {},
          watchedCw: parsed.watchedCw || {},
          watchedRebellion: parsed.watchedRebellion || {},
          watchedTv: parsed.watchedTv || {}
        });
        setFeedback({
          type: 'success',
          text: 'Your watch progress has been restored from backup!'
        });
      } catch {
        setFeedback({
          type: 'error',
          text: 'Invalid file! Please choose a .json backup exported from Kino Loy.'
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
            background: 'var(--bg-inset)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-strong)',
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
          PERSONAL ARCHIVE // SAVE & RESTORE
        </div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-strong)', marginTop: '0.2rem', marginBottom: '0.6rem' }}>
          Watch Progress & JSON Backup
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
          Watch history is saved in this browser on this domain. Export a JSON backup to transfer it to another browser or device.
          {window.location.hostname === 'kinoloy.ro' && (
            <> Moving from pages.dev? <a href="https://kinoloy.pages.dev/backup" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--holo-cyan)' }}>Export your old progress</a> and import the file here.</>
          )}
          {window.location.hostname === 'kinoloy.pages.dev' && (
            <> Export your progress below, then import the file at <a href="https://kinoloy.ro/backup" style={{ color: 'var(--holo-cyan)' }}>kinoloy.ro</a>.</>
          )}
        </p>

        {/* Breakdown KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem', marginBottom: '1.25rem' }}>
          <div className="kpi-card">
            <div className="kpi-value">{stats.mediaWatched} / {stats.mediaTotal}</div>
            <div className="kpi-label">Star Wars Productions</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value" style={{ color: 'var(--holo-cyan-text)' }}>{stats.cwWatched} / {stats.cwTotal}</div>
            <div className="kpi-label">The Clone Wars (134 Entries)</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value" style={{ color: 'var(--rebel-orange-text)' }}>{stats.rebellionWatched} / {stats.rebellionTotal}</div>
            <div className="kpi-label">Andor & Star Wars Rebels</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-value" style={{ color: '#34d399' }}>{stats.tvWatched} / {stats.tvTotal}</div>
            <div className="kpi-label">TV Companion Episodes (14 Series)</div>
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
              color: 'var(--text-strong)'
            }}
            onClick={handleExport}
          >
            <Download size={16} /> Export Progress (.json)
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
              color: 'var(--text-strong)'
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} /> Import Backup (.json)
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
            Want to start a fresh rewatch from scratch?
          </span>
          {!confirmReset ? (
            <button
              type="button"
              className="watch-btn"
              style={{ borderColor: 'rgba(239, 68, 68, 0.45)', color: '#fca5a5' }}
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} /> Reset All Progress
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                className="watch-btn"
                style={{ background: 'rgba(239, 68, 68, 0.25)', borderColor: '#ef4444', color: 'var(--text-strong)' }}
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setFeedback({ type: 'success', text: 'All watch progress has been reset.' });
                }}
              >
                Confirm Reset
              </button>
              <button
                type="button"
                className="watch-btn"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
