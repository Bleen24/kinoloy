import React, { useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import photos from '../data/castPhotos.json';

function Portrait({ photo, fallback }) {
  const [failed, setFailed] = useState(false);
  const dialog = useRef(null);
  const label = photo.kind === 'actor' ? 'Actor' : photo.kind === 'still' ? 'Episode still' : 'Character';
  if (failed) return <span className="cast-fallback">{fallback}</span>;

  return (
    <>
      <button type="button" className="cast-photo" aria-label={`Enlarge ${label.toLowerCase()}: ${photo.name}`}
        title={`${label}: ${photo.name}`} onClick={() => dialog.current.showModal()}>
        <img src={photo.src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"
          style={{ objectPosition: photo.position || '50% 25%' }} onError={() => setFailed(true)} />
        {photo.kind === 'actor' && <span>Actor</span>}
      </button>
      <dialog ref={dialog} className="print-preview cast-dialog" aria-label={photo.name}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <img src={photo.src} alt={photo.name} loading="lazy" referrerPolicy="no-referrer" />
        <button type="button" aria-label="Close photo" onClick={() => dialog.current.close()}>×</button>
        <div>
          <strong>{photo.name}</strong>
          <small>{label} · <a href={photo.url} target="_blank" rel="noopener noreferrer">TVmaze ↗</a></small>
        </div>
      </dialog>
    </>
  );
}

export default function CastPhotos({ show, character, initials }) {
  const images = photos[show.id]?.[character.name];
  const unseen = show.id === 'columbo' && character.name === 'Mrs. Columbo';
  return (
    <div className="cast-photos" style={{ '--cast-color': show.accent }}>
      {unseen ? (
        <span className="cast-fallback" title="Mrs. Columbo is never seen on screen">
          <Phone aria-hidden="true" size={28} />Off screen
        </span>
      ) : images?.length ? images.map((photo) => (
        <Portrait key={photo.url} photo={photo} fallback={initials} />
      )) : <span className="cast-fallback">{initials}</span>}
    </div>
  );
}
