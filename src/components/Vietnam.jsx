import { tr, language } from '../i18n'
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Play, Pause, LocateFixed, Map, Sun, Moon, Search, X, BookOpen, Maximize, Minimize } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './vietnam.css';
import { events, point, place, sources, sides, phases, types } from '../data/vietnam';
import { countersFor, counterHtml, along } from './counters';
import zones from '../data/corps.json';
import { profilesFor } from '../data/units';
import provinceMap from '../data/provinces1967.json';

const bounds = [[2.8113711933,87.1875],[27.0591257844,129.375]];
const whole = [[8.34,101.85],[23.43,109.6]];
const years = Array.from({length:22},(_,i)=>1954+i);
const symbols = { B:'✦', O:'◆', P:'■', M:'➜', A:'●' };
const cities = ['hn','hp','db','vinh','dong','dh','qt','ks','hue','dn','ch','bs','kt','pl','bm','cr','tn','bh','sg','delta','an','ph','xl','tb','tc','loc','nd','aussie','dt','pp'];
const names = [[20.05,102.36,'LAOS'],[12.64,104.53,tr("CAMBODGIA")],[16.37,102.3,tr("THAILANDA")],[23.52,107.29,'CHINA'],[19.8,108.1,tr("Golful Tonkin")],[13.9,111.65,tr("Marea Chinei de Sud")]];
const norm = v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d');
const pad = n=>String(n).padStart(2,'0');
const byYear = year=>events.filter(e=>e.year===year);
const movement = e=>e.lines.flatMap(line=>line.keys.map(point));
// The slider follows the year row: each year gets an equal share, split among its events.
const slot = e=>{const list=byYear(e.year);return (e.year-1954)*100+Math.round(100*(list.indexOf(e)+.5)/list.length);};
const fromSlot = v=>{const y=Math.min(years.length-1,Math.floor(v/100)),list=byYear(1954+y);
  return list[Math.min(list.length-1,Math.floor((v-y*100)/100*list.length))];};
const icon = (cls,html,size=0)=>L.divIcon({className:cls,html,iconSize:[size,size],iconAnchor:[size/2,size/2]});

