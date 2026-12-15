import React, { useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

// A corrected WebP can keep its filename. Leave embedded offline images untouched.
function plateUrl(path) {
  return path?.startsWith('/') && typeof __BUILD_ID__ !== 'undefined'
    ? `${path}?v=${__BUILD_ID__}`
    : path
}

export default function Plate({ media, id, alternative = 'Navomodel' }) {
  const dialog = useRef(null)
  const [model, setModel] = useState(false)
  const { alt, aspectRatio, caption, artStyle, modelAlt, modelCaption } = media
  const src = plateUrl(media.src)
  const modelSrc = plateUrl(media.modelSrc)
  const switcher = modelSrc && <div className="sea-switch" role="group" aria-label="Tipul imaginii">
    <button type="button" aria-pressed={!model} onClick={() => setModel(false)}>Planșă</button>
    <button type="button" aria-pressed={model} onClick={() => setModel(true)}>{alternative}</button>
  </div>
  const images = modelSrc && <span className="sea-pair">
    <img src={src} alt={model ? '' : alt} aria-hidden={model} loading="lazy"/>
    <img src={modelSrc} alt={model ? modelAlt : ''} aria-hidden={!model} loading="lazy"/>
  </span>
  const legend = modelSrc ? <span className="sea-legends">
    <span aria-hidden={model}>{caption}</span>
    <span aria-hidden={!model}>{modelCaption}</span>
  </span> : caption
  return <figure data-style={artStyle}>
    {switcher}
    <button className="sea-zoom" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
      {images || <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: aspectRatio.replace(':', '/') }} />}
      <span className="sea-enlarge"><Maximize2 size={15}/>{model ? 'Mărește ' + alternative.toLowerCase() + 'ul' : 'Mărește planșa'}</span>
    </button>
    <figcaption>{legend}</figcaption>
    <dialog ref={dialog} aria-labelledby={id+'-caption'}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div>
        <button className="sea-close" aria-label="Închide imaginea" onClick={() => dialog.current.close()}><X size={21}/></button>
        {switcher}
        {images || <img src={src} alt={alt} loading="lazy" style={{ aspectRatio: aspectRatio.replace(':', '/') }}/>}
        <p id={id+'-caption'}>{legend}</p>
      </div>
    </dialog>
  </figure>
}
