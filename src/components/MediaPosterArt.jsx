import React, { useRef } from 'react';
import { ZoomIn } from 'lucide-react';

export default function MediaPosterArt({ mediaId, title, compact = false }) {
  const preview = useRef(null);
  const src = `/holocron/${mediaId}.webp`;
  const image = <img src={src} alt="" width="600" height="840" loading="lazy" decoding="async" />;

  if (compact) return <div className="holocron-print">{image}</div>;

  return (
    <>
      <button type="button" className="holocron-print holocron-enlarge"
        aria-label={`Enlarge ${title} artwork`} onClick={() => preview.current.showModal()}>
        {image}
        <ZoomIn size={30} aria-hidden="true" />
      </button>
      <dialog ref={preview} className="print-preview" aria-label={title}
        onKeyDown={(event) => {
          if (event.key === 'Escape') event.stopPropagation();
        }}
        onClick={() => preview.current.close()}>
        <img src={src} alt={title} loading="lazy" />
        <button type="button" aria-label="Close artwork">×</button>
      </dialog>
    </>
  );
}
