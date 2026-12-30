'use strict'
const $=id=>document.getElementById(id),{fleet,runs,gps}=window.mp27
const scenes=[['regional39','regional','indore'],['hero','maikalBus','maikal'],['town','vindhya','fort'],['day','chambal','maikal'],['sun','falcon','maikal']]
// A new player starts with Thikri to Indore in the 44-seat Siddhivinayak.
const first39=()=>mode==='gps'?0:Math.max(0,runs.findIndex(r=>r[0]==='indore'))
let shot=0,index=fleet.findIndex(v=>v.id==='regional'),selected=Math.max(0,runs.findIndex(r=>r[0]==='indore')),mode='passenger'
const set=(id,t)=>$(id).textContent=t
const coachName=v=>v.name+(v.id==='volvo'?' 9600':v.id==='regional23'?' 2+3':v.id==='regional'?' 2+2':'')
const url=(v,route,kind='line')=>'game/?'+new URLSearchParams({coach:v.id,[kind]:route})
function switchShot(d){
 shot=(shot+d+scenes.length)%scenes.length
 const [image,id,line]=scenes[shot],v=fleet.find(x=>x.id===id)
 index=fleet.indexOf(v)
 $('coach').value=v.id
 $('art').src='media/'+image+'.webp'
 set('leg',runs.find(x=>x[0]===line)[1])
 $('pick').firstChild.nodeValue=v.name+' · '+v.type+(v.id==='regional'?' · 44 seats':'')+' '
 $('play').href=url(v,line)
}
$('prev').onclick=()=>switchShot(-1)
$('next').onclick=()=>switchShot(1)
$('pick').onclick=()=>$('play').click()
function show(id){
 const other=document.querySelector('dialog[open]')
 if(other)other.close()
 if(id==='roads'){
  if(document.querySelector('.plan').hidden)$('filter').value=''
  filter()
 }
 $(id).showModal()
 $(id).scrollTop=0
 if(id==='showroom')selectCoach(index)
 if(id==='roads')revealSelection33()
 if(id==='reel'){
  const reel=$('reel').querySelector('video')
  reel.poster='media/lead.webp';reel.play().catch(()=>{})
 }
}
for(const b of document.querySelectorAll('[data-open]'))b.onclick=()=>show(b.dataset.open)
for(const d of document.querySelectorAll('dialog')){
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
 d.onclose=()=>d.querySelector('video')?.pause()
}
function selectCoach(i){
 index=(i+fleet.length)%fleet.length
 const v=fleet[index]
 $('vehicle').src='media/'+v.id+'.webp';$('vehicle').alt=coachName(v)
 set('model',coachName(v))
 set('number',String(index+1).padStart(2,'0')+' / 10   ·   '+v.finish)
 set('detail',v.type+'   ·   '+v.capacity+(v.bed?' berths':' seats')+'   ·   '+v.length+' m   ·   '+v.axles+' axles')
 $('coach').value=v.id
 for(const [k,b]of [...$('fleet').children].entries()){
  if(!b.firstChild.src)b.firstChild.src='media/'+fleet[k].id+'.webp'
  b.setAttribute('aria-pressed',String(k===index))
 }
 revealSelection33()
}
function revealSelection33(){
 // Move only the strip or list. An ancestor scroll can hide the bus or the close button.
 if($('showroom').open){
  const rail=$('fleet'),item=rail.children[index]
  if(!rail.clientWidth||!item)return
  rail.scrollLeft+=item.getBoundingClientRect().left-rail.getBoundingClientRect().left+(item.offsetWidth-rail.clientWidth)/2
 }
 if($('roads').open){
  const list=$('list'),row=list.querySelector('[aria-pressed="true"]')
  if(!row)return
  const rect=row.getBoundingClientRect(),host=list.getBoundingClientRect()
  if(rect.top<host.top||rect.bottom>host.bottom)list.scrollTop+=rect.top-host.top
 }
}
window.addEventListener('resize',revealSelection33)
for(const [i,v]of fleet.entries()){
 const el=document.createElement('button'),img=new Image()
 el.append(img);img.alt=coachName(v);el.onclick=()=>selectCoach(i)
 $('fleet').append(el)
 $('coach').add(new Option(coachName(v)+' · '+v.type,v.id))
}
$('coach').value=fleet[index].id
$('backCoach').onclick=()=>selectCoach(index-1)
$('nextCoach').onclick=()=>selectCoach(index+1)
$('showroom').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();selectCoach(index+(e.key==='ArrowRight'?1:-1))}}
$('take').onclick=()=>show('roads')
$('coach').onchange=()=>{index=$('coach').selectedIndex;plan(selected)}
function plan(i){
 selected=i
 $('tripURL').hidden=true;set('share','Copy route link')
 const isGPS=mode==='gps',row=(isGPS?gps:runs)[i]
 if(!row)return
 for(const b of $('list').children)b.setAttribute('aria-pressed',String(b.dataset.i===String(i)))
 set('trip',row[1]);set('roadname',isGPS?'GPS · Free drive':row[2]+' · Passenger service')
 set('length',isGPS?row[2].toFixed(1)+' km · map scale':row[4]+' km · '+(row[4]/10).toFixed(2)+' km at the wheel'+(row[6]?' · ₹'+row[6]+' ticket':''))
 $('calls').replaceChildren()
 for(const stop of isGPS?row[1].split(' → '):row[3]){
  const el=document.createElement('li');el.textContent=stop;$('calls').append(el)
 }
 set('directions',isGPS?'Choose Follow GPS in the game to load this map. Passenger bookings are off.':'Select Start service in the depot. For career earnings, take a duty from the roster.')
 $('depart').firstChild.nodeValue=isGPS?'Open GPS route ':'Open depot '
 $('depart').href=url(fleet[index],row[0],isGPS?'gps':'line')
}
function filter(){
 const q=$('filter').value.trim().toLowerCase(),isGPS=mode==='gps',matches=[]
 $('list').replaceChildren()
 for(const [i,row]of(isGPS?gps:runs).entries()){
  if(![row[1],row[2],...(row[3]||[])].join(' ').toLowerCase().includes(q))continue
  matches.push(i)
  const b=document.createElement('button'),sub=document.createElement('small')
  b.textContent=row[1];b.dataset.i=i;sub.textContent=isGPS?row[2].toFixed(1)+' km':row[2]+' · '+row[4]+' km'
  b.append(sub);b.onclick=()=>{plan(i);if(matchMedia('(max-width:740px) and (orientation:portrait)').matches)$('trip').scrollIntoView({block:'start'})}
  $('list').append(b)
 }
 document.querySelector('.plan').hidden=!matches.length
 if(!matches.length)set('list','No matching routes. Try a different stop or city.')
 else {plan(matches.includes(selected)?selected:matches[0]);revealSelection33()}
}
for(const type of ['passenger','gps'])$(type).onclick=()=>{
 mode=type;selected=first39();$('filter').value=''
 for(const b of ['passenger','gps'])$(b).setAttribute('aria-pressed',String(type===b))
 filter()
}
$('filter').oninput=filter
$('gpsStat').onclick=()=>{$('gps').click();show('roads')}
$('share').onclick=async()=>{
 const address=$('depart').href
 try{
  await navigator.clipboard.writeText(address)
  if(address===$('depart').href)set('share','Link copied')
 }catch{
  const target=$('tripURL')
  if(address!==$('depart').href)return
  target.value=address;target.hidden=false;target.focus();target.select()
  set('share','Select link')
 }
}

