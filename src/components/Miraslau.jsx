import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Gamepad2,
  X
} from 'lucide-react';
import { language } from '../i18n';
import './miraslau.css';

/* global __BUILD_ID__ */
const V = typeof __BUILD_ID__ !== 'undefined' ? `?v=${__BUILD_ID__}` : '';
const ASSET = (path) => `${path}${V}`;
const IMG = (name) => ASSET(`/miraslau/poze/${name}`);

function Figure({ file, caption, onZoom }) {
  const src = IMG(file);
  return (
    <figure
      className="mir-fig"
      onClick={() => onZoom({ src, caption })}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onZoom({ src, caption });
        }
      }}
    >
      <img src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Miraslau({ back }) {
  const isEn = language === 'en';
  const [tab, setTab] = useState('prezentare');
  const [zoomed, setZoomed] = useState(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  const homeHref = isEn ? '/en' : '/';

  return (
    <main className="mir-page" lang={language}>
      <div className="mir-wrap">
        <div className="mir-topbar">
          <a
            href={homeHref}
            className="mir-back"
            onClick={(e) => {
              if (back && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                back();
              }
            }}
          >
            <ArrowLeft size={16} /> Kino Loy
          </a>

          <div className="mir-lang-switch" aria-label="Language">
            <a href="/miraslau" className={!isEn ? 'active' : ''}>RO</a>
            <a href="/en/miraslau" className={isEn ? 'active' : ''}>EN</a>
          </div>
        </div>

        {/* HERO */}
        <header className="mir-hero">
          <div
            className="mir-hero-media"
            onClick={() =>
              setZoomed({
                src: IMG('coperta.jpg'),
                caption: isEn
                  ? 'Mirăslău — Danube pushboat simulator between Giurgiu and Ruse'
                  : 'Mirăslău — simulator fluvial pe Dunăre între Giurgiu și Ruse'
              })
            }
          >
            <img
              src={IMG('coperta.jpg')}
              alt={isEn ? 'Pushboat Mirăslău on the Danube' : 'Împingătorul Mirăslău pe Dunăre'}
              fetchpriority="high"
            />
            <div className="mir-hero-overlay">
              <div className="mir-eyebrow">
                <Compass size={14} />{' '}
                {isEn
                  ? '3D RIVER SIMULATOR · GIURGIU–RUSE DANUBE · UNREAL ENGINE'
                  : 'SIMULATOR FLUVIAL 3D · DUNĂREA GIURGIU–RUSE · UNREAL ENGINE'}
              </div>
              <h1 style={{fontSize:'clamp(18px, 4vw, 46px)',lineHeight:1.04}}>ESKIRA<br />NAVAL SIMULATION</h1>
              <p className="mir-hero-sub">
                {isEn
                  ? 'One 2 × 1,200 HP pushboat, eight barges, and the Danube between Giurgiu and Ruse.'
                  : 'Un împingător, opt barje și Dunărea dintre Giurgiu și Ruse.'}
              </p>
            </div>
          </div>

          <div className="mir-hero-body">
            <div className="mir-kpis">
              <div className="mir-kpi">
                <small>{isEn ? 'Propulsion' : 'Propulsie'}</small>
                <strong>2 × 1.200 CP (Sulzer-Reșița)</strong>
              </div>
              <div className="mir-kpi">
                <small>{isEn ? 'Convoy' : 'Convoi'}</small>
                <strong>{isEn ? '0–8 barges · up to 15,090 t' : '0–8 barje · până la 15.090 t'}</strong>
              </div>
              <div className="mir-kpi">
                <small>{isEn ? 'River sector' : 'Sector Dunăre'}</small>
                <strong>{isEn ? 'Giurgiu – Ruse · Friendship Bridge' : 'Giurgiu – Ruse · Podul Prieteniei'}</strong>
              </div>
              <div className="mir-kpi">
                <small>{isEn ? 'Game modes' : 'Moduri de joc'}</small>
                <strong>{isEn ? '5 missions + Free sail (day/night)' : '5 misiuni + Liber (zi/noapte)'}</strong>
              </div>
            </div>

            <div className="mir-actions-grid">
              <div className="mir-action-card">
                <div>
                  <div className="mir-action-head">
                    <Compass size={17} /> {isEn ? 'Update 1.3.1 for Windows' : 'Actualizare 1.3.1 pentru Windows'}
                  </div>
                  <p>{isEn
                    ? 'Already have 1.3? Download just the patch. New players should install the full 1.3 game first.'
                    : 'Ai deja versiunea 1.3? Descarcă doar patchul. Dacă ești la prima instalare, instalează mai întâi jocul complet 1.3.'}</p>
                  <p>{isEn
                    ? 'Read your heading on the illuminated gyrocompass, switch on the searchlights by day and hear passing vessels report their heading. Open Captain → Profile → Logbook to see your statistics. Heavy collisions end the voyage, even in free sailing.'
                    : 'Citește cursul pe girocompasul iluminat, aprinde reflectoarele și ziua și ascultă cursul anunțat prin radio de navele întâlnite. Găsești statisticile în Comandant → Profil → Fișă de bord. Coliziunile grave încheie cursa și în navigația liberă.'}</p>
                  <p>{isEn
                    ? 'Close the game, run the patch and select the folder containing Miraslau.exe. Allow 4 GB of free space for the backup. Your saves are preserved.'
                    : 'Închide jocul, rulează patchul și alege folderul care conține Miraslau.exe. Lasă 4 GB liberi pentru copia de siguranță. Salvările se păstrează.'}</p>
                </div>
                <div className="mir-btn-row">
                  <a className="mir-btn primary" href="/miraslau/1.3.1/ESKIRA-1.3-to-1.3.1.exe" download>
                    <Download size={14} /> {isEn ? 'Download patch 1.3.1 (21.8 MB)' : 'Descarcă patchul 1.3.1 (21,8 MB)'}
                  </a>
                  <a className="mir-btn" href="/miraslau/1.3.1/ESKIRA-1.3.1.txt">{isEn ? 'Release notes' : 'Noutăți și instrucțiuni'}</a>
                  <a className="mir-btn" href="/miraslau/1.3.1/ESKIRA-1.3-to-1.3.1.sha256" download>SHA-256</a>
                </div>
              </div>

              <div className="mir-action-card">
                <div>
                  <div className="mir-action-head">
                    <Gamepad2 size={17} />{' '}
                    {isEn ? 'The game for Windows' : 'Jocul pentru Windows'}
                  </div>
                  <p>
                    {isEn
                      ? '64-bit Windows 10 or 11, DirectX 12 graphics card. The installer has no paid digital signature, so Windows may show a warning: choose “More info”, then “Run anyway”.'
                      : 'Windows 10 sau 11 pe 64 de biți, placă video cu DirectX 12. Instalatorul nu are semnătură digitală plătită, așa că Windows poate afișa un avertisment: alege „Mai multe informații”, apoi „Executare oricum”.'}
                  </p>
                  <p>
                    {isEn ? (
                      <><strong>Music from Spotify:</strong> install the Spotify app for Windows, sign in to your own account, then press <kbd>G</kbd> in the game. For another playlist, put its link in a file named playlist.txt next to Miraslau.exe. The game also runs without Spotify; the wheelhouse radio just stays silent.</>
                    ) : (
                      <><strong>Muzica din Spotify:</strong> instalează aplicația Spotify pentru Windows, conectează-te la contul tău, apoi apasă <kbd>G</kbd> în joc. Pentru altă listă, pune linkul ei într-un fișier playlist.txt, lângă Miraslau.exe. Jocul merge și fără Spotify, doar că radioul din timonerie nu cântă.</>
                    )}
                  </p>
                  <p>
                    {isEn ? (
                      <><strong>Version 1.3</strong><br />Recover two drifting barges or carry oversized cargo towards Cernavodă. Try fog and storms, watch for Fidelio and personalise your cabin.</>
                    ) : (
                      <><strong>Versiunea 1.3</strong><br />Recuperează două barje în derivă sau transportă echipamente agabaritice spre Cernavodă. Încearcă navigarea pe ceață și furtună, urmărește pasagerul Fidelio și personalizează cabina.</>
                    )}
                  </p>
                </div>
                <div className="mir-btn-row">
                  <a className="mir-btn primary" href="https://descarca.kinoloy.ro/Miraslau-setup.exe">
                    <Download size={14} /> {isEn ? 'Full game 1.3 (3.47 GB)' : 'Joc complet 1.3 (3,47 GB)'}
                  </a>
                </div>
              </div>

              <div className="mir-action-card">
                <div>
                  <div className="mir-action-head">
                    <FileText size={17} />{' '}
                    {isEn ? 'Presentation · version 1.3' : 'Prezentarea · versiunea 1.3'}
                  </div>
                  <p>
                    {isEn
                      ? 'Every ship by name, every camera, the five missions, weather and the captain’s cabin, in pictures (Romanian edition).'
                      : 'Toate navele cu numele lor, fiecare cameră, cele cinci misiuni, vremea și cabina comandantului, în imagini.'}
                  </p>
                </div>
                <div className="mir-overview-photos">
                  {[
                    ['0ca7b961aedd0d', isEn ? 'Mirăslău seen from astern' : 'Mirăslău văzut din pupa'],
                    ['7f77341f925887', isEn ? 'Wheelhouse instruments' : 'Instrumentele din timonerie'],
                    ['103988b143a029', isEn ? 'View from the upper deck' : 'Vedere de pe puntea superioară']
                  ].map(([file, caption]) => {
                    const src = ASSET(`/miraslau/1.2/poze/${file}.jpg`);
                    return (
                      <button key={file} type="button" onClick={() => setZoomed({ src, caption })} title={caption}>
                        <img src={src} alt={caption} />
                      </button>
                    );
                  })}
                </div>
                <div className="mir-btn-row">
                  <a
                    className="mir-btn primary"
                    href={ASSET('/miraslau/1.3/ESKIRA-prezentare-RO.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download size={14} /> {isEn ? 'Open PDF (10.8 MB)' : 'Descarcă PDF (10,8 MB)'}
                  </a>
                </div>
              </div>

              <div className="mir-action-card">
                <div>
                  <div className="mir-action-head">
                    <BookOpen size={17} />{' '}
                    {isEn ? 'Game Manual' : 'Manualul jocului'}
                  </div>
                  <p>
                    {isEn
                      ? 'Start a voyage, save your progress and learn the controls, chart, cameras, barge handling and missions.'
                      : 'Pornire rapidă, explicația ecranului, toate tastele, manevre de acostare, barje, camere, misiuni și depanare.'}
                  </p>
                </div>
                <div className="mir-btn-row">
                  <a
                    className="mir-btn primary"
                    href={ASSET(isEn ? '/miraslau/1.3/ESKIRA-manual-EN.pdf' : '/miraslau/1.3/ESKIRA-manual-RO.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download size={14} /> {isEn ? 'Open PDF' : 'Descarcă PDF'}
                  </a>
                  <a
                    className="mir-btn"
                    href={ASSET(isEn ? '/miraslau/1.3/ESKIRA-manual-EN.html' : '/miraslau/1.3/ESKIRA-manual-RO.html')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} /> HTML
                  </a>

                </div>
              </div>

              <div className="mir-action-card">
                <div>
                  <div className="mir-action-head">
                    <Gamepad2 size={17} />{' '}
                    {isEn ? 'Browser Edition (WebGL 3D)' : 'Varianta pentru browser (WebGL 3D)'}
                  </div>
                  <p>
                    {isEn
                      ? 'Play directly in your browser with nothing to install: full Danube physics between Giurgiu and Ruse, radar, echo sounder, day/night mode, 5 missions + free sail, and Spotify connection for the wheelhouse Gloria 3 radio (G / J / K).'
                      : 'Joacă direct în browser, fără instalare: fizica completă pe Dunăre între Giurgiu și Ruse, radar, sonar, zi/noapte, 5 misiuni + navigare liberă și conectare la contul tău Spotify pentru radioul Gloria 3 (G / J / K).'}
                  </p>
                </div>
                <div className="mir-btn-row">
                  <a className="mir-btn primary" href="/miraslau/joc/">
                    <Gamepad2 size={14} /> {isEn ? 'Play in browser' : 'Joacă în browser'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* TABS */}
        <nav className="mir-tabs" aria-label={isEn ? 'Document sections' : 'Secțiuni documentație'}>
          <button
            type="button"
            className={`mir-tab ${tab === 'prezentare' ? 'active' : ''}`}
            aria-pressed={tab === 'prezentare'}
            onClick={() => setTab('prezentare')}
          >
            <FileText size={16} />
            {isEn ? 'Game Overview' : 'Galerie · versiunea 1.2'}
          </button>
          <button
            type="button"
            className={`mir-tab ${tab === 'manual' ? 'active' : ''}`}
            aria-pressed={tab === 'manual'}
            onClick={() => setTab('manual')}
          >
            <BookOpen size={16} />
            {isEn ? 'Game Manual & Controls' : 'Manualul jocului & Comenzi'}
          </button>
        </nav>

        {/* TAB 1: PREZENTARE */}
        {tab === 'prezentare' && (
          <article className="mir-article">
            <section className="mir-section">
              <h2>{isEn ? 'At a glance' : 'Pe scurt'}</h2>
              <p>
                {isEn ? (
                  <>
                    <strong>Mirăslău</strong> is a realistic 3D river simulator where you pilot the Romanian pushboat <em>Mirăslău</em> and its barges along the Danube between Giurgiu and Ruse. Pass beneath the Friendship Bridge, load cargo under the port cranes, enter Veriga Basin, and dock using only the twin engine telegraphs and rudders.
                  </>
                ) : (
                  <>
                    <strong>Mirăslău</strong> este un joc 3D realist în care conduci împingătorul fluvial Mirăslău, cu barjele lui, pe Dunăre, între Giurgiu și Ruse. Treci convoiul pe sub Podul Prieteniei, încarci la macarale, intri în Bazinul Veriga și acostezi doar din manetele motoarelor și din cârmă.
                  </>
                )}
              </p>
              <p>
                {isEn
                  ? 'The game is built in Unreal Engine for Windows. At 1920 × 1080, on the PC it was built on (RTX 4060 Ti graphics card), it runs at 82–85 frames per second, day and night. On a 4K television at 3840 × 2160, it runs at 49 frames per second.'
                  : 'Jocul este făcut în Unreal Engine, pentru Windows. La 1920 × 1080, pe calculatorul pe care a fost făcut (placă video RTX 4060 Ti), merge cu 82-85 de cadre pe secundă, ziua și noaptea. Pe un televizor 4K, la 3840 × 2160, are 49 de cadre pe secundă.'}
              </p>
              <Figure
                file="subpod.jpg"
                caption={isEn ? 'Loaded barge convoy passing along the Danube' : 'Convoiul de barje pline, pe Dunăre'}
                onZoom={setZoomed}
              />
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'The pushboat Mirăslău' : 'Împingătorul Mirăslău'}</h2>
              <p>
                {isEn
                  ? 'The vessel is modeled from archival photographs, a 1998 film, and a scale model: beige superstructure, patterned green steel decks, realistic rust, and framed canvas nameplates.'
                  : 'Nava este modelată după fotografii, un film din 1998 și o machetă: suprastructură bej, punți din tablă verde cu model, rugină, plăcuțe cu numele din pânză în ramă.'}
              </p>
              <ul>
                <li>
                  <strong>{isEn ? 'On deck:' : 'Pe punți:'}</strong>{' '}
                  {isEn
                    ? 'lifeboats, anchors, winches, searchlights, twin-pipe funnels whose exhaust smoke grows with throttle, and an animated flag.'
                    : 'bărci de salvare, ancore, vinciuri, proiectoare, coșuri cu câte două țevi și fum care crește cu motoarele, steag care flutură.'}
                </li>
                <li>
                  <strong>{isEn ? 'Wheelhouse:' : 'Timoneria:'}</strong>{' '}
                  {isEn
                    ? 'aged galvanized steel console, side-moving steering lever, twin engine levers, radar, echo sounder, helm chair, and helmsman.'
                    : 'bord din tablă zincată veche, cârma-manetă care se mișcă lateral, două manete de motor, radar, sonar, scaun și timonier.'}
                </li>
                <li>
                  <strong>{isEn ? 'Personal touches:' : 'Obiecte personale:'}</strong>{' '}
                  {isEn
                    ? 'Gloria 3 radio, the Claude mug, two cat photos, and a plate of salată de boeuf.'
                    : 'radioul Gloria 3, cana Claude, două poze cu pisici și o farfurie de salată de boeuf.'}
                </li>
              </ul>
              <div className="mir-grid-2">
                <Figure
                  file="nava.jpg"
                  caption={isEn ? 'Mirăslău seen from astern' : 'Mirăslău, văzut din pupa'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="timonerie.jpg"
                  caption={isEn ? 'View from inside the wheelhouse' : 'Vederea din timonerie'}
                  onZoom={setZoomed}
                />
              </div>

              <h3>{isEn ? 'The Captain’s Cabin' : 'Cabina comandantului'}</h3>
              <p>
                {isEn
                  ? 'A corner cabin with two windows, berth, kitchenette, desk with PC, river charts, and television. On the berth sits a cassette player with tapes, beside it a Palladium hi-fi system with turntable, and three cats resting in their cat tree.'
                  : 'O cameră de colț cu două ferestre, pat, chicinetă, birou cu PC, hărți de navigație și televizor. Pe pat e un casetofon cu casete, lângă el o combină Palladium cu pickup, iar în ansamblul lor stau trei pisici.'}
              </p>
              <div className="mir-grid-2">
                <Figure
                  file="pisici.jpg"
                  caption={isEn ? 'The three cats in their tree' : 'Pisicile, în ansamblul lor'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="cabina.jpg"
                  caption={isEn ? 'Corner windows of the captain’s cabin' : 'Colțul cu ferestre'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="cabina2.jpg"
                  caption={isEn ? 'Berth with cassette player and tapes' : 'Patul, cu casetofonul și casetele'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="combina.jpg"
                  caption={isEn ? 'Palladium hi-fi unit with turntable' : 'Combina Palladium, cu pickup'}
                  onZoom={setZoomed}
                />
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Handling, Convoy & River Physics' : 'Cum se conduce, Convoiul și Dunărea'}</h2>
              <p>
                {isEn
                  ? 'The vessel responds strictly to player inputs. The convoy carries immense momentum and the river pushes against it, so every maneuver must be started well in advance.'
                  : 'Nava se mișcă numai din comenzile jucătorului. Convoiul are greutate, iar apa îl împinge, așa că orice manevră trebuie începută din timp.'}
              </p>
              <ul>
                <li>
                  {isEn
                    ? 'Twin 1,200 HP engines, each with its own propeller and telegraph: slow, half, and full ahead/astern, plus stop.'
                    : 'Două motoare de 1200 CP, fiecare cu elicea și maneta lui: încet, jumătate și toată puterea, înainte și înapoi, plus stop.'}
                </li>
                <li>
                  {isEn
                    ? 'Astern thrust delivers roughly 70% of ahead power, so stopping a heavy convoy must be started early.'
                    : 'La mers înapoi, elicele trag cam 70% din forța de înainte, deci oprirea unui convoi greu trebuie începută din timp.'}
                </li>
                <li>
                  {isEn
                    ? 'With one engine ahead and the other astern, the vessel pivots almost in place.'
                    : 'Cu un motor înainte și unul înapoi, nava se rotește aproape pe loc.'}
                </li>
                <li>
                  {isEn
                    ? 'Rudders deflect up to 35 degrees and bite much harder when propeller wash flows across them.'
                    : 'Cârmele merg până la 35 de grade și trag mai bine când elicele trimit apă peste ele.'}
                </li>
                <li>
                  {isEn
                    ? 'Mirăslău’s anchors have chain animation and sound, holding the ship once they reach the riverbed.'
                    : 'Ancorele lui Mirăslău au lanț și sunet și țin nava după ce ajung la fund.'}
                </li>
              </ul>

              <p>{isEn ? 'Speed through water (km/h) by telegraph notch:' : 'Viteza prin apă, în km/h, pe treptele manetei:'}</p>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Convoy' : 'Convoi'}</th>
                      <th>{isEn ? 'Slow' : 'Încet'}</th>
                      <th>{isEn ? 'Half' : 'Jumătate'}</th>
                      <th>{isEn ? 'Full power' : 'Toată puterea'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>{isEn ? 'Light ship (0 barges)' : 'Fără barje'}</strong></td><td>8</td><td>14</td><td>20</td></tr>
                    <tr><td><strong>{isEn ? '4 empty barges' : '4 barje goale'}</strong></td><td>6,7</td><td>11,7</td><td>16,7</td></tr>
                    <tr><td><strong>{isEn ? '4 loaded barges' : '4 barje pline'}</strong></td><td>4,9</td><td>8,6</td><td>12,3</td></tr>
                    <tr><td><strong>{isEn ? '8 loaded barges' : '8 barje pline'}</strong></td><td>4,1</td><td>7,2</td><td>10,3</td></tr>
                  </tbody>
                </table>
              </div>

              <h3>{isEn ? 'The Convoy' : 'Convoiul'}</h3>
              <p>
                {isEn
                  ? 'Assemble 0, 2, 4, 6, or 8 barges — empty, half-loaded, or fully loaded. Each barge is coupled, uncoupled, and anchored individually by clicking the convoy diagram.'
                  : 'Poți lua 0, 2, 4, 6 sau 8 barje, goale, pe jumătate sau pline. Fiecare se leagă, se dezleagă și se ancorează separat, cu clic pe desenul convoiului.'}
              </p>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Displacement component' : 'Ce cântărește'}</th>
                      <th>{isEn ? 'Metric tons' : 'Tone'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Mirăslău</strong></td><td>490</td></tr>
                    <tr><td><strong>{isEn ? 'One empty barge' : 'O barjă goală'}</strong></td><td>300</td></tr>
                    <tr><td><strong>{isEn ? 'One loaded barge' : 'O barjă plină'}</strong></td><td>1.825</td></tr>
                    <tr><td><strong>{isEn ? 'Convoy with four loaded barges' : 'Convoiul cu patru barje pline'}</strong></td><td>7.790</td></tr>
                  </tbody>
                </table>
              </div>

              <h3>{isEn ? 'The Danube' : 'Dunărea'}</h3>
              <ul>
                <li>
                  <strong>{isEn ? 'Current:' : 'Curentul:'}</strong>{' '}
                  {isEn
                    ? '3.8 km/h in midstream, tapering near the banks. Differential current between bow and stern naturally swings the convoy.'
                    : 'are 3,8 km/h pe mijloc și scade spre maluri. Dacă prova și pupa prind curent diferit, convoiul se rotește.'}
                </li>
                <li>
                  <strong>{isEn ? 'Riverbed:' : 'Fundul:'}</strong>{' '}
                  {isEn
                    ? 'loaded barges draw deeper water; touching bottom progressively slows and grounds the convoy.'
                    : 'contează: barjele pline stau mai adânc, iar atingerea lui înțepenește convoiul treptat.'}
                </li>
                <li>
                  <strong>{isEn ? 'Collisions:' : 'Lovirile:'}</strong>{' '}
                  {isEn
                    ? 'calculated from mass and speed. Vessels physically push against each other; striking a bridge pier ends the run.'
                    : 'țin cont de masă și viteză. Navele se împing și nu trec una prin alta. Piciorul podului oprește cursa.'}
                </li>
                <li>
                  <strong>{isEn ? 'Buoys:' : 'Geamandurile:'}</strong>{' '}
                  {isEn
                    ? 'yield on contact before their anchor chain pulls them back into station.'
                    : 'se dau la o parte, apoi lanțul le aduce înapoi.'}
                </li>
              </ul>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Missions & Free Navigation' : 'Misiuni și navigare liberă'}</h2>
              <ul>
                <li>
                  <strong>{isEn ? 'Under the Bridge (Sub pod):' : 'Sub pod:'}</strong>{' '}
                  {isEn
                    ? 'bring the convoy under Friendship Bridge — at most four barges at a time — then reassemble.'
                    : 'treci convoiul pe sub Podul Prieteniei, cel mult patru barje o dată, apoi îl refaci.'}
                </li>
                <li>
                  <strong>Giurgiu – Ruse:</strong>{' '}
                  {isEn
                    ? 'deliver barges to Ruse East, wait for the cranes to load them, then haul the cargo back to Giurgiu.'
                    : 'duci barjele la Ruse Est, macaralele le încarcă, apoi te întorci cu marfa la Giurgiu.'}
                </li>
                <li>
                  <strong>Veriga:</strong>{' '}
                  {isEn
                    ? 'enter Veriga Basin without barges, couple the empty barge, ease it out along the channel, and moor at Giurgiu quay.'
                    : 'intri fără barje în Bazinul Veriga, legi barja goală, o scoți și o duci la cheul Giurgiu.'}
                </li>
                <li><strong>Cernavodă</strong> · {isEn ? 'Refuel at Ramadan Berth, pass under the bridge and take the loaded platform to the downstream edge of the chart.' : 'Alimentează la Dana Ramadan, treci pe sub pod și du platforma încărcată la capătul din aval al hărții.'}</li>
                <li><strong>{isEn ? 'Adrift' : 'Derivă'}</strong> · {isEn ? 'Leave Ramadan alone, recover two separate loaded barges before the bridge and bring both back.' : 'Pleacă de la Ramadan fără convoi. Recuperează două barje pline, separate, înainte să ajungă la pod și adu-le înapoi la dană.'}</li>
                <li>
                  <strong>{isEn ? 'Free sail (Liber):' : 'Liber:'}</strong>{' '}
                  {isEn
                    ? 'navigate freely from any of the four starting locations.'
                    : 'navighezi fără țintă, din unul dintre cele patru locuri de plecare.'}
                </li>
              </ul>
              <div className="mir-grid-2">
                <Figure
                  file="incarca.jpg"
                  caption={isEn ? 'Port cranes loading barges at Ruse East' : 'Macaralele încarcă barjele la Ruse Est'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="veriga.jpg"
                  caption={isEn ? 'Empty barge leaving Veriga Basin' : 'Barja goală iese din Bazinul Veriga'}
                  onZoom={setZoomed}
                />
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'The World: Friendship Bridge, Giurgiu & Ruse' : 'Lumea jocului'}</h2>

              <h3>{isEn ? 'Friendship Bridge (Podul Prieteniei)' : 'Podul Prieteniei'}</h3>
              <p>
                {isEn
                  ? 'Full steel truss structure, concrete piers, and live traffic: four truck models, passenger cars, and a freight train hauled by a Sulzer 060-DA locomotive. On the piers appear AUPA ATLETI and KINOLOY.RO graffiti.'
                  : 'Podul are structura metalică, pilonii și traficul lui: patru modele de TIR, autoturisme și un tren tras de o locomotivă Sulzer 060-DA. Pe piloni sunt graffiti cu AUPA ATLETI și KINOLOY.RO.'}
              </p>
              <div className="mir-grid-2">
                <Figure
                  file="pod.jpg"
                  caption={isEn ? 'Friendship Bridge with truck traffic' : 'Podul Prieteniei, cu un TIR pe el'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="drona.jpg"
                  caption={isEn ? 'Convoy seen from the drone camera' : 'Convoiul văzut de sus'}
                  onZoom={setZoomed}
                />
              </div>

              <h3>Giurgiu</h3>
              <ul>
                <li>
                  <strong>{isEn ? 'The Port:' : 'Portul:'}</strong>{' '}
                  {isEn
                    ? 'quay wall, gravel plant, silos, working grab cranes, pontoons, and the blue Harbour Master’s office.'
                    : 'cheul, balastiera, silozurile, macarale care lucrează cu graifărul, pontoanele și clădirea albastră a Căpităniei.'}
                </li>
                <li>
                  <strong>{isEn ? 'On the waterfront:' : 'Pe mal:'}</strong>{' '}
                  {isEn
                    ? 'Perla restaurant, the Ulysses statue, D’Alexia, Faro beach, and La Ponton with five guests seated at tables; passenger ship River Duchess moored at the quay.'
                    : 'restaurantul Perla, statuia Ulise, D’Alexia, Ștrandul Faro și La Ponton, unde cinci oameni stau la mese. La cheu stă nava de pasageri River Duchess.'}
                </li>
                <li>
                  <strong>{isEn ? 'Veriga Basin:' : 'Bazinul Veriga:'}</strong>{' '}
                  {isEn
                    ? 'shipyard with 7 cranes and halls, Zonal Harbour Master, and port lighthouse.'
                    : 'șantierul naval cu 7 macarale și hale, Căpitănia Zonală și Farul portului.'}
                </li>
                <li>
                  <strong>{isEn ? 'Canalul Plantelor:' : 'Canalul Plantelor:'}</strong>{' '}
                  {isEn
                    ? 'Bizetz Bridge, Hope Bridge, the 1876 stone quay, and ADM grain silos.'
                    : 'Podul Bizetz, Podul Speranței, Cheiul de piatră din 1876 și silozurile ADM.'}
                </li>
              </ul>
              <div className="mir-grid-2">
                <Figure
                  file="ponton2.jpg"
                  caption="La Ponton"
                  onZoom={setZoomed}
                />
                <Figure
                  file="perla.jpg"
                  caption={isEn ? 'Perla restaurant on the Giurgiu bank' : 'Restaurantul Perla'}
                  onZoom={setZoomed}
                />
              </div>

              <h3>Ruse</h3>
              <ul>
                <li>
                  <strong>{isEn ? 'Ruse East:' : 'Ruse Est:'}</strong>{' '}
                  {isEn
                    ? 'iron ore stockpiles, rail wagons, warehouses, cranes, and floodlight towers.'
                    : 'mormane de minereu, vagoane, depozite, macarale și turnuri de lumină.'}
                </li>
                <li>
                  <strong>{isEn ? 'Ruse West:' : 'Ruse Vest:'}</strong>{' '}
                  {isEn
                    ? 'the old port with sheds, workshops, sidings, and wagons.'
                    : 'portul vechi, cu magazii, ateliere, linii și vagoane.'}
                </li>
                <li>
                  <strong>{isEn ? 'The City:' : 'Orașul:'}</strong>{' '}
                  {isEn
                    ? 'river passenger terminal, Hotel Riga, the hospital, waterfront park, and streets lined with parked cars.'
                    : 'gara fluvială, Hotel Riga, spitalul, parcul de pe mal și străzi cu mașini parcate.'}
                </li>
              </ul>
              <div className="mir-grid-2">
                <Figure
                  file="ruse.jpg"
                  caption={isEn ? 'Ruse West seen from the Danube' : 'Ruse Vest, văzut de pe Dunăre'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="noapte.jpg"
                  caption={isEn ? 'Mirăslău navigating by night' : 'Mirăslău noaptea'}
                  onZoom={setZoomed}
                />
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Vessels on the River' : 'Navele'}</h2>
              <p>
                {isEn
                  ? 'Up to four vessels cruise the Danube simultaneously in rotation. As they approach, they hail Mirăslău by name in English over VHF radio.'
                  : 'Pe fluviu circulă cel mult patru nave odată, cu schimbul. Când se apropie, îl cheamă pe Mirăslău prin radio, în engleză, pe nume.'}
              </p>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Category' : 'Fel'}</th>
                      <th>{isEn ? 'Vessels' : 'Nave'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>{isEn ? 'Passenger' : 'Pasageri'}</strong></td><td>Amadeus Nova</td></tr>
                    <tr><td><strong>{isEn ? 'Pushboats' : 'Împingătoare'}</strong></td><td>Oltenița, Tulcea, Galați, Mercur 204, Mercur 208, Mercur 308, Rovinari 19, Vasil Aprilov, Vasil Petleshkov, Wien, Koros, Toro IV</td></tr>
                    <tr><td><strong>{isEn ? 'Cargo & tanker' : 'Marfă și tanc'}</strong></td><td>Călărași, Rubiships VI, Sulina</td></tr>
                    <tr><td><strong>{isEn ? 'Small craft' : 'Mici'}</strong></td><td>{isEn ? 'tug Zimnicea, Kalocsa, launch Lișița, boat GR 07' : 'remorcherul Zimnicea, Kalocsa, șalupa Lișița, barca GR 07'}</td></tr>
                    <tr><td><strong>{isEn ? 'Moored along banks' : 'La mal'}</strong></td><td>{isEn ? 'River Duchess, Carpați, Sofia, Concordia, Giurgiu 18, Giurgiu 7, Steinar Olaisen, BN1048, Eco 1 & 2, old paddle steamer' : 'River Duchess, Carpați, Sofia, Concordia, Giurgiu 18, Giurgiu 7, Steinar Olaisen, BN1048, Eco 1 și 2, vaporul vechi cu zbaturi'}</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="mir-grid-2">
                <Figure
                  file="amadeus.jpg"
                  caption={isEn ? 'Amadeus Nova passing the convoy' : 'Amadeus Nova trece pe lângă convoi'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="carpati.jpg"
                  caption={isEn ? 'Motor vessel Carpați at the Giurgiu pontoon' : 'Motonava Carpați, la pontonul din Giurgiu'}
                  onZoom={setZoomed}
                />
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Instruments, Sound & Reality vs. Fiction' : 'Instrumente, sunet și ce este real'}</h2>
              <ul>
                <li><strong>{isEn ? 'Radar:' : 'Radarul:'}</strong> {isEn ? 'shows riverbanks, Friendship Bridge, and surrounding traffic with adjustable range.' : 'arată malurile, podul și navele din jur, cu rază reglabilă.'}</li>
                <li><strong>{isEn ? 'Echo sounder:' : 'Sonarul:'}</strong> {isEn ? 'measures bow depth and plots the riverbed with ping and echo.' : 'măsoară adâncimea la prova și desenează fundul, cu ping și ecou.'}</li>
                <li><strong>{isEn ? 'Chart:' : 'Harta:'}</strong> {isEn ? 'translucent vintage paper river chart with river kilometres, depths, and fairway.' : 'o hartă de hârtie veche, transparentă, cu kilometri, adâncimi și șenal.'}</li>
                <li><strong>{isEn ? 'Audio:' : 'Motoarele și ambianța:'}</strong> {isEn ? 'engine sound follows telegraph load, joined by horn, river wash, bridge train, cranes, and shipyard sounds.' : 'motoarele se aud după manete. Se aud și sirena, apa, trenul de pe pod, macaralele și șantierul.'}</li>
                <li><strong>{isEn ? 'VHF & Music:' : 'Radio și muzică:'}</strong> {isEn ? 'ship radio broadcasts in Romanian and Danube languages for atmosphere; your own Spotify playlist plays on the Gloria 3 radio or in the captain’s cabin, while Perla and La Ponton play original songs made for the game.' : 'radioul navei transmite în română și în mai multe limbi de pe Dunăre; lista ta din Spotify cântă la Gloria 3 sau în cabina comandantului, iar la Perla și La Ponton cântă melodii făcute pentru joc.'}</li>
              </ul>

              <h3>{isEn ? 'What is real and what is invented' : 'Ce este real și ce este inventat'}</h3>
              <ul>
                <li>
                  <strong>{isEn ? 'Based on reality:' : 'După realitate:'}</strong>{' '}
                  {isEn
                    ? 'riverbanks and streets come from OpenStreetMap (© OpenStreetMap contributors), and fairway depths near the bridge from the Bulgarian Danube Agency (EAEMDR). Landmarks and many vessels are modeled from photographs.'
                    : 'malurile și străzile vin din OpenStreetMap (© contribuitorii OpenStreetMap), iar șenalul și adâncimile de lângă pod din datele agenției bulgare a Dunării. Clădirile cunoscute și multe nave sunt făcute după fotografii.'}
                </li>
                <li>
                  <strong>{isEn ? 'Invented:' : 'Inventat:'}</strong>{' '}
                  {isEn
                    ? 'ordinary residential facades, the river-facing sides of D’Alexia and La Ponton, the deepened fairway inside Veriga Basin, and a few vessel names such as Lișița and Zimnicea.'
                    : 'fațadele caselor obișnuite, partea dinspre Dunăre a restaurantelor D’Alexia și La Ponton, șenalul adâncit din Bazinul Veriga și unele nume de nave, de exemplu Lișița și Zimnicea.'}
                </li>
              </ul>
            </section>
          </article>
        )}

        {/* TAB 2: MANUAL */}
        {tab === 'manual' && (
          <article className="mir-article">
            <section className="mir-section">
              <h2>{isEn ? 'Quick Start' : 'Pornire rapidă'}</h2>
              <p>
                {isEn ? (
                  <>
                    The Windows edition runs via <strong>Miraslau.exe</strong> inside the game folder — this launcher also links Spotify playback to the wheelhouse radio.
                  </>
                ) : (
                  <>
                    Jocul rulează pe Windows și se pornește cu <strong>Miraslau.exe</strong>, din dosarul jocului. Numai așa merge și muzica din Spotify.
                  </>
                )}
              </p>
              <ol>
                <li>{isEn ? 'Pick a starting location: Giurgiu Quay, Ruse East, Ruse West, or On the Danube.' : 'Alege locul de plecare: Cheul Giurgiu, Ruse Est, Ruse Vest sau pe Dunăre.'}</li>
                <li>{isEn ? 'Choose how many barges to push (0, 2, 4, 6, or 8) and their cargo load.' : 'Alege câte barje iei (0, 2, 4, 6 sau 8) și cât sunt de pline.'}</li>
                <li>{isEn ? 'Pick Day or Night, then Free sail or one of the five missions.' : 'Alege ziua sau noaptea, apoi Liber sau una dintre cele cinci misiuni.'}</li>
                <li>{isEn ? <>Click <strong>START</strong> or press <kbd>Enter</kbd>.</> : <>Apasă <strong>PORNEȘTE</strong> sau <kbd>Enter</kbd>.</>}</li>
                <li>{isEn ? <>If departing a quay, press <kbd>L</kbd> to cast off mooring lines.</> : <>Dacă pleci de la cheu, apasă <kbd>L</kbd> ca să dezlegi parâmele.</>}</li>
                <li>{isEn ? <>Press <kbd>W</kbd> once for “Slow Ahead” and steady the bow with <kbd>A</kbd> and <kbd>D</kbd>.</> : <>Apasă <kbd>W</kbd> o dată pentru „încet înainte” și ține prova cu <kbd>A</kbd> și <kbd>D</kbd>.</>}</li>
              </ol>
              <div className="mir-note">
                <strong>{isEn ? 'First voyage:' : 'Prima cursă:'}</strong>{' '}
                {isEn
                  ? 'choose “On the Danube” with two empty barges. The convoy handles lightly and you have plenty of room.'
                  : 'alege „Pe Dunăre”, cu două barje goale. Convoiul e ușor și ai loc de manevră.'}
              </div>
              <Figure
                file="meniu.jpg"
                caption={isEn ? 'Start menu: location, barges, cargo, day/night, mission' : 'Ecranul de pornire: loc, barje, încărcătură, zi sau noapte, misiune'}
                onZoom={setZoomed}
              />
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Screen & Bridge Instruments' : 'Ecranul'}</h2>
              <Figure
                file="ecran.jpg"
                caption={isEn ? 'Annotated HUD — every button can also be clicked with the mouse' : 'Toate butoanele se apasă și cu mouse-ul'}
                onZoom={setZoomed}
              />
              <div className="mir-legend">
                {[
                  isEn ? 'controls list (F1 toggles)' : 'lista comenzilor (F1 o ascunde)',
                  isEn ? 'convoy diagram with barge anchors' : 'desenul convoiului, cu ancorele barjelor',
                  isEn ? 'echo sounder: depth at bow' : 'sonarul: adâncimea la prova',
                  isEn ? 'captain’s cabin, anchors, shore cameras' : 'comandant, ancore, camerele de pe mal',
                  isEn ? 'cameras, stop, barges, lines, horn' : 'camere, stop, barje, parâme, sirenă',
                  isEn ? 'dials: engines, speed, rudder, rate of turn' : 'cadranele: motoare, viteză, cârmă, rotire',
                  isEn ? 'radar, chart, radio, autopilot, pause, menu' : 'radar, hartă, radio, pilot, pauză, meniu',
                  isEn ? 'head-up river radar' : 'radarul, cu prova în sus',
                  isEn ? 'Danube chart with kilometres and fairway' : 'harta Dunării, cu kilometri și șenal',
                  isEn ? 'VHF channel 16 messages and mission steps' : 'mesajele de pe canalul 16 și pașii misiunii'
                ].map((label, idx) => (
                  <div className="mir-legend-item" key={idx}>
                    <span className="mir-legend-num">{idx + 1}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <ul>
                <li>
                  <strong>{isEn ? 'Engine dials:' : 'Cadranele motoarelor:'}</strong>{' '}
                  {isEn
                    ? 'the brass pointer shows the ordered telegraph notch, while the red needle shows actual delivered power — the diesels take time to spool.'
                    : 'acul de alamă arată maneta, iar cel roșu puterea reală. Motorul are nevoie de timp.'}
                </li>
                <li>
                  <strong>{isEn ? 'Speedometer:' : 'Viteza:'}</strong>{' '}
                  {isEn
                    ? 'zero is at the top, ahead to the right, astern to the left in red. Displays speed over ground, including the river current.'
                    : 'zero e sus, înainte spre dreapta, înapoi spre stânga, pe roșu. E viteza față de mal, deci cuprinde și curentul.'}
                </li>
                <li>
                  <strong>{isEn ? 'Radar range:' : 'Radarul:'}</strong>{' '}
                  {isEn
                    ? <>cycle with <kbd>Z</kbd>: 500, 800, 1200, 1600, or 2000 metres.</>
                    : <>raza se schimbă cu <kbd>Z</kbd>: 500, 800, 1200, 1600 sau 2000 de metri.</>}
                </li>
              </ul>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Controls' : 'Comenzi'}</h2>
              <h3>{isEn ? 'Steering & Propulsion' : 'Conducere'}</h3>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Key' : 'Tastă'}</th>
                      <th>{isEn ? 'Action' : 'Ce face'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><kbd>W</kbd> <kbd>S</kbd></td><td>{isEn ? 'both engines one notch ahead / astern' : 'ambele motoare, o treaptă înainte / înapoi'}</td></tr>
                    <tr><td><kbd>Q</kbd> <kbd>E</kbd></td><td>{isEn ? 'twin-screw twist (one ahead, one astern): turn bow port / starboard' : 'un motor înainte și unul înapoi: întoarce prova la stânga / la dreapta'}</td></tr>
                    <tr><td><kbd>7</kbd> <kbd>4</kbd> num</td><td>{isEn ? 'port engine one notch ahead / astern' : 'motorul stâng, o treaptă înainte / înapoi'}</td></tr>
                    <tr><td><kbd>9</kbd> <kbd>6</kbd> num</td><td>{isEn ? 'starboard engine one notch ahead / astern' : 'motorul drept, o treaptă înainte / înapoi'}</td></tr>
                    <tr><td><kbd>A</kbd> <kbd>D</kbd></td><td>{isEn ? 'hold to swing rudder port / starboard' : 'ținut — cârma la stânga / la dreapta'}</td></tr>
                    <tr><td><kbd>{isEn ? 'Space' : 'Spațiu'}</kbd></td><td>{isEn ? 'rudder amidships' : 'cârma la mijloc'}</td></tr>
                    <tr><td><kbd>X</kbd></td><td>{isEn ? 'STOP both engines' : 'STOP la ambele motoare'}</td></tr>
                    <tr><td><kbd>P</kbd></td><td>{isEn ? 'autopilot (holds rudder heading only)' : 'pilot automat, ține numai cârma'}</td></tr>
                    <tr><td><kbd>L</kbd></td><td>{isEn ? 'moor / cast off quay lines' : 'leagă sau dezleagă parâmele la cheu'}</td></tr>
                    <tr><td><kbd>H</kbd></td><td>{isEn ? 'ship horn' : 'sirena'}</td></tr>
                  </tbody>
                </table>
              </div>

              <h3>{isEn ? 'Barges, Instruments & Game' : 'Barje, instrumente, joc'}</h3>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Key' : 'Tastă'}</th>
                      <th>{isEn ? 'Action' : 'Ce face'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><kbd>B</kbd> <kbd>N</kbd></td><td>{isEn ? 'barge count / cargo load (outside missions only)' : 'numărul de barje / încărcătura, numai în afara misiunilor'}</td></tr>
                    <tr><td><kbd>F</kbd> <kbd>V</kbd> <kbd>M</kbd></td><td>{isEn ? 'toggle radar / sonar / chart' : 'radar / sonar / hartă, pornit sau ascuns'}</td></tr>
                    <tr><td><kbd>Z</kbd></td><td>{isEn ? 'cycle radar range' : 'raza radarului'}</td></tr>
                    <tr><td><kbd>G</kbd></td><td>{isEn ? 'music on / off' : 'muzica, pornit sau oprit'}</td></tr>
                    <tr><td><kbd>J</kbd> <kbd>K</kbd></td><td>{isEn ? 'previous / next track' : 'piesa dinainte / următoarea'}</td></tr>
                    <tr><td><kbd>T</kbd></td><td>{isEn ? 'time acceleration: 1×, 2×, 4×' : 'timpul: normal, de 2 ori, de 4 ori mai rapid'}</td></tr>
                    <tr><td><kbd>Tab</kbd></td><td>{isEn ? 'pause' : 'pauză'}</td></tr>
                    <tr><td><kbd>F12</kbd></td><td>{isEn ? 'clean screenshot without HUD (saved to Documents/Miraslau)' : 'poză fără panouri, în Documente, în dosarul Miraslau'}</td></tr>
                    <tr><td><kbd>O</kbd> <kbd>R</kbd></td><td>{isEn ? 'return to menu / restart' : 'înapoi la meniu / de la capăt'}</td></tr>
                    <tr><td><kbd>Esc</kbd></td><td>{isEn ? 'exit' : 'ieșire'}</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                {isEn
                  ? 'Hold the mouse button to look around; scroll wheel zooms the camera (and walks through the captain’s cabin). You can also click directly on the engine and rudder dials.'
                  : 'Ține apăsat butonul mouse-ului ca să privești în jur. Rotița apropie și depărtează camera, iar în cabina comandantului te plimbă prin încăpere. Poți da clic direct pe cadranele motoarelor și al cârmei.'}
              </p>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Maneuvers & Barges' : 'Manevre și Barje'}</h2>
              <p>
                {isEn
                  ? 'Downstream, the Danube current adds up to 3.8 km/h; upstream, it subtracts the same.'
                  : 'La vale, curentul adaugă până la 3,8 km/h. La deal, scade tot atât.'}
              </p>
              <div className="mir-grid-2">
                <Figure
                  file="drona.jpg"
                  caption={isEn ? 'Drone camera — ideal for tight maneuvers' : 'Camera dronă, bună pentru manevre'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="tampoane.jpg"
                  caption={isEn ? 'Push-knees camera: pushboat bow and barges' : 'Camera tampoane: prova împingătorului și barjele'}
                  onZoom={setZoomed}
                />
              </div>
              <ul>
                <li><strong>{isEn ? 'Stopping:' : 'Oprire:'}</strong> {isEn ? <><kbd>X</kbd> cuts power, but inertia keeps the convoy gliding. Use <kbd>S</kbd> astern to brake; from any astern notch, <kbd>W</kbd> snaps straight to stop.</> : <><kbd>X</kbd> oprește motoarele, dar convoiul alunecă mai departe. Ca să frânezi, treci pe înapoi cu <kbd>S</kbd>. Din orice treaptă înapoi, <kbd>W</kbd> te aduce direct la stop.</>}</li>
                <li><strong>{isEn ? 'Pivoting in place:' : 'Întoarcere pe loc:'}</strong> {isEn ? <><kbd>Q</kbd> or <kbd>E</kbd> splits the engines ahead/astern. Press <kbd>X</kbd> just before the bow lines up.</> : <><kbd>Q</kbd> sau <kbd>E</kbd> pune un motor înainte și unul înapoi. Apasă <kbd>X</kbd> când prova e aproape unde vrei.</>}</li>
                <li><strong>{isEn ? 'Docking:' : 'Acostare:'}</strong> {isEn ? <>approach parallel at “Slow”, drop below 3.5 km/h within 25 m of the quay, then press <kbd>L</kbd> so the winches pull the convoy tight.</> : <>vino paralel cu cheul pe „încet”, coboară sub 3,5 km/h la sub 25 m de cheu și apasă <kbd>L</kbd>.</>}</li>
                <li><strong>{isEn ? 'Mirăslău’s anchors:' : 'Ancorele lui Mirăslău:'}</strong> {isEn ? <>the <strong>ANCORE</strong> button drops/weighs anchors below 9 km/h; strong current can still drag them.</> : <>butonul <strong>ANCORE</strong> le coboară și le ridică sub 9 km/h. Țin nava după ce ajung la fund, iar un curent prea tare le poate târî.</>}</li>
                <li><strong>{isEn ? 'Buoys:' : 'Geamanduri:'}</strong> {isEn ? 'keep between red cylindrical buoys on the right (Bulgarian) bank and green conical buoys on the left (Romanian) bank.' : 'mergi printre cele roșii, cilindrice, dinspre malul drept (bulgăresc), și cele verzi, conice, dinspre malul stâng (românesc).'}</li>
              </ul>

              <h3>{isEn ? 'Coupling & Anchoring Barges' : 'Barjele'}</h3>
              <ul>
                <li><strong>{isEn ? 'Click a barge' : 'Clic pe barjă'}</strong> {isEn ? 'in the convoy diagram to uncouple or couple it (start with outer and forward barges).' : 'în desenul convoiului: o dezleagă sau o leagă. Începe cu cele de pe margine și din față.'}</li>
                <li><strong>{isEn ? 'Click its anchor' : 'Clic pe ancora ei'}</strong> {isEn ? 'to drop or raise that barge’s anchor below 9 km/h.' : 'coboară sau ridică ancora barjei, sub 9 km/h.'}</li>
                <li><strong>{isEn ? 'Re-coupling:' : 'Ca s-o legi la loc:'}</strong> {isEn ? 'bring the bow slowly into alignment within 13 metres, then click the barge.' : 'vino încet cu prova la ea, în linie, sub 13 metri, apoi dă clic pe ea.'}</li>
              </ul>
              <div className="mir-note">
                {isEn
                  ? 'An uncoupled, unanchored barge will drift away with the current. Always drop its anchor before letting it go.'
                  : 'O barjă dezlegată și neancorată pleacă cu apa. Pune-i ancora înainte s-o lași.'}
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Cameras' : 'Camerele'}</h2>
              <p>{isEn ? <><kbd>C</kbd> cycles through all camera views.</> : <><kbd>C</kbd> trece prin toate, pe rând.</>}</p>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Key / Button' : 'Tastă / Buton'}</th>
                      <th>{isEn ? 'View' : 'Camera'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><kbd>1</kbd></td><td>{isEn ? 'Ship exterior' : 'Navă, din afară'}</td></tr>
                    <tr><td><kbd>2</kbd></td><td>{isEn ? 'Wheelhouse' : 'Cabină (timoneria)'}</td></tr>
                    <tr><td><kbd>3</kbd></td><td>{isEn ? 'Push-knees' : 'Tampoane'}</td></tr>
                    <tr><td><kbd>4</kbd></td><td>{isEn ? 'Funnels' : 'Coșuri'}</td></tr>
                    <tr><td><kbd>5</kbd></td><td>{isEn ? 'Drone' : 'Dronă'}</td></tr>
                    <tr><td><kbd>6</kbd></td><td>{isEn ? 'Bow' : 'Prova'}</td></tr>
                    <tr><td><kbd>7</kbd></td><td>{isEn ? 'Perla (from the car park)' : 'Perla, dinspre parcare'}</td></tr>
                    <tr><td><kbd>8</kbd></td><td>La Ponton</td></tr>
                    <tr><td><kbd>9</kbd></td><td>{isEn ? 'Quay, with River Duchess and Ulysses statue' : 'Cheu, cu River Duchess și statuia Ulise'}</td></tr>
                    <tr><td><strong>COMANDANT</strong></td><td>{isEn ? 'Captain’s cabin' : 'Cabina comandantului'}</td></tr>
                    <tr><td><strong>PERLA STR.</strong></td><td>{isEn ? 'Perla from the street (two views)' : 'Perla din stradă, două vederi'}</td></tr>
                    <tr><td><strong>D’ALEXIA</strong></td><td>{isEn ? 'D’Alexia from the street (three views)' : 'D’Alexia din stradă, trei vederi'}</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="mir-grid-4">
                <Figure file="timonerie.jpg" caption={isEn ? 'Wheelhouse' : 'Cabină'} onZoom={setZoomed} />
                <Figure file="punte.jpg" caption={isEn ? 'Funnels' : 'Coșuri'} onZoom={setZoomed} />
                <Figure file="perla.jpg" caption="Perla" onZoom={setZoomed} />
                <Figure file="ponton.jpg" caption="La Ponton" onZoom={setZoomed} />
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Mission Walkthroughs' : 'Misiunile'}</h2>
              <p>
                {isEn
                  ? 'The active step and timer appear at the top of the screen. At completion you see total time, collisions, and buoys touched.'
                  : 'Pasul curent și timpul sunt scrise sus. La sfârșit vezi timpul, lovirile și geamandurile atinse.'}
              </p>
              <h3>{isEn ? '1. Under the Bridge (Sub pod)' : 'Sub pod'}</h3>
              <ol>
                <li>{isEn ? 'Stop upstream of Friendship Bridge, anchor excess barges, and uncouple them.' : 'Oprește înainte de pod, ancorează barjele în plus și dezleagă-le.'}</li>
                <li>{isEn ? 'Pass beneath the bridge with at most four barges.' : 'Treci cu cel mult patru.'}</li>
                <li>{isEn ? 'Past the bridge, stop, anchor them, and uncouple.' : 'După pod, oprește, ancorează-le și dezleagă-le.'}</li>
                <li>{isEn ? 'Return for the remaining barges and bring them through.' : 'Întoarce-te după celelalte și treci-le și pe ele.'}</li>
                <li>{isEn ? 'Reassemble the full convoy.' : 'Leagă din nou tot convoiul.'}</li>
              </ol>

              <h3>2. Giurgiu – Ruse</h3>
              <ol>
                <li>{isEn ? <>Cast off from Giurgiu quay (<kbd>L</kbd>).</> : <>Dezleagă-te de cheul Giurgiu (<kbd>L</kbd>).</>}</li>
                <li>{isEn ? 'Proceed downstream to Ruse East on the Bulgarian bank before the bridge and moor.' : 'Coboară până la Ruse Est, pe malul bulgăresc, înainte de pod, și acostează.'}</li>
                <li>{isEn ? <>Wait while the cranes unload and reload the barges (use <kbd>T</kbd> to speed up time).</> : <>Așteaptă până când macaralele descarcă barjele, apoi le încarcă. Cu <kbd>T</kbd> trece mai repede.</>}</li>
                <li>{isEn ? 'Head back upstream to Giurgiu quay and moor.' : 'Urcă înapoi la cheul Giurgiu și acostează.'}</li>
              </ol>

              <h3>3. Veriga</h3>
              <ol>
                <li>{isEn ? 'Depart without barges along the Romanian bank down to the basin entrance between the two buoys.' : 'Pleacă fără barje și coboară pe lângă malul românesc până la intrarea în bazin, între cele două geamanduri.'}</li>
                <li>{isEn ? 'Circle the barge, turn around, align your bow to its inner end, and click barge 1 to couple.' : 'Ocolește barja, întoarce, vino cu prova la capătul ei dinspre fundul bazinului și leag-o cu clic pe barja 1.'}</li>
                <li>{isEn ? 'Ease it out slowly along the dotted channel on the chart — outside it, water is shallow.' : 'Scoate-o încet, pe șenalul punctat de pe hartă. În afara lui apa e mică.'}</li>
                <li>{isEn ? 'Head upstream to Giurgiu quay and moor.' : 'Urcă la cheul Giurgiu și acostează.'}</li>
              </ol>
              <div className="mir-grid-2">
                <Figure file="incarca.jpg" caption={isEn ? 'Giurgiu – Ruse: loading at Ruse East' : 'Giurgiu – Ruse: încărcarea la Ruse Est'} onZoom={setZoomed} />
                <Figure file="veriga.jpg" caption={isEn ? 'Veriga: empty barge leaving the basin' : 'Veriga: barja goală iese din bazin'} onZoom={setZoomed} />
              </div>
            </section>

            <section className="mir-section">
              <h2>{isEn ? 'Radio, Music & Troubleshooting' : 'Radio, muzică și depanare'}</h2>
              <ul>
                <li><strong>{isEn ? 'Channel 16:' : 'Canalul 16:'}</strong> {isEn ? 'approaching ships hail you in English by name within a few hundred metres, and Mirăslău replies.' : 'navele întâlnite te cheamă în engleză, pe nume, când se apropie la câteva sute de metri. Mirăslău le răspunde.'}</li>
                <li><strong>{isEn ? 'Warnings:' : 'Avertismente:'}</strong> {isEn ? 'radio alerts you if you pass too close to another vessel, touch bottom, or overspeed in port.' : 'radioul te anunță dacă ești prea aproape de altă navă, dacă ai atins fundul sau dacă mergi prea repede în port.'}</li>
                <li><strong>{isEn ? 'Where it plays:' : 'Unde se aude:'}</strong> {isEn ? 'aboard the ship only, not from shore cameras.' : 'numai pe navă, nu și la camerele de pe mal.'}</li>
                <li><strong>{isEn ? 'Your music:' : 'Muzica ta:'}</strong> {isEn ? <><kbd>G</kbd> starts your Spotify playlist on the Gloria radio in the wheelhouse or on the hi-fi/cassette deck in the captain’s cabin. On Windows, drop any playlist link into <strong>playlist.txt</strong> next to Miraslau.exe.</> : <><kbd>G</kbd> pornește lista din Spotify la radioul Gloria, în timonerie, sau la combina și casetofonul din cabina comandantului. Pentru altă listă pe Windows, pune linkul ei într-un fișier <strong>playlist.txt</strong> lângă Miraslau.exe.</>}</li>
              </ul>
              <div className="mir-grid-2">
                <Figure
                  file="cabina.jpg"
                  caption={isEn ? 'Captain’s cabin, with the three cats' : 'Cabina comandantului, cu cele trei pisici'}
                  onZoom={setZoomed}
                />
                <Figure
                  file="cabina2.jpg"
                  caption={isEn ? 'Berth, with cassette player and tapes' : 'Patul, cu casetofonul și casetele'}
                  onZoom={setZoomed}
                />
              </div>

              <h3>{isEn ? 'If something goes wrong' : 'Dacă ceva nu merge'}</h3>
              <div className="mir-table-wrap">
                <table className="mir-table">
                  <thead>
                    <tr>
                      <th>{isEn ? 'Symptom' : 'Ce se întâmplă'}</th>
                      <th>{isEn ? 'Fix' : 'Ce faci'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>{isEn ? 'Ship won’t move' : 'Nava nu pleacă'}</strong></td><td>{isEn ? <>Still moored (<kbd>L</kbd>), ship anchor down (ANCORE), or a barge still has its anchor down.</> : <>E legată la cheu (<kbd>L</kbd>), la ancoră (ANCORE) sau o barjă din convoi are ancora jos.</>}</td></tr>
                    <tr><td><strong>{isEn ? 'Engines astern, still moving ahead' : 'Motoarele dau înapoi, dar nava merge înainte'}</strong></td><td>{isEn ? <>Convoy momentum or downstream current. Wait or add more astern with <kbd>S</kbd>.</> : <>Convoiul încă are viteză sau îl duce curentul. Așteaptă sau apasă <kbd>S</kbd>.</>}</td></tr>
                    <tr><td><strong>{isEn ? 'Grounded on bottom or bank' : 'Ai atins fundul sau malul'}</strong></td><td>{isEn ? <><kbd>S</kbd>, slow astern back into deep water.</> : <><kbd>S</kbd>, înapoi, încet, până la apă adâncă.</>}</td></tr>
                    <tr><td><strong>{isEn ? 'Hit a bridge pier' : 'Ai lovit piciorul podului'}</strong></td><td>{isEn ? <><kbd>R</kbd> to restart.</> : <><kbd>R</kbd>, de la capăt.</>}</td></tr>
                    <tr><td><strong>{isEn ? 'Cannot couple a barge' : 'Nu poți lega o barjă'}</strong></td><td>{isEn ? 'Approach within 13 metres, slower and lined up square.' : 'Vino la mai puțin de 13 metri, mai încet și în linie cu ea.'}</td></tr>
                    <tr><td><strong><kbd>B</kbd> / <kbd>N</kbd> {isEn ? 'do nothing' : 'nu fac nimic'}</strong></td><td>{isEn ? 'You are inside a mission or have uncoupled barges.' : 'Ești în misiune sau ai barje dezlegate.'}</td></tr>
                    <tr><td><strong>{isEn ? 'Music doesn’t start' : 'Muzica nu pornește'}</strong></td><td>{isEn ? 'Launch via Miraslau.exe and check that Spotify is running.' : 'Pornește jocul din Miraslau.exe și verifică dacă merge Spotify.'}</td></tr>
                  </tbody>
                </table>
              </div>
            </section>
          </article>
        )}

        {/* FOOTER WITH REQUIRED OSM ATTRIBUTION */}
        <footer className="mir-footer">
          <span>
            {isEn ? 'Map data: ' : 'Date de hartă: '}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
              {isEn ? '© OpenStreetMap contributors' : '© contribuitorii OpenStreetMap'}
            </a>
          </span>
          <span>kinoloy.ro · Mirăslău</span>
        </footer>
      </div>

      {/* LIGHTBOX */}
      {zoomed && (
        <div
          className="mir-lightbox"
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.caption}
        >
          <div className="mir-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="mir-lightbox-close"
              onClick={() => setZoomed(null)}
              aria-label={isEn ? 'Close' : 'Închide'}
            >
              <X size={20} />
            </button>
            <img src={zoomed.src} alt={zoomed.caption} />
            <div className="mir-lightbox-caption">{zoomed.caption}</div>
          </div>
        </div>
      )}
    </main>
  );
}
