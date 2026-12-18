import { tr, language } from '../i18n'
import React, { useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

// A corrected WebP can keep its filename. Leave embedded offline images untouched.
function plateUrl(path) {
  return path?.startsWith('/') && typeof __BUILD_ID__ !== 'undefined'
    ? `${path}?v=${__BUILD_ID__}`
    : path
}

export default function Plate({ media, id, alternative = tr("Navomodel"), views, renderInfo }) {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(0)
  const options = views || [
    { label: tr("Planșă"), ...media },
    ...(media.photoSrc ? [{
      label: media.photoLabel || tr("Stil foto"),
      src: media.photoSrc,
      alt: media.photoAlt,
      caption: media.photoCaption,
      zoomLabel: tr("Mărește imaginea"),
      isReconstruction: true
    }] : []),
    ...(media.modelSrc ? [{
      label: alternative, src: media.modelSrc, alt: media.modelAlt, caption: media.modelCaption
    }] : [])
  ]
  const active = options[selected]
  const multiple = options.length > 1
  const switcher = multiple && <div className={media.photoSrc && !views ? 'sea-switch sea-with-photo' : 'sea-switch'} role="group" aria-label={tr("Tipul imaginii")}>
    {options.map(({ label, src }, index) =>
      <button key={src} type="button" aria-pressed={selected === index}
        onClick={() => setSelected(index)}>{label}</button>)}
  </div>
  const images = multiple ? <span className="sea-pair">
    {options.map(({ src, alt }, index) =>
      <img key={src} src={plateUrl(src)} alt={selected === index ? alt : ''}
        aria-hidden={selected !== index} loading="lazy"/>)}
  </span> : <img src={plateUrl(active.src)} alt={active.alt} loading="lazy"
    style={{ aspectRatio: media.aspectRatio?.replace(':', '/') }}/>
  const legend = multiple ? <span className="sea-legends">
    {options.map(({ src, caption }, index) =>
      <span key={src} aria-hidden={selected !== index}>{caption}</span>)}
  </span> : active.caption
  const info = active.isReconstruction ? <p className="photo-disclaimer">
    <span>{tr("Reconstituire vizuală")}</span> {tr("Imagine generată în stil documentar — nu este o fotografie originală de arhivă.")}
  </p> : renderInfo?.(active)
  return <figure data-style={media.artStyle}>
    {switcher}
    <button className="sea-zoom" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
      {images}
      <span className="sea-enlarge"><Maximize2 size={15}/>{active.zoomLabel || (views || language === "en" ? tr("Mărește imaginea") : selected ? tr("Mărește") + " " + alternative.toLowerCase() + 'ul' : tr("Mărește planșa"))}</span>
    </button>
    <figcaption>{legend}</figcaption>
    {info}
    <dialog ref={dialog} aria-labelledby={id+'-caption'}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div>
        <button className="sea-close" aria-label={tr("Închide imaginea")} onClick={() => dialog.current.close()}><X size={21}/></button>
        {switcher}
        {images}
        <p id={id+'-caption'}>{legend}</p>
        {info}
      </div>
    </dialog>
  </figure>
}
