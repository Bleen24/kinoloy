import React, { useState } from 'react'
import { ArrowLeft, Sailboat, Compass, Users, Globe2, Layers } from 'lucide-react'
import './maritime.css'

const themes = ['Toate', 'Nave', 'Instrumente', 'Navigatori', 'Influențe culturale']
const icons = [Layers, Sailboat, Compass, Users, Globe2]
const entries = [
  ['Sec. VIII–VI î.Hr.',4,'Mediterana','Ce călătorea într-o amforă?',
    'Negustorii greci transportau vin și ulei în vase de lut. În porturi, meșteșugarii vedeau și alte feluri de a decora ceramica. Sfincșii și grifonii din arta Orientului Apropiat au ajuns astfel și pe vasele pictate în atelierele grecești.',
    'The Met','https://www.metmuseum.org/essays/ancient-greek-colonization-and-trade-and-their-influence-on-greek-art'],
  ['Sec. XI',1,'Atlanticul de Nord','Knarrul, o corabie pentru marfă',
    'La mijlocul unui knarr se deschidea o cală largă. Pe punțile scurte de la capete lucrau marinarii. Epava Skuldelev 1, construită în Norvegia, păstrează urmele reparațiilor făcute în timpul unei vieți pe mare. În profil se vede cât de mult se ridicau capetele corăbiei.',
    'Viking Ship Museum','https://www.vikingeskibsmuseet.dk/en/visit-the-museum/exhibitions/the-five-viking-ships/skuldelev-1','knarr'],
  ['Sec. XII',2,'China','Busola și cerul acoperit',
    'Când norii ascundeau stelele, un ac magnetizat oferea o direcție de referință. O mărturie chineză din secolul al XII-lea descrie folosirea busolei la bord. Pentru a estima unde ajunsese, cârmaciul avea nevoie și de distanța parcursă.',
    'Science Museum Group','https://collection.sciencemuseumgroup.org.uk/objects/co55391/chinese-mariners-compass-in-wood-case-with-south-ideograph-marked-in-red'],
  ['Sec. XIII–XIV',4,'Coasta swahili','Porțelan chinezesc la Kilwa',
    'La Kilwa Kisiwani, în Tanzania de astăzi, arheologii au găsit ceramică din China. Portul lega negoțul cu aur din interiorul Africii de piețele din Arabia și Asia. Monedele bătute aici arată câtă putere economică adunase orașul.',
    'UNESCO','https://whc.unesco.org/en/list/144/'],
  ['1405–1433',3,'Oceanul Indian','Cele șapte expediții ale lui Zheng He',
    'În numele curții Ming, Zheng He a condus flote spre Asia de Sud-Est și India. Unele expediții au ajuns până în Africa de Est. Ambasadorii care se îmbarcau pentru drumul de întoarcere făceau din flotă și o misiune diplomatică.',
    'The Mariners’ Museum','https://exploration.marinersmuseum.org/subject/zheng-he/'],
  ['1519–1522',3,'În jurul lumii','Magellan, Elcano și întoarcerea Victoriei',
    'Cinci nave au plecat din Spania spre vest, în căutarea unei rute către Insulele Moluce. Magellan a murit în Filipine. Juan Sebastián Elcano a condus Victoria peste Oceanul Indian și în jurul Africii, încheind prima călătorie maritimă documentată în jurul lumii.',
    'The Mariners’ Museum','https://exploration.marinersmuseum.org/subject/ferdinand-magellan/'],
  ['Sec. XVI–XIX',4,'Atlantic','Traversări forțate',
    'Negustorii de sclavi au îmbarcat cu forța peste 12 milioane de africani pentru traversarea Atlanticului. Registrele navelor consemnează adesea porturi și cifre, dar omit numele oamenilor. Proiectul SlaveVoyages pune aceste documente în legătură cu înregistrări individuale.',
    'SlaveVoyages','https://www.slavevoyages.org/'],
  ['Sec. XVIII',2,'Pe mare','Sextantul aduce Soarele la orizont',
    'Printr-un sistem de oglinzi, observatorul suprapune imaginea Soarelui peste linia orizontului. Unghiul citit pe arc, după corecții și cu datele din almanah, permite calcularea latitudinii la amiaza locală. Arcul de 60° dă numele instrumentului.',
    'Smithsonian','https://timeandnavigation.si.edu/multimedia-asset/sextant'],
  ['1761–1762',2,'Anglia – Jamaica','Ceasul H4 și longitudinea',
    'Ceasul lui John Harrison a păstrat ora portului de plecare în timpul traversării spre Jamaica. Comparând ora de referință cu ora solară locală, navigatorul putea deduce longitudinea. O oră diferență corespunde unei rotații de 15° a Pământului.',
    'Royal Museums Greenwich','https://www.rmg.co.uk/collections/objects/rmgc-object-79142'],
  ['1860',4,'Brăila','Urmele aburului în fotografiile portului',
    'În două fotografii realizate de Carol Popp de Szathmári la Brăila, Cristian Crăciunoiu a identificat indicii despre tracțiunea cu aburi pe Dunărea de Jos. În articolul despre Ada, o imagine de port devine punctul de plecare pentru reconstituirea istoriei unei nave.',
    'Cristian Crăciunoiu · Modelism 4/1989','https://www.modelism.ro/articles/1989_04/ada-cea-mai-veche-nava-romaneasca-cu-aburi-pe-dunarea-de-jos/'],
  ['1869',1,'Marea Britanie – China','Cliperul de ceai',
    'Cutty Sark avea trei catarge și un corp îngust, cu bordaj de lemn pe osatură de fier. Pentru comercianții de ceai conta cât de repede ajungea recolta în port. În planul de la Greenwich poți urmări cum se îngustează corpul spre prova.',
    'Royal Museums Greenwich · Fișa planului 1:96','https://www.rmg.co.uk/collections/objects/rmgc-object-548721','clipper'],
  ['1938',1,'Marea Neagră și Mediterana','Motonava de pasageri Transilvania',
    'Deasupra corpului alb se ridicau mai multe punți pentru pasageri. După război, Transilvania a reluat cursele mediteraneene. Cristian Crăciunoiu amintește că în vitrina Oficiului Național de Turism trecătorii puteau vedea o machetă la scara 1:100.',
    'Cristian Crăciunoiu · Modelism 2/1987, pp. 15–19 · Articol și planuri','https://modelism.ro/articles/1987_02/motonava-de-pasageri-transilvania/','liner'],
  ['1956',1,'Newark – Houston','Portcontainerul schimbă cheiul',
    'Ideal X, un petrolier transformat, a plecat din Newark cu 58 de containere. Aceeași cutie putea trece de pe camion pe navă fără ca docherii să mute marfa bucată cu bucată. Ilustrația arată forma ulterioară a portcontainerului, cu stive de containere pe punte.',
    'Maersk · Istoria containerizării','https://www.maersk.com/about/our-history/explore-our-history','cargo'],
  ['1976–1980',3,'Hawaiʻi – Tahiti','Mau Piailug și Nainoa Thompson',
    'În 1976, navigatorul micronezian Mau Piailug a îndrumat canoea cu două corpuri Hōkūleʻa până în Tahiti, citind stelele și valurile. În 1980, Nainoa Thompson a navigat în ambele sensuri. Călătoriile au readus în centrul vieții culturale din Hawaiʻi transmiterea acestor cunoștințe.',
    'Polynesian Voyaging Society','https://worldwidevoyage.hokulea.com/voyages/our-story/'],
  ['1995',2,'Acoperire globală','Poziția prin satelit',
    'GPS devine pe deplin operațional. Receptorul de la bord compară timpii de sosire ai semnalelor de la mai mulți sateliți. Problema lui Harrison reapare la o scară mult mai mică. O eroare de o microsecundă în timpul de propagare înseamnă aproape 300 de metri în distanța măsurată.',
    'GPS.gov · Istoricul sistemului (PDF)','https://www.gps.gov/technical/ps/2007-PPS-performance-standard.pdf']
]

