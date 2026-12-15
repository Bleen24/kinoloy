import {writeFileSync} from 'node:fs'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
for(const type of ['knarr','clipper','liner','cargo']){
 for(const plan of [false,true]){
 const ink=plan?'#d3eef0':'#112e38', paper=plan?'#103650':'#ecd6a7'
 const pale=plan?paper:'#fff4d6', red=plan?paper:'#b95634', dark=plan?paper:ink
 const kn=type==='knarr', clip=type==='clipper', liner=type==='liner'
 const hull=kn?'M60 168 Q95 268 165 268 H440 Q510 266 540 168 Q510 235 300 230 Q90 235 60 168Z':
 'M45 218 Q260 236 555 210 L522 259 Q508 273 470 273 H110 Q70 270 45 218Z'
 let ship=''
 if(kn){
 ship=path('M110 218 L287 41 L485 218 M287 230V32 M142 56H410 M150 57L95 210 M402 57L496 211')
 ship+=repeat(9,i=>path(`M${151+i*28} 58 h28 q-29 65 0 128 h-28 q-29 -63 0 -128`,i%2?pale:red))
 ship+=path('M231 186L205 225 M368 186L405 225')
 }else if(clip){
 ship=path('M495 224 L593 176 M15 195 L130 65 L273 24 L416 52 L590 177 M125 62L60 220 M273 24L140 226 M416 52L300 226')
 for(const [x,y] of [[130,65],[273,24],[416,52]]){
 ship+=path(`M${x} 228V${y-8} l-36 5 36 4 M${x} ${y} L${x+62} 221 M${x} ${y} L${x-50} 224`)
 let top=y+9
 for(let j=0;j<4;j++){
 const h=(204-y)/10*(j+1),w=30+j*10
 ship+=path(`M${x-w} ${top} h${2*w} q-15 ${h/2} 7 ${h} q-${w+7} -13 -${2*w+14} 0 q18 -${h/2} 7 -${h}Z`,pale)
 top+=h+2
 }
 }
 ship+=path('M475 193L428 70L565 179Q514 177 475 193Z M25 203 L91 115 L72 200Z',pale)
 }else if(liner){
 ship+=path('M92 232L110 103 L205 170 M460 168L492 104L511 222 M110 103H492')
 ship+=path('M259 182l-12 -63h49l12 63z',red)+path('M247 119h49l3 13h-49Z',dark)
 ship+=repeat(4,i=>box(180-i*34,165+i*16,214+i*63,16,pale)+repeat(16+i*4,j=>box(185-i*34+j*13,170+i*16,6,5,dark)))
 }else{
 ship=box(86,121,63,106,pale)+box(73,119,90,18,pale)+box(105,88,21,31,red)+path('M133 120V62 M121 76H145')
 ship+=repeat(8,i=>box(81+i*10,125,5,5,dark))
 ship+=repeat(7,i=>repeat(i===6?3:4,j=>box(159+52*i,208-23*j,51,22,plan?paper:[red,'#567b80','#bf903d'][(i+j)%3])+repeat(6,k=>path(`M${165+52*i+k*7} ${211-23*j}v16`))))
 }
 ship+=path(hull,kn?red:liner?pale:dark)
 ship+=`<g stroke="${plan?ink:'#e3ae70'}">`+path(kn?'M94 219Q300 286 506 219 M110 241Q300 285 490 241':'M65 248Q300 262 526 241')+'</g>'
 const grid=repeat(30,i=>path(`M${i*20} 0v500 M0 ${i*20}h600`))
 const sea=repeat(50,i=>path(`M${(i*83)%600-40} ${275+i%8*6}h${20+i%6*10}`))
 const outline=kn?'M60 363 Q300 265 540 363 Q300 461 60 363Z':
   clip?'M45 363 Q115 285 555 363 Q115 441 45 363Z':
   'M45 363 Q45 321 125 321 H405 Q489 321 555 363 Q489 405 405 405 H125 Q45 405 45 363Z'
 const deck=kn?box(195,330,210,66,paper)+box(280,354,18,18,ink):
   clip?[130,273,416].map(x=>box(x-5,357,10,12,ink)+path(`M${x} 330v66`)).join(''):
   liner?box(150,334,290,58,paper)+box(194,344,195,38,paper)+box(250,349,45,28,ink):
   box(97,334,50,58,paper)+repeat(6,i=>repeat(4,j=>box(160+i*49,331+j*16,46,14,paper)))
 const overhead=path(outline,paper)+deck+path('M20 363H580')
 const section=path(kn?'M240 435Q248 484 300 487Q352 484 360 435Z':'M240 435L250 471Q255 488 300 488Q345 488 350 471L360 435Z',paper)+path('M300 421V498 M222 454H378')
 const art=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ${plan?510:320}" stroke="${ink}" stroke-width="1.45" stroke-linejoin="round">
 ${box(0,0,600,520,paper)}
 <g opacity=".12" stroke-width=".6">${grid}</g>
 ${plan?'':'<circle cx="408" cy="147" r="115" fill="#df8953" stroke="none"/>'+box(0,268,600,55,'#39747b')}
 ${ship}
 ${plan?overhead+section+'<g stroke="none" fill="#d3eef0" font-family="monospace" font-size="12"><text x="20" y="24">01 / PROFIL</text><text x="20" y="308">02 / PUNTE</text><text x="20" y="450">03 / SECȚIUNE</text><text x="452" y="488">FĂRĂ SCARĂ</text></g>':'<g stroke="#ffe8b7" opacity=".65">'+sea+'</g>'}
 </svg>`
 writeFileSync(`public/navigatie/${type}${plan?'-plan':''}.svg`,art)
 }
}
