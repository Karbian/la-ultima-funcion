'use strict'
const $=x=>document.querySelector(x), stage=$('#stage'), bar=$('#bar'), modal=$('#modal'), world=$('#world')
const paths={
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
 full:'M4 9V4h5M15 4h5v5m0 6v5h-5m-6 0H4v-5',
 exit:'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4',
 close:'M5 5l14 14M5 19 19 5',
 book:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 menu:'M3 6h18M3 12h18M3 18h18',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 lock:'M5 10h14v10H5z M8 10V7a4 4 0 0 1 8 0v3',
 clue:'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zM15.5 15.5l6 6',
 tick:'M4 12l5 5L20 6',
 play:'M6 4l13 8-13 8z',
 people:'M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 20c0-8 14-8 14 0M17 5q5 3 0 6m1 3q4 1 4 5M7 5q-5 3 0 6m-1 3q-4 1-4 5',
 reel:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 22h11 M12 5.5a1.7 1.7 0 1 0 .01 0M12 15a1.7 1.7 0 1 0 .01 0M7 10a1.7 1.7 0 1 0 .01 0M17 10a1.7 1.7 0 1 0 .01 0',
 chat:'M3 4h18v13H10l-6 4v-4H3z',
 file:'M3 6h7l2 2h9v12H3zM3 11h18'
}
function ic(n){return '<svg width="22" height="22" viewBox="0 0 24 24" fill="'+(n==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
function b(action,label,cls='',icon='',title=''){return '<button type="button" data-a="'+action+'" class="'+cls+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+(icon?ic(icon):'')+label+'</button>'}
function compact(a,i,t){return b(a,'','icon',i,t)}
const key='rialto-1958-1'
const fresh=()=>({seen:[[],[],[]],page:'intro',step:0,id:0,reply:-1})
let data={ends:[],save:null},audioOn=false,ctx,vol,noise
try{let obj=JSON.parse(localStorage.getItem(key));if(obj?.ends)data=obj}catch{}
let g=data.save||fresh(),home=true,layer='',page='',rainOn=true
const keep=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{}}
function save(){data.save=g;keep()}
function done(i){return g.seen[i].some(n=>n>=2&&n<=5)}
function count(){return cast.filter((_,i)=>done(i)).length}
function response(i,n){
 const p=cast[i]
 if(n===6)return p.extra
 if(i===1){
  const order=g.seen[i]
  if(n===0&&order.includes(4)&&order.indexOf(4)<order.indexOf(0))return 'Aquí, vigilando el empalme. En el parte escribí que hice el cambio a mano para evitar una multa. Estaba solo, detective. Tendrá que creerme.'
  if(n===4&&(!order.includes(0)||order.indexOf(4)<order.indexOf(0)))return 'Uní los rollos en una bobina grande. El segundo proyector está averiado. Me quedé vigilando la cinta. Un empalme malo puede quemar la película en un segundo.'
  if(n===1&&order.includes(5)&&order.indexOf(5)<order.indexOf(1))return 'Hasta esta noche solo conocía su firma. Mi madre aún guarda ese recorte en el cajón de los cubiertos, con los cuchillos.'
 }
 return p.answers[n]
}
const shown=(i,n)=>g.seen[i].includes(n)
const tracker=()=>'<div class="track">Finales '+cast.map((_,i)=>'<i class="'+(data.ends.includes(i)?'got':'')+'"></i>').join('')+'<span>'+data.ends.length+'/3</span></div>'
function toolbar(){
 let t=home?'':compact('menu','menu','Menú de partida')
 if(page==='talk'||page==='accuse')t+=b('hub','Sospechosos','nav','people')
 if(page==='hub')t+='<span class="loc">Cine Rialto</span>'
 let sound=compact('audio',audioOn?'sound':'mute',audioOn?'Silenciar ambiente':'Activar sonido de lluvia')
 bar.innerHTML='<div>'+t+'</div><div>'+(['hub','talk','accuse'].includes(page)?b('notes','Cuaderno','nav','book'):'')+sound+(document.fullscreenEnabled?compact('full',document.fullscreenElement?'exit':'full',document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'):'')+'</div>'
}
function go(p,step=0){home=false;g.page=p;g.step=step;render()}
function scene(name){world.style.backgroundImage='url('+name+'.webp)';rainOn=name==='lluvia';$('#rain').hidden=!rainOn}
function render(){
 if(modal.open)modal.close()
 layer=''
 page=home?'cover':g.page
 if(!home)save()
 document.body.className=page
 toolbar()
 scene(home?'lluvia':page==='intro'?opening[g.step][0]:page==='end'?['cine','lluvia'][g.step]:'cine')
 let html=''
 if(home){
 html='<div class="covertext"><div class="eyebrow"><span></span>Novela visual</div><h1><span>La última</span><strong>Función</strong></h1><div class="coveractions">'+b(data.save?'resume':'start',data.save?'Continuar':'Iniciar caso','primary','play')+b('help','Cómo jugar','help','book')+'</div></div><div class="footer">'+tracker()+'<div class="city">Puerto Bruma <em></em> 1958</div></div>'
 }else if(page==='intro'){
 const [_,loc,title,one,two]=opening[g.step]
 html='<div class="story"><div class="eyebrow">'+loc+'</div><h2>'+title+'</h2><p>'+one+'</p><p>'+two+'</p><div class="row">'+(g.step?b('prev','Anterior','minor'):'')+b('next',g.step===2?'Interrogar':'Continuar','primary','play')+'</div></div>'
 }else if(page==='hub'||page==='accuse'){
 let acc=page==='accuse'
 html='<div class="hall"><div class="eyebrow">'+(acc?'Decisión final':'Sala principal')+'</div><h2>'+(acc?'¿A quién acusas?':'¿A quién interrogas?')+'</h2><div class="cards">'+cast.map((p,i)=>b((acc?'pick':'talk')+i,'<img alt="" src="p'+i+'.webp"><div><span>'+p.role+'</span><h3>'+p.name+'</h3>'+(acc?'':('<small>'+(done(i)?ic('tick')+' '+g.seen[i].filter(n=>n>=2&&n<=5).length+'/4 pistas':g.seen[i].length?'Sin pistas mostradas':'Sin interrogar')+'</small>'))+'</div>','card')).join('')+'</div><div class="hallfoot">'+(acc?b('hub','Seguir investigando','ghost','clue'):'<span>'+(count()===3?'Puedes seguir investigando o presentar tu acusación.':'Muestra al menos una pista a cada sospechoso. ('+count()+'/3)')+'</span>'+b('accuse','Acusar','primary '+(count()<3?'locked':''),count()<3?'lock':'file'))+'</div></div>'
 }else if(page==='talk'){
 let i=g.id,p=cast[i],r=g.reply
 let label=r<0?p.place:r<2?p.questions[r]:r<6?'Le muestras · '+clues[r-2][0]:p.follow
 let answer=r<0?p.intro:response(i,r)
 html='<div class="interview"><section class="portrait"><img src="p'+i+'.webp" alt=""><div><div class="eyebrow">'+p.role+'</div><h2>'+p.name+'</h2></div></section><section class="dialogue"><article><div class="spoken">'+(r>=2&&r<6?'<img alt="" src="c'+(r-2)+'.webp">':'')+label+'</div><p class="quote">«'+answer+'»</p></article><div class="choices">'+p.questions.map((q,x)=>b('ask'+x,q,'question',shown(i,x)?'tick':'chat')).join('')+(shown(i,[5,3,3][i])?b('ask6',p.follow,'question follow',shown(i,6)?'tick':'clue'):'')+'<div class="row">'+b('clues','Mostrar pista','primary','clue')+b('hub','Volver a la sala','minor')+'</div></div></section></div>'
 }else if(page==='end'){
 let e=endings[g.id]
 html='<div class="story"><div class="eyebrow">'+(g.step?'Epílogo  ·  '+(g.id===1?'Caso resuelto':'Caso sin resolver'):'Acusación  ·  '+cast[g.id].name)+'</div><h2>'+e[0]+'</h2>'+(g.step?'<p>'+e[3]+'</p>'+tracker()+'<div class="row">'+b('hub','Reabrir el caso','primary','file')+b('home','Portada','minor')+'</div>':'<p>'+e[1]+'</p><p>'+e[2]+'</p>'+b('epilogue','Continuar','primary','play'))+'</div>'
 }
 stage.innerHTML='<div class="frame">'+html+'</div>'
 stage.scrollTop=0
 stage.querySelector('h1,h2')?.setAttribute('tabindex','-1')
 stage.querySelector('h1,h2')?.focus({preventScroll:true})
}
function popup(title,body,kind=''){
 layer=kind
 modal.className=kind
 modal.innerHTML='<div class="modalHead"><h3 id="modalTitle">'+title+'</h3>'+compact('close','close','Cerrar')+'</div>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function notes(tab=0){
 let tabs='<div class="tabs">'+['Caso',...cast.map(p=>p.name.split(' ')[0])].map((name,x)=>b('tab'+x,name,x===tab?'active':'')).join('')+'</div>'
 let rows='<p>A las 23:17, mientras me hablaba por teléfono desde el palco seis, Julián Leal murió de un golpe en la sien. Alguien quería impedir que entregara una fotografía.</p>'
 if(tab===0)rows+=clues.map(([title,desc],n)=>'<div class="entry"><img src="c'+n+'.webp" alt=""><div><h4>'+title+'</h4><p>'+desc+'</p></div></div>').join('')
 else{
 let i=tab-1,p=cast[i]
 rows=g.seen[i].map(n=>'<div class="entry"><div><h4>'+(n<2?p.questions[n]:n===6?p.follow:clues[n-2][0])+'</h4><p>«'+response(i,n)+'»</p></div></div>').join('')||'<p>Todavía no hay declaraciones de '+p.name+'.</p>'
 rows+=b('talk'+i,'Interrogar a '+p.name.split(' ')[0],'ghost','chat')
 }
 popup('Cuaderno',tabs+rows,'notes')
}
function ask(n){g.reply=n;if(!shown(g.id,n))g.seen[g.id].push(n);go('talk')}
function act(a){
 if(a!=='audio')clickSound()
 let n=+a.slice(-1)
 if(a==='audio'){toggleSound();return}
 if(a==='full'){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});return}
 if(a==='close')return modal.close()
 if(a==='help')return popup('Cómo jugar','<p>Eres detective en Puerto Bruma. Tu misión es descubrir quién mató a Julián Leal en el cine Rialto.</p><h4>Interroga a los tres</h4><p>Elige a quién hablarle y qué preguntar. Puedes volver a la sala y cambiar de sospechoso en cualquier momento.</p><h4>Muéstrales las pistas</h4><p>Cada persona reacciona de forma distinta. Algunas respuestas abren nuevas preguntas. Consulta el cuaderno para comparar sus versiones.</p><h4>Presenta tu acusación</h4><p>Tras mostrar al menos una pista a cada persona, podrás acusar. Hay tres finales. Al terminar, puedes reabrir el caso conservando tus notas.</p>'+b('close','Entendido','primary'))
 if(a==='menu')return popup('Partida','<div class="stack">'+b('close','Continuar','primary','play')+b('help','Cómo jugar','ghost','book')+b('home','Volver a la portada','ghost')+b('restart','Reiniciar caso','minor')+'</div>')
 if(a==='restart')return popup('¿Reiniciar el caso?','<p>Se borrarán tus notas y declaraciones. Conservarás los finales descubiertos.</p><div class="row">'+b('start','Reiniciar','primary')+b('close','Cancelar','minor')+'</div>')
 if(a==='start'){g=fresh();go('intro')}
 if(a==='resume'){home=false;render()}
 if(a==='home'){home=true;render()}
 if(a==='prev')go('intro',g.step-1)
 if(a==='next')g.step===2?go('hub'):go('intro',g.step+1)
 if(a==='hub')go('hub')
 if(a.startsWith('talk')){g.id=n;g.reply=-1;go('talk')}
 if(a.startsWith('ask'))ask(n)
 if(a==='notes')notes()
 if(a.startsWith('tab'))notes(n)
 if(a==='clues')popup('Mostrar a '+cast[g.id].name.split(' ')[0],'<div class="evidence">'+clues.map(([name,desc],k)=>b('give'+k,'<img src="c'+k+'.webp" alt=""><div><h4>'+name+'</h4><p>'+desc+'</p><span>'+(shown(g.id,k+2)?'Volver a mostrar':'Mostrar pista')+'</span></div>','piece')).join('')+'</div>','collection')
 if(a.startsWith('give'))ask(n+2)
 if(a==='accuse'){
 if(count()<3)return popup('Aún faltan pistas','<p>Muestra una pista a '+cast.filter((_,i)=>!done(i)).map(p=>p.name).join(' y ')+'. Después podrás presentar tu acusación.</p>'+b('close','Seguir investigando','primary'))
 go('accuse')
 }
 if(a.startsWith('pick'))popup('¿Acusar a '+cast[n].name+'?','<p>Tu decisión determinará el final de esta historia.</p><div class="row">'+b('final'+n,'Confirmar acusación','primary')+b('close','Cancelar','minor')+'</div>')
 if(a.startsWith('final')){g.id=n;go('end')}
 if(a==='epilogue'){if(!data.ends.includes(g.id))data.ends.push(g.id);go('end',1)}
}
document.addEventListener('click',e=>{let el=e.target.closest('button');if(el)act(el.dataset.a);else if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
document.addEventListener('fullscreenchange',toolbar)
document.addEventListener('keydown',e=>{
 if(e.repeat||modal.open)return
 if(e.key==='Escape'&&!home){act(page==='talk'||page==='accuse'?'hub':'menu');return}
 if((e.key==='Enter'||e.key===' ')&&!e.target.closest('button')){
 let a=home?(data.save?'resume':'start'):page==='intro'?'next':page==='end'&&!g.step?'epilogue':''
 if(a){e.preventDefault();act(a)}
 }
})
// Rain, diffuse street noise and tactile clicks.
function toggleSound(){
 try{
 if(!ctx){
 ctx=new (window.AudioContext||window.webkitAudioContext)()
 vol=ctx.createGain();vol.gain.value=0;vol.connect(ctx.destination)
 noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
 const arr=noise.getChannelData(0)
 for(let i=0;i<arr.length;i++)arr[i]=2*Math.random()-1
 for(const [f,v,type] of [[460,.42,'lowpass'],[1850,.09,'bandpass'],[6100,.034,'highpass']]){
 let source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 source.buffer=noise;source.loop=true;filter.type=type;filter.frequency.value=f;gain.gain.value=v
 source.connect(filter).connect(gain).connect(vol);source.start(0,Math.random()*4)
 }
 }
 ctx.resume()
 audioOn=!audioOn;vol.gain.setTargetAtTime(audioOn?.52:0,ctx.currentTime,.15)
 toolbar()
 }catch{popup('Sonido','<p>Este navegador no permite reproducir el ambiente de lluvia. Puedes continuar en silencio.</p>')}
}
function clickSound(){
 if(!audioOn||!ctx)return
 const t=ctx.currentTime,src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter()
 src.buffer=noise;filter.frequency.value=1200;gain.gain.value=.32;gain.gain.exponentialRampToValueAtTime(.0001,t+.07)
 src.connect(filter).connect(gain).connect(vol);src.start(t,0,.07)
}
document.addEventListener('visibilitychange',()=>{if(ctx&&audioOn)document.hidden?ctx.suspend():ctx.resume()})
const canvas=$('#rain'),pen=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
let drops=[],then=0
function resize(){
 let w=canvas.width=innerWidth,h=canvas.height=innerHeight
 drops=Array.from({length:Math.min(460,w*h/3100)},()=>[Math.random()*w,Math.random()*h,.2+Math.random()*.8])
}
function animate(t){
 requestAnimationFrame(animate)
 if(reduced.matches||!rainOn||t-then<25)return
 const dt=Math.min(50,t-then);then=t
 pen.clearRect(0,0,canvas.width,canvas.height)
 for(const d of drops){
 let z=d[2];d[0]-=dt*.12*z;d[1]+=dt*1.05*z
 if(d[0]<0)d[0]+=canvas.width
 if(d[1]>canvas.height+40){d[1]=-15;d[0]=Math.random()*canvas.width}
 pen.strokeStyle='rgba(197,230,234,'+(.04+z*.18)+')';pen.lineWidth=z
 pen.beginPath();pen.moveTo(d[0],d[1]);pen.lineTo(d[0]-2.8*z,d[1]+25*z);pen.stroke()
 }
}
function grain(){
 const el=document.createElement('canvas');el.width=el.height=256
 const c=el.getContext('2d'),img=c.createImageData(256,256)
 for(let i=3;i<img.data.length;i+=4)img.data[i]=Math.random()<.055?Math.random()*210:Math.random()*34
 c.putImageData(img,0,0);document.documentElement.style.setProperty('--grain','url('+el.toDataURL()+')')
}
grain();resize();render();addEventListener('resize',resize);requestAnimationFrame(animate)