function Plate({ship,title}) {
  const [plan,setPlan] = useState(false)
  const src = '/navigatie/'+ship+(plan?'-plan':'')+'.svg'
  return <figure>
    <img src={src} loading="lazy" alt={title+(plan?' — profil, punte și secțiune':' — ilustrație de tip')} />
    <figcaption>
      <button onClick={()=>setPlan(!plan)}>{plan?'Vezi ilustrația':'Vezi planșa'}</button>
      <a href={src} target="_blank" rel="noreferrer">Mărește ↗</a>
      <a href={src} download>Descarcă SVG</a>
    </figcaption>
    {plan && <small>Schiță generică a tipului de navă, fără scară. Pentru construcția unei machete sunt necesare planuri cotate.</small>}
  </figure>
}

export default function Maritime({back}) {
  const [filter,setFilter] = useState(0)
  const shown = entries.filter(e=>!filter || e[1]===filter)
  return <main className="maritime" lang="ro">
    <div className="logbook">
      <button onClick={back}><ArrowLeft size={17}/> Kino Loy</button>
      <header>
        <div><small>Cronologie maritimă · Antichitate — 1995</small>
          <h1>Istoria<br/><i>navigației</i></h1>
          <p>Ce îi ținea pe marinari pe drumul bun când dispărea țărmul? Urmărește navele, oamenii și ideile care au trecut de la un port la altul.</p>
        </div>
        <img src="/navigatie/clipper.svg" alt="Cliper cu trei catarge în lumina apusului"/>
      </header>
      <nav aria-label="Filtrează cronologia">{themes.map((label,i)=>{
        const Icon=icons[i]
        return <button key={label} aria-pressed={filter===i} onClick={()=>setFilter(i)}><Icon size={16}/>{label}</button>
      })}</nav>
      <small aria-live="polite">{shown.length} repere · în ordine cronologică</small>
      {shown.map(([date,id,place,title,body,source,url,ship])=>
        <article key={title}>
          <div className="sea-date">{date}</div>
          <div className="sea-story">
            <section><small>{themes[id]} · {place}</small>
              <h2>{title}</h2><p>{body}</p>
              <a href={url} target="_blank" rel="noreferrer">{source} ↗</a>
            </section>
            {ship && <Plate title={title} ship={ship}/>}
          </div>
        </article>)}
      <footer><a href="https://www.modelism.ro/authors/cristian-craciunoiu/">Arhiva Modelism · Cristian Crăciunoiu ↗</a>
      <button onClick={()=>window.scrollTo(0,0)}>Sus ↑</button></footer>
    </div>
  </main>
}