function AtlasMap({current, pick, overview, routes, labels, large, reset, osm, counters, corps, provinces, onUnit}) {
  const unitRef=useRef(onUnit); unitRef.current=onUnit;
  const curRef=useRef(current); curRef.current=current;
  const box=useRef(null), mapRef=useRef(null), osmRef=useRef(osm), baseRef=useRef(null);
  useEffect(()=>{
    const map=L.map(box.current,{minZoom:4.7,maxZoom:18,zoomSnap:.25,zoomDelta:.5,
      zoomControl:false,zoomAnimation:true,scrollWheelZoom:true,wheelPxPerZoomLevel:110,wheelDebounceTime:30,
      maxBounds:bounds, maxBoundsViscosity:1, attributionControl:false});
    mapRef.current=map;
    // Open zoomed on the selected event, not on the whole country.
    const c0=curRef.current;
    map.fitBounds([c0.coords,...movement(c0)],{padding:[54,58],maxZoom:11});
    const relief=L.imageOverlay('/img/vietnam/region.webp',bounds,{interactive:false,pane:'tilePane',zIndex:0}).addTo(map);
    const detail=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      bounds,minZoom:8,maxZoom:19,updateWhenIdle:true,updateWhenZooming:false,
      className:'vn-topography',zIndex:2
    });
    const credit=L.control.attribution({prefix:false});
    credit.addAttribution(tr("Hartă actuală · © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener noreferrer\">OpenStreetMap</a>"));
    // Full OpenStreetMap basemap at every zoom. The relief image is removed while it is on, so it never flashes during zoom.
    // OpenStreetMap, German community style: renders non-Latin names (Lao, Thai, Chinese) transliterated to Latin letters.
    const street=L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png',{
      bounds,minZoom:4,maxZoom:19,maxNativeZoom:18,keepBuffer:4,className:'vn-osm',zIndex:3,crossOrigin:true
    });
    function updateBase(){
      const full=osmRef.current, near=map.getZoom()>=8;
      if(full && !map.hasLayer(street))street.addTo(map);
      if(!full && map.hasLayer(street))street.remove();
      if(full && map.hasLayer(relief))relief.remove();
      if(!full && !map.hasLayer(relief))relief.addTo(map);
      map.getContainer().classList.toggle('vn-street',full);
      const showDetail=!full && near;
      if(showDetail && !map.hasLayer(detail))detail.addTo(map);
      if(!showDetail && map.hasLayer(detail))detail.remove();
      if(full||near)credit.addTo(map);else credit.remove();
    }
    baseRef.current=updateBase;
    map.on('zoomend',updateBase);
    updateBase();
    L.control.scale({imperial:false,maxWidth:92,position:'bottomleft'}).addTo(map);
    const resize=new ResizeObserver(()=>{
      map.invalidateSize({pan:false});
      map.setMinZoom(Math.max(4.5,Math.log2(map.getSize().x/30)));
    });
    resize.observe(box.current);
    return ()=>{resize.disconnect();map.remove();};
  },[]);
  useEffect(()=>{osmRef.current=osm;baseRef.current?.();},[osm]);
  // Wargame counters: one row per side. A side with a movement line slides along it; the others alternate above and below the event.
  useEffect(()=>{
    if(!counters)return;
    const map=mapRef.current, group=L.layerGroup().addTo(map), frames=[];
    const bySide={};
    countersFor(current.units).forEach(c=>(bySide[c.side]=bySide[c.side]||[]).push(c));
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A click on a counter opens that unit's profile in the side panel.
    const openUnit=ev=>{const el=ev.originalEvent?.target?.closest?.('.vn-counter');if(el)unitRef.current?.(el.dataset.unit);};
    let row=0;
    Object.entries(bySide).forEach(([side,list])=>{
      list=list.slice(0,5);
      const w=list.length*41, html='<div class="vn-counters">'+list.map(c=>counterHtml(c,sides[side][1])).join('')+'</div>';
      const line=current.lines.find(l=>l.side===side);
      if(line){
        const coords=line.keys.map(point);
        const m=L.marker(still?coords.at(-1):coords[0],{keyboard:false,zIndexOffset:1500,
          icon:L.divIcon({className:'vn-stack',html,iconSize:[w,48],iconAnchor:[w/2,24]})}).addTo(group).on('click',openUnit);
        if(!still){
          // The view follows the moving stack once it nears the edge, easing toward it; dragging the map stops the follow.
          let follow=false, free=false;
          const release=()=>{free=true;};
          map.once('dragstart',release);
          const start=performance.now(), dur=1600;
          const step=now=>{
            const t=Math.min(1,(now-start)/dur), e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
            const at=along(coords,e);
            m.setLatLng(at);
            let moving=t<1;
            // Wait while the event pan or a zoom animation is running, so the two never fight over the view.
            const busy=map._animatingZoom||map._panAnim?._inProgress;
            if(busy&&!free)moving=true;
            if(!free&&!busy){
              if(!follow && !map.getBounds().pad(-.18).contains(at))follow=true;
              if(follow){
                const c=map.latLngToContainerPoint(map.getCenter()), p=map.latLngToContainerPoint(at);
                const d=p.subtract(c);
                if(d.x*d.x+d.y*d.y>4){map.panBy(d.multiplyBy(.12),{animate:false});moving=true;}
              }
            }
            if(moving)frames.push(requestAnimationFrame(step));
            else map.off('dragstart',release);
          };
          frames.push(requestAnimationFrame(step));
          frames.release=release;
        }
      }else{
        L.marker(current.coords,{keyboard:false,zIndexOffset:1400,
          icon:L.divIcon({className:'vn-stack',html,iconSize:[w,48],iconAnchor:[w/2,row%2?-(40+(row>>1)*52):48+22+(row>>1)*52]})}).addTo(group).on('click',openUnit);
        row++;
      }
    });
    return ()=>{frames.forEach(cancelAnimationFrame);if(frames.release)map.off('dragstart',frames.release);map.removeLayer(group);};
  },[current,counters,large]);
  // Reframe only when asked (Țara / Detaliu). Changing the event keeps the reader's zoom and pans only if the event is out of view.
  useEffect(()=>{
    if(!reset)return;
    const map=mapRef.current, c=curRef.current;
    map.invalidateSize();
    map.fitBounds(overview?whole:[c.coords,...movement(c)],{padding:overview?[20,22]:[54,58],maxZoom:overview?7:11});
  },[reset]);
  useEffect(()=>{
    const map=mapRef.current, area=L.latLngBounds([current.coords,...movement(current)]);
    if(!map.getBounds().pad(-.12).contains(area))map.panTo(area.getCenter());
  },[current]);
  useEffect(()=>{mapRef.current.invalidateSize({pan:false});},[large]);
  // South Vietnam's provinces as they stood in 1967, rebuilt from today's districts; drawn only when zoomed in, to keep the overview clean.
  useEffect(()=>{
    if(!provinces||current.year<1956)return;
    const map=mapRef.current, group=L.layerGroup();
    provinceMap.forEach(({n,at,r})=>{
      L.polygon(r,{color:'#222',weight:1.5,opacity:.85,dashArray:'3 4',fill:false,interactive:false}).addTo(group);
      L.marker(at,{interactive:false,keyboard:false,zIndexOffset:-700,icon:icon('vn-words province','<span>'+n+'</span>')}).addTo(group);
    });
    const sync=()=>{const on=map.getZoom()>=8;if(on&&!map.hasLayer(group))group.addTo(map);if(!on&&map.hasLayer(group))map.removeLayer(group);};
    sync(); map.on('zoomend',sync);
    return ()=>{map.off('zoomend',sync);map.removeLayer(group);};
  },[provinces,current.year>=1956]);
  useEffect(()=>{
    const map=mapRef.current, group=L.layerGroup().addTo(map);
    const add=(coords,opts)=>L.marker(coords,{interactive:false,keyboard:false,...opts}).addTo(group);
    if(current.id>=1 && current.id<events.length-1){
      // South Vietnam's four Corps Tactical Zones (from 1962), drawn from today's provinces, so the edges are approximate.
      if(corps && current.year>=1962)[['I','I Corps',[16.05,107.75]],['II','II Corps',[13.4,108.25]],['III','III Corps',[11.35,106.75]],['IV','IV Corps',[9.75,105.5]]].forEach(([k,label,at])=>{
        L.polygon(zones[k],{color:'#111',weight:2.2,dashArray:'8 4',opacity:.9,fill:true,fillColor:'#c98a2e',fillOpacity:.04,interactive:false}).addTo(group);
        add(at,{zIndexOffset:-600,icon:icon('vn-words corps','<span>'+label+'</span>')});
      });
      L.polyline(zones.dmz,{color:'#fff7db',weight:6,opacity:.85,interactive:false}).addTo(group);
      L.polyline(zones.dmz,{color:'#000',weight:3.5,dashArray:'10 5'}).addTo(group)
        .bindTooltip(tr("Linia de demarcație din 1954 (Bến Hải și paralela 17) · granița Nord–Sud"));
    }
    const routeLabels=[];
    if(routes)current.lines.forEach(({keys,side})=>{
      const coords=keys.map(point),color=sides[side][1];
      L.polyline(coords,{color:'#fff7db',weight:6,opacity:.8,interactive:false}).addTo(group);
      L.polyline(coords,{color,weight:3.5,dashArray:'8 5',interactive:false}).addTo(group);
      keys.forEach((key,i)=>{
        if(key!==current.key)routeLabels.push(key);
        if(!i)return;
        const a=map.project(coords[i-1]),b=map.project(coords[i]), angle=Math.atan2(b.y-a.y,b.x-a.x);
        add(map.unproject(a.add(b.subtract(a).multiplyBy(.63))),{icon:icon('vn-arrow','<span style="color:'+color+';transform:rotate('+angle+'rad)">➤</span>',22)});
      });
    });
    const dots=byYear(current.year);
    const pins=L.layerGroup().addTo(group);
    function drawPins(){
      pins.clearLayers();
      const drawn=[map.latLngToLayerPoint(current.coords)];
      dots.forEach(e=>{
        const pt=map.latLngToLayerPoint(e.coords);
        if(e.id!==current.id && drawn.some(other=>pt.distanceTo(other)<24))return;
        drawn.push(pt);
        const active=e.id===current.id;
        const marker=L.marker(e.coords,{interactive:true,keyboard:true,title:e.title,alt:e.title,zIndexOffset:active?1000:300,
          icon:icon('vn-pin '+(active?'vn-current':''),'<span>'+symbols[e.type]+'</span>',active?34:24)}).addTo(pins);
        marker.on('click',()=>pick(e));
        marker.bindTooltip(active?e.location:e.title,{permanent:active,direction:'bottom',offset:[0,active?17:9],className:'vn-tag'});
      });
    }
    const words=L.layerGroup().addTo(group);
    function drawLabels(){
      drawPins();
      words.clearLayers();
      if(!labels)return;
      const used=dots.map(e=>{
        const pt=map.latLngToContainerPoint(e.coords), main=e.id===current.id;
        return [pt.x-(main?85:14),pt.y-18,pt.x+(main?85:14),pt.y+(main?53:15)];
      });
      const draw=(pos,label,cls)=>{
        const {x,y}=map.latLngToContainerPoint(pos),w=label.length*3.6+7;
        if(used.some(([l,t,r,b])=>x+w>l&&x-w<r&&y+11>t&&y-11<b))return;
        used.push([x-w,y-11,x+w,y+11]);
        L.marker(pos,{interactive:false,keyboard:false,icon:icon('vn-words '+cls,'<span>'+label+'</span>'),zIndexOffset:-500}).addTo(words);
      };
      for(const k of new Set(routeLabels))draw(point(k),place(k),'via');
      if(map.getZoom()>=8)return;
      if(osm){
        if(current.id>=1 && current.id<events.length-1){
          draw([21.92,104.67],tr("VIETNAMUL DE NORD"),'region');
          draw([13.62,108.33],tr("VIETNAMUL DE SUD"),'region');
        }
        return;
      }
      names.forEach(([a,b,label])=>draw([a,b],label,'country'));
      if(current.id>=1 && current.id<events.length-1){
        draw([21.92,104.67],tr("VIETNAMUL DE NORD"),'region');
        draw([13.62,108.33],tr("VIETNAMUL DE SUD"),'region');
      }
      for(const k of cities)draw(point(k),place(k),'city');
    }
    drawLabels();map.on('zoomend',drawLabels);
    return ()=>{map.off('zoomend',drawLabels);map.removeLayer(group);};
  },[current,routes,labels,overview,large,osm,corps]);
  return <div className="vn-map" ref={box} aria-label={tr("Harta Vietnamului. Folosește rotița mouse-ului pentru zoom în jurul cursorului sau două degete pe ecran.")} />;
}