// Phones: one tap on Play opens the game sideways in full screen. A page loses
// full screen when it is left, so the game opens inside this one.
const inApp40=/^appassets\./.test(location.hostname)||!!window.mpBusAndroidLink
const apple40=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1
// A phone asked for the desktop site calls itself a computer, but its screen is
// still small and made for fingers. The game tells phones the same way.
const touch41=matchMedia('(pointer:coarse)').matches&&!/Windows/.test(navigator.userAgent)&&Math.min(screen.width,screen.height,innerWidth,innerHeight)<=1100
const phone40=!inApp40&&(/Android/i.test(navigator.userAgent)||apple40||!!navigator.userAgentData?.mobile||touch41)
// The game says so itself, for browsers that keep no storage.
const wide41=()=>{if('upright41' in window)return !window.upright41;try{return localStorage.getItem('mp40.screen')!=='upright'}catch{return true}}
// Some browsers never turn the screen for a page, every iPhone among them.
// Then this page turns the picture, so the game is sideways all the same. The
// others get a moment to turn by themselves. The game calls this too, when its
// screen setting changes.
let wait41=0
function fit41(now){
 clearTimeout(wait41)
 const frame=document.getElementById('stage40')
 if(!frame)return
 const turn=innerHeight>innerWidth&&wide41()
 // The desktop site is laid out for a screen two or three times as wide, which
 // leaves the pedals too small for a thumb. Show the game at phone size.
 const zoom=Math.min(innerWidth,innerHeight)/Math.min(screen.width,screen.height)
 frame.style.setProperty('--zoom41',zoom>1.3&&zoom<5?zoom.toFixed(3):1)
 frame.classList.toggle('zoomed41',zoom>1.3&&zoom<5)
 if(turn&&now!==true&&screen.orientation?.lock)wait41=setTimeout(fit41,900,true)
 else{
  frame.classList.toggle('turned41',turn)
  // The game scrolls its lists the other way across the glass then.
  frame.contentDocument?.documentElement.classList.toggle('turned41',turn)
 }
}
addEventListener('resize',fit41)
function stage40(href,tapped=true,again=false){
 const root=document.documentElement,ask=root.requestFullscreen||root.webkitRequestFullscreen
 if(ask&&tapped)Promise.resolve(ask.call(root,{navigationUI:'hide'})).then(()=>screen.orientation?.lock?.(wide41()?'landscape':'portrait')).catch(()=>{})
 const frame=document.createElement('iframe')
 frame.id='stage40';frame.title='MP Bus Simulator 2027'
 frame.allow='fullscreen; autoplay; gamepad; picture-in-picture; clipboard-write; encrypted-media; screen-wake-lock'
 frame.src=href
 frame.onload=()=>{frame.contentWindow.focus();fit41()}
 document.querySelector('dialog[open]')?.close()
 // The address is the game's own, so a refresh or a shared link opens it, and
 // Back returns to this page.
 for(const link of document.querySelectorAll('link[rel=icon],link[rel=manifest]'))link.href=link.href
 history[again?'replaceState':'pushState']({stage40:true},'',href)
 document.body.classList.add('playing40')
 document.body.append(frame)
 fit41()
}
document.addEventListener('click',e=>{
 const link=e.target.closest?.('a[href^="game/"],a#play,a#depart')
 if(!phone40||!link||e.defaultPrevented||e.ctrlKey||e.metaKey||document.getElementById('stage40'))return
 e.preventDefault()
 stage40(link.href)
})
// Leaving through a real page load lets the game save first, and Forward then
// opens the game itself.
window.addEventListener('popstate',()=>{if($('stage40')||history.state?.stage40)location.reload()})
if(phone40)set('playWord40','Play on web')
// The release script puts the newest app beside the page, with this note.
if(inApp40){document.body.classList.remove('two40');$('getApp40').hidden=true}
else fetch('download/app.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(app=>{
 if(!app?.bytes)return
 for(const el of document.querySelectorAll('[data-size40]'))el.textContent='Free for Android · '+Math.round(app.bytes/1e6)+' MB'
}).catch(()=>{})
// Android: the download starts and the steps open. Elsewhere the file is of no
// use where it lands, so show how to get it onto a phone.
const android41=phone40&&!apple40
$('scan41').hidden=phone40
$('apple41').hidden=!apple40
for(const el of document.querySelectorAll('.steps40,.steps40+p,#again40'))el.hidden=apple40
if(!phone40){
 set('againWord41','Download to this computer')
 set('begun40','Your download has started. When it finishes, copy the file to your Android phone and follow these steps there.')
}
$('getApp40').addEventListener('click',e=>{
 if(android41)$('begun40').hidden=false
 else e.preventDefault()
 show('install')
})
$('again40').addEventListener('click',()=>{$('begun40').hidden=false})
// Saves belong to one web address. Tell players of the old one, once the new one answers.
if(location.hostname==='mpbussimulator2027.netlify.app'){
 const probe=new Image()
 probe.onload=()=>{$('moved40').hidden=false}
 probe.src='https://mpbussimulator.com/icon.svg'
}
// A game opened by its own address on an upright phone comes here to be turned.
// Last, because the address changes and the links above are relative to it.
const asked41=new URLSearchParams(location.search),go41=asked41.get('go')
if(go41!==null&&!inApp40){
 const again=asked41.has('again'),href=new URL('game/?'+go41.replace(/^\?/,''),location.href).href
 if(!again)history.replaceState(null,'','./')
 stage40(href,false,again)
}
