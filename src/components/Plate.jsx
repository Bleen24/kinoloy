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
  // A video plays in the page with the browser's own controls (full screen included),
  // so it stays out of the image dialog.
  const pictures = options.filter(option => !option.video)
  const switcher = (tabs) => tabs.length > 1 && <div className={media.photoSrc && !views ? 'sea-switch sea-with-photo' : 'sea-switch'} role="group" aria-label={tr("Tipul imaginii")}>
    {tabs.map(({ label, src }, index) =>
      <button key={src} type="button" aria-pressed={selected === index}
        onClick={() => setSelected(index)}>{label}</button>)}
  </div>
  const images = pictures.length > 1 ? <span className="sea-pair">
    {pictures.map(({ src, alt }, index) =>
      <img key={src} src={plateUrl(src)} alt={selected === index ? alt : ''}
        aria-hidden={selected !== index} loading="lazy"/>)}
  </span> : <img src={plateUrl(active.src)} alt={active.alt} loading="lazy"
    style={{ aspectRatio: media.aspectRatio?.replace(':', '/') }}/>
  const legend = multiple ? <span className="sea-legends">
    {options.map(({ src, caption }, index) =>
      <span key={src} aria-hidden={selected !== index}>{caption}</span>)}
  </span> : active.caption
  const info = active.video ? <p className="photo-disclaimer">
    <span>{tr("Randare 3D")}</span> {tr("Film realizat pe calculator, cu sunete generate artificial — nu este o filmare reală.")}
  </p> : active.isReconstruction ? <p className="photo-disclaimer">
    <span>{tr("Reconstituire vizuală")}</span> {tr("Imagine generată în stil documentar — nu este o fotografie originală de arhivă.")}
  </p> : renderInfo?.(active)
  return <figure data-style={media.artStyle}>
    {switcher(options)}
    {active.video ? <video className="sea-video" src={active.video} poster={plateUrl(active.src)}
      aria-label={active.alt} controls playsInline preload="none"/> : <button className="sea-zoom" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
      {images}
      <span className="sea-enlarge"><Maximize2 size={15}/>{active.zoomLabel || (views || language === "en" ? tr("Mărește imaginea") : selected ? tr("Mărește") + " " + alternative.toLowerCase() + 'ul' : tr("Mărește planșa"))}</span>
    </button>}
    <figcaption>{legend}</figcaption>
    {info}
    <dialog ref={dialog} aria-labelledby={id+'-caption'}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div>
        <button className="sea-close" aria-label={tr("Închide imaginea")} onClick={() => dialog.current.close()}><X size={21}/></button>
        {switcher(pictures)}
        {images}
        <p id={id+'-caption'}>{legend}</p>
        {info}
      </div>
    </dialog>
  </figure>
}