// Profile of a division, brigade or regiment, with every event of the atlas in which it appears.
function UnitCard({p, current, pick}) {
  const seen=events.filter(v=>v.units.some(u=>p.match.test(u.name)));
  return <div className="vn-card">
    <h4>{p.name}{p.nick&&<small> · {p.nick}</small>}</h4>
    <dl>
      <dt>{p.side==='N'?tr("Formare"):tr("Sosire")}</dt><dd>{p.arrived}</dd>
      {p.left!=='—'&&<><dt>{p.side==='N'?tr("Sfârșit"):tr("Plecare")}</dt><dd>{p.left}</dd></>}
      <dt>{tr("Baze și zone")}</dt><dd>{p.bases.join(' · ')}</dd>
    </dl>
    <p>{p.story}</p>
    <h5>{tr("În atlas ·")} {seen.length}</h5>
    <div className="vn-card-list">{seen.map(v=><button key={v.id} disabled={v.id===current.id} onClick={()=>pick(v)}><small>{v.year}</small> {v.title}</button>)}</div>
  </div>;
}

export default function Vietnam({back,theme,onTheme}) {
  const [id,setId]=useState(0),[running,play]=useState(false),[speed,rate]=useState(6);
  const [overview,setOverview]=useState(false),[routes,toggleRoutes]=useState(true),[labels,toggleLabels]=useState(true),[osm,toggleOsm]=useState(true),[counters,toggleCounters]=useState(true),[corps,toggleCorps]=useState(true),[provinces,toggleProvinces]=useState(true);
  const [large,expand]=useState(false),[reset,recenter]=useState(0),[unit,openUnit]=useState(null);
  const [q,query]=useState(''),[type,filter]=useState(''),[side,choose]=useState('');
  const e=events[id], year=e.year, phase=phases.filter(p=>p[0]<=year).at(-1)[1];
  const searching=!!(q||type||side);
  const matches=events.filter(v=>(!type||v.type===type)&&(!side||v.units.some(u=>u.side===side))&&
    norm([v.year,v.location,v.title,v.story,...v.units.map(u=>u.name)].join(' ')).includes(norm(q.trim())));
  const list=searching?matches:byYear(year);
  const seq=searching?matches:events;
  const idx=seq.indexOf(e);
  const pick=v=>{if(v){setId(v.id);play(false);}};
  const clear=()=>{query('');filter('');choose('');play(false);};
  const goYear=y=>{clear();pick(byYear(y)[0]);};
  const next=idx<0?seq[0]:seq[idx+1];
  const active=useRef(null),tick=useRef(null),info=useRef(null);
  useEffect(()=>{info.current.scrollTop=0;openUnit(null);},[id]);
  const showUnit=name=>{openUnit(name);requestAnimationFrame(()=>info.current?.querySelector('.vn-unit.open')?.scrollIntoView({block:'nearest',behavior:'smooth'}));};
  useEffect(()=>{
    if(!running)return;
    if(!next){play(false);return;}
    const timer=setTimeout(()=>setId(next.id),speed*1000);
    return ()=>clearTimeout(timer);
  },[running,id,speed,next]);
  useEffect(()=>{
    for(const ref of [active,tick]){
      const el=ref.current;if(!el)continue;
      const parent=el.parentElement;
      if(ref===tick)parent.scrollLeft=el.offsetLeft-parent.clientWidth/2+el.clientWidth/2;
      else parent.scrollTop=el.offsetTop-parent.clientHeight/2+el.clientHeight/2;
    }
  },[id,searching]);
  const fromList=v=>{
    pick(v);
    info.current.scrollTop=0;
    if(window.innerWidth<=900)boxTop.current.scrollIntoView({block:'start'});
  };
  const boxTop=useRef(null),find=useRef(null);
  const showList=()=>{
    play(false);
    find.current.scrollIntoView({block:'center'});
    find.current.focus({preventScroll:true});
  };
  const focus=()=>{setOverview(false);recenter(n=>n+1)};
  return <main className="vn" lang={language}>
    <header className="vn-head">
      <button onClick={back}><ArrowLeft size={16}/> Kino Loy</button>
      <span>03 &nbsp; / &nbsp; History, Books &amp; Maps</span>
      <button aria-label={tr("Schimbă tema")} onClick={onTheme}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
    </header>
    <div className="vn-heading">
      <h1>Vietnam <em>1954–1975</em></h1>
      <span>{tr("Atlas istoric /")}   {events.length} {tr("repere")}</span>
    </div>
    <section ref={boxTop} className="vn-time" aria-label={tr("Cronologie interactivă")}>
      <div className="vn-controls">
        <button disabled={idx<=0} onClick={()=>pick(seq[idx-1])} aria-label={tr("Evenimentul anterior")}><ChevronLeft size={18}/></button>
        <button className="vn-play" disabled={seq.length<2 && idx===0 || !seq.length} onClick={()=>{
          if(!running&&(!next||idx<0))setId(seq[0].id);
          play(!running);
        }}>{running?<Pause size={15}/>:<Play size={15}/>} {running?tr("Pauză"):tr("Redă")}</button>
        <button disabled={!next} onClick={()=>pick(next)} aria-label={tr("Evenimentul următor")}><ChevronRight size={18}/></button>
        <select aria-label={tr("Durata unui reper")} value={speed} onChange={ev=>rate(Number(ev.target.value))}>
          {[3,6,12,20].map(v=><option key={v} value={v}>{v} s</option>)}
        </select>
        <b>{year}</b><span>{phase}</span><button className="vn-jump" onClick={showList} aria-label={tr("Caută și afișează lista de repere")}><Search size={15}/><span>{tr("Repere")}</span></button>
        <small>{idx<0?'–':pad(idx+1)} / {pad(seq.length)}</small>
      </div>
      <div className="vn-years">
        {years.map(y=><button key={y} ref={y===year?tick:null} aria-pressed={year===y} onClick={()=>goYear(y)}
          title={byYear(y).length+" " + tr("repere")}>{y}<i style={{width:Math.min(85,10*byYear(y).length)+'%'}}/></button>)}
      </div>
      <input type="range" min="0" max={years.length*100} aria-label={tr("Parcurge toate evenimentele")} aria-valuetext={year+' '+e.title}
        value={slot(e)} onChange={ev=>{const v=fromSlot(Number(ev.target.value));if(v.id!==id){clear();pick(v)}}} />
    </section>
    <div className={'vn-layout'+(large?' vn-wide':'')}>
      <section className="vn-cart">
        <AtlasMap {...{current:e,pick,overview,routes,labels,large,reset,osm,counters,corps,provinces,onUnit:showUnit}}/>
        <div className="vn-tools">
          <button title={tr("Arată toată țara")} aria-pressed={overview} onClick={()=>{setOverview(true);recenter(n=>n+1)}}><Map size={15}/>{tr("Toată harta")}</button>
          <button title={tr("Mărește pe reperul selectat")} aria-pressed={!overview} onClick={focus}><LocateFixed size={15}/>{tr("Zoom pe reper")}</button>
          <button aria-label={tr("Extinde harta")} aria-pressed={large} onClick={()=>expand(!large)}>{large?<Minimize size={16}/>:<Maximize size={16}/>}</button>
        </div>
        <div className="vn-layers">
          <label title={tr("Cele patru Corps Tactical Zones ale Vietnamului de Sud, din 1962")}><input type="checkbox" checked={corps} onChange={()=>toggleCorps(!corps)}/> Corps</label>
          <label title={tr("Provinciile Vietnamului de Sud în 1967; apar când te apropii (zoom mare)")}><input type="checkbox" checked={provinces} onChange={()=>toggleProvinces(!provinces)}/> {tr("Provincii")}</label>
          <label title={tr("Unitățile reperului ca piese de wargame, cu simboluri NATO")}><input type="checkbox" checked={counters} onChange={()=>toggleCounters(!counters)}/> {tr("Countere")}</label>
          <label><input type="checkbox" checked={routes} onChange={()=>toggleRoutes(!routes)}/> {tr("Direcții")}</label>
          <label><input type="checkbox" checked={labels} onChange={()=>toggleLabels(!labels)}/> {tr("Etichete istorice")}</label>
          <label title={tr("Hartă detaliată OpenStreetMap: drumuri, râuri și localități de azi")}><input type="checkbox" checked={osm} onChange={()=>toggleOsm(!osm)}/> OpenStreetMap</label>
        </div>
        <div className="vn-key">{Object.entries(types).map(([k,v])=><span key={k}><b>{symbols[k]}</b> {v}</span>)}</div>
      </section>
      <aside className="vn-info" ref={info}>
        <article className="vn-story" aria-live="polite">
          <div className="vn-meta">{e.date} · {year} &nbsp; / &nbsp; {types[e.type]}</div>
          <h2>{e.title}</h2>
          <button className="vn-place" onClick={()=>{focus();if(window.innerWidth<=900)boxTop.current.scrollIntoView()}}><LocateFixed size={15}/> {e.location}</button>
          <p>{e.story}</p>
          <h3>{tr("Formațiuni și actori")}</h3>
          {e.units.map(u=>{
            const ps=profilesFor(u.name), open=unit===u.name, tag=<i style={{background:sides[u.side][1]}} title={sides[u.side][0]}>{({S:'SV',N:'N',U:'US',V:'ANZ',F:'FR',D:'•'})[u.side]}</i>;
            return <div key={u.name}>
              {ps.length?<button className={'vn-unit'+(open?' open':'')} aria-expanded={open} onClick={()=>openUnit(open?null:u.name)}>{tag}<span>{u.name}</span><small>{open?tr("ascunde"):tr("istoric")}</small></button>
                :<div className="vn-unit">{tag}{u.name}</div>}
              {open&&ps.map(p=><UnitCard key={p.id} p={p} current={e} pick={pick}/>)}
            </div>;})}
          {!!e.lines.length&&<div className="vn-paths">{e.lines.map(({keys,side},i)=><div key={i}><b style={{background:sides[side][1]}}/> {keys.map(place).join(' → ')}</div>)}</div>}
          <div className="vn-links"><BookOpen size={15}/>{e.refs.map(k=><a key={k} href={sources[k][1]} target="_blank" rel="noreferrer">{sources[k][0]} ↗</a>)}</div>
        </article>
        <section className="vn-results">
          <div className="vn-find"><Search size={16}/><input ref={find} aria-label={tr("Caută în cronologie")} placeholder={tr("Caută locuri, unități, operațiuni…")} value={q} onChange={ev=>{query(ev.target.value);play(false)}}/>{searching&&<button aria-label={tr("Șterge filtrele")} onClick={clear}><X size={14}/></button>}</div>
          <div className="vn-selects">
            <select aria-label={tr("Tip de eveniment")} value={type} onChange={ev=>{filter(ev.target.value);play(false)}}><option value="">{tr("Toate tipurile")}</option>{Object.entries(types).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
            <select aria-label={tr("Forțe")} value={side} onChange={ev=>{choose(ev.target.value);play(false)}}><option value="">{tr("Toate forțele")}</option>{Object.entries(sides).map(([k,v])=><option key={k} value={k}>{v[0]}</option>)}</select>
          </div>
          <h3>{searching?tr("Rezultate din 1954–1975"):tr("Repere din") + " "+year} · {list.length}</h3>
          <div className="vn-list">{!list.length&&<p>{tr("Nu am găsit repere. Încearcă alt nume sau șterge filtrele.")}</p>}
            {list.map(v=><button key={v.id} ref={id===v.id?active:null} aria-pressed={v.id===id} onClick={()=>fromList(v)}>
              <span>{symbols[v.type]}</span><div><small>{v.date} · {v.year}</small>{v.title}</div></button>)}</div>
        </section>
      </aside>
    </div>
    <footer>
      <p>{tr("Folosește rotița pentru a mări zona de sub cursor sau două degete pe ecran. Stratul OpenStreetMap arată drumurile, apele și localitățile de azi, cu tot mai multe detalii pe măsură ce te apropii; debifează-l pentru harta de relief. Pozițiile istorice sunt aproximative chiar și la zoom mare. Simbolul portocaliu indică selecția, iar liniile punctate sugerează direcții de deplasare. Pentru repere suprapuse, folosește lista anului.")}</p>
      <details><summary>{tr("Despre hartă, simboluri și surse")}</summary>
        <p><b>{tr("Despre sursă.")}</b> {tr("Reperele marcate „Boonierat” rezumă, în română, cronologiile lui Stéphane „Boonierat” Moutin-Luyat: firul „40 Years Today – Vietnam War Timeline”, început în 2005 pe forumul Armchair General, și volumele")} <i>Vietnam Combat Operations</i> {tr("(2009), cronologia operațiunilor aliate pe care a construit seria de scenarii cu același nume pentru The Operational Art of War III și IV. Textul lui nu este reprodus; fiecare reper trimite la sursă.")}</p>
        <p>{tr("Selecție de evenimente documentate, nu un inventar zilnic al tuturor efectivelor. Punctele marchează locuri sau regiuni de referință. O unitate menționată la o bătălie nu este presupusă prezentă acolo tot anul. Indicatoarele sunt convenții grafice ale atlasului.")}</p>
        <p>{tr("Counterele urmează convenția NATO: deasupra mărimea (XX divizie, X brigadă, III regiment, II batalion, I companie, XXX corp), în chenar arma (╳ infanterie, oval blindate, arc aeropurtate, val infanterie marină, punct artilerie, G gherilă, HQ comandament), dedesubt numărul unității. Mărimea și arma sunt deduse din numele unităților și pot fi aproximative.")}</p>
        <p>{tr("N = armata nord-vietnameză, Việt Minh sau forțele comuniste din Sud, în funcție de perioadă. SV = forțele sud-vietnameze. US = SUA. ANZ = Australia și Noua Zeelandă. FR = Uniunea Franceză. Punctul desemnează alți actori.")}</p>
        <p>{tr("Relief și hidrografie moderne, pentru orientare. Contururile geografice nu descriu controlul teritoriului. Linia neagră groasă este demarcația din 1954 dintre Nord și Sud: râul Bến Hải, apoi paralela 17 până la granița cu Laosul. Din 1962, Sudul apare împărțit în cele patru Corps Tactical Zones (I–IV Corps); limitele lor sunt trasate după provinciile de azi, deci aproximativ. Când te apropii, linia punctată subțire arată cele 44 de provincii ale Sudului din 1967 (Kontum, Pleiku, Quảng Tín, Bình Long, Hậu Nghĩa…), reconstituite din districtele de azi (GADM 4.1); granițele sunt aproximative. Denumirile și datele unor operațiuni variază între surse.")}</p>
        <p>{tr("Cartografie realizată cu")} <a href="https://leafletjs.com/">Leaflet</a>, <a href="https://www.naturalearthdata.com/">Natural Earth</a> {tr("și")} <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles · Mapzen</a>{tr(", date de altitudine SRTM.")} <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">{tr("Surse și atribuiri")}</a>.</p>
        <div className="vn-links">{Object.entries(sources).map(([k,[label,url]])=><a target="_blank" rel="noreferrer" key={k} href={url}>{label} ↗</a>)}</div>
      </details>
    </footer>
  </main>;
}
