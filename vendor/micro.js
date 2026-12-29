/* micro-interacciones v2 (42 detalles) · MIT · sin dependencias, sin red, sin eval.
   Uso: <script src="/vendor/micro.js" defer></script> y atributos data-mi="...". API en window.MI. */
(()=>{'use strict';
const D=document,H=D.documentElement,W=window;
const mq=W.matchMedia('(prefers-reduced-motion: reduce)');
let ultimoTipo='mouse';
D.addEventListener('pointerdown',e=>{ultimoTipo=e.pointerType},{capture:true,passive:true});
const ms=(el,v,def)=>{const s=getComputedStyle(el).getPropertyValue(v).trim();if(!s)return def;const n=parseFloat(s);return s.endsWith('ms')?n:n*1000};
const evento=(el,n,d)=>el.dispatchEvent(new CustomEvent(n,{bubbles:true,detail:d}));
const MI={haptics:true,get reduced(){return mq.matches}};

/* vibración: solo en toque (Android); Windows y escritorio la ignoran */
MI.haptic=p=>{if(MI.haptics&&ultimoTipo==='touch'&&navigator.vibrate)try{navigator.vibrate(p)}catch(_){}};
const reiniciarClase=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c);el.addEventListener('animationend',()=>el.classList.remove(c),{once:true})};

/* 06 pulso · 23 pop · 24 sacudida */
MI.pulse=el=>reiniciarClase(el,'mi-pulse');
MI.pop=el=>reiniciarClase(el,'mi-pop');
MI.shake=el=>{reiniciarClase(el,'mi-shake');MI.haptic([30,40,30])};

/* 02 mantener pulsado para eliminar */
function hold(el){
  let t=0;
  const ir=e=>{if(e.type==='pointerdown'&&e.button>0)return;if(e.type==='keydown'&&(e.repeat||!/^( |Enter)$/.test(e.key)))return;
    e.preventDefault();clearTimeout(t);el.classList.add('mi-holding');MI.haptic(10);
    t=setTimeout(()=>{el.classList.remove('mi-holding');MI.haptic([20,40,20]);evento(el,'mi:hold')},ms(el,'--mi-hold',2000))};
  const soltar=()=>{if(!el.classList.contains('mi-holding'))return;clearTimeout(t);el.classList.remove('mi-holding');evento(el,'mi:hold-cancel')};
  el.addEventListener('pointerdown',ir);el.addEventListener('keydown',ir);
  ['pointerup','pointerleave','pointercancel','blur'].forEach(n=>el.addEventListener(n,soltar));
  el.addEventListener('keyup',e=>{if(/^( |Enter)$/.test(e.key))soltar()});
  el.addEventListener('contextmenu',e=>e.preventDefault());
}

/* 01 triángulo de seguridad para submenús */
function safe(menu){
  let abierto=null,apex=null,quieto=0;
  const sub=it=>it&&it.querySelector(':scope>[role="menu"]');
  const abrir=it=>{if(abierto===it)return;if(abierto){abierto.classList.remove('mi-abierto');abierto.setAttribute('aria-expanded','false')}
    abierto=it;if(it){it.classList.add('mi-abierto');it.setAttribute('aria-expanded','true')}else evento(menu,'mi:tri',null)};
  const soltar=()=>{menu.classList.remove('mi-tri-on');apex=null;evento(menu,'mi:tri',null)};
  const dentro=(p,a,b,c)=>{const s=(p1,p2,p3)=>(p1.x-p3.x)*(p2.y-p3.y)-(p2.x-p3.x)*(p1.y-p3.y);
    const d1=s(p,a,b),d2=s(p,b,c),d3=s(p,c,a);return!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
  const en=(p,r)=>p.x>=r.left&&p.x<=r.right&&p.y>=r.top&&p.y<=r.bottom;
  menu.querySelectorAll('[role="menuitem"]').forEach(it=>{
    if(sub(it))it.setAttribute('aria-haspopup','menu'),it.setAttribute('aria-expanded','false');
    it.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||apex)return;abrir(sub(it)?it:null)});
    it.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&it===abierto){apex={x:e.clientX,y:e.clientY};menu.classList.add('mi-tri-on')}});
    it.addEventListener('click',e=>{if(sub(it)&&e.target.closest('[role="menuitem"]')===it){abrir(abierto===it?null:it)}});
    it.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&sub(it)){abrir(it);sub(it).querySelector('[role="menuitem"]')?.focus()}
      if(e.key==='ArrowLeft'){const p=it.parentElement.closest('[role="menuitem"]');if(p){abrir(p);p.focus()}}});
  });
  menu.addEventListener('pointerleave',e=>{if(!apex&&!menu.contains(D.elementFromPoint(e.clientX,e.clientY)))abrir(null)});
  D.addEventListener('pointermove',e=>{if(!abierto)return;const sm=sub(abierto);if(!sm)return;
    const s=sm.getBoundingClientRect(),p={x:e.clientX,y:e.clientY},x=s.left>=p.x-1?s.left:s.right,a={x,y:s.top},b={x,y:s.bottom};
    if(en(p,s)){if(apex)soltar();else evento(menu,'mi:tri',null);return}
    if(!apex){if(en(p,abierto.getBoundingClientRect()))evento(menu,'mi:tri',[p,a,b]);return}
    clearTimeout(quieto);
    if(dentro(p,apex,a,b)){apex={x:apex.x+(p.x-apex.x)*.2,y:apex.y+(p.y-apex.y)*.2};evento(menu,'mi:tri',[p,a,b]);quieto=setTimeout(fuera,350,p)}else fuera(p);
    function fuera(q){soltar();const el=D.elementFromPoint(q.x,q.y),it=el?.closest('[role="menuitem"]');if(it&&menu.contains(it))abrir(sub(it)?it:it.closest('.mi-abierto')||null);else if(!menu.contains(el))abrir(null)}
  },{passive:true});
}

/* 05 menús con origen: el menú crece desde el botón que lo abrió */
MI.origin=(menu,boton)=>{
  const b=boton.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2,der=cx>innerWidth/2,arriba=b.bottom+(menu.offsetHeight||200)+16>innerHeight&&b.top>innerHeight/2;
  if(menu.dataset.miPlace!=='none'){Object.assign(menu.style,{position:'fixed',margin:'0',inset:'auto',
    top:arriba?'auto':b.bottom+6+'px',bottom:arriba?innerHeight-b.top+6+'px':'auto',left:der?'auto':b.left+'px',right:der?innerWidth-b.right+'px':'auto'})}
  menu.style.setProperty('--mi-ox',der?`calc(100% - ${b.right-cx}px)`:`${cx-b.left}px`);
  menu.style.setProperty('--mi-oy',arriba?`calc(100% + ${b.top-cy+6}px)`:`${cy-b.bottom-6}px`);
};
function origin(menu){menu.addEventListener('beforetoggle',e=>{if(e.newState!=='open')return;
  const b=D.querySelector(`[popovertarget="${CSS.escape(menu.id)}"]`);if(b)MI.origin(menu,b)})}

/* 07 expandir el elemento: la misma tarjeta crece hasta ser la página (o el panel, con data-mi-dentro) */
const recorte=(card,capa)=>{const r=card.getBoundingClientRect(),c=capa.getBoundingClientRect(),rad=getComputedStyle(card).borderTopLeftRadius||'16px';
  return`inset(${r.top-c.top}px ${c.right-r.right}px ${c.bottom-r.bottom}px ${r.left-c.left}px round ${rad})`};
MI.expand=(card,capa)=>{capa.classList.add('mi-expand-capa');capa.classList.toggle('mi-dentro',capa.hasAttribute('data-mi-dentro'));capa.hidden=false;capa._mi=card;
  if(!MI.reduced){capa.style.transition='none';capa.style.clipPath=recorte(card,capa);void capa.offsetWidth;capa.style.transition=''}
  capa.style.clipPath='inset(0 round 0)';capa.setAttribute('role','dialog');capa.setAttribute('aria-modal','true');
  (capa.querySelector('[data-mi-close],button,a,[tabindex]')||capa).focus({preventScroll:true});
  capa._esc=e=>{if(e.key==='Escape')MI.collapse(capa)};D.addEventListener('keydown',capa._esc)};
MI.collapse=capa=>{const card=capa._mi;D.removeEventListener('keydown',capa._esc);
  const fin=()=>{capa.hidden=true;capa.style.clipPath='';card?.focus({preventScroll:true})};
  if(MI.reduced||!card)return fin();capa.style.clipPath=recorte(card,capa);
  let t=setTimeout(fin,ms(capa,'--mi-amplia',460)+80);capa.addEventListener('transitionend',()=>{clearTimeout(t);fin()},{once:true})};
function expand(card){let capa=null;try{capa=D.querySelector(card.dataset.miTarget)}catch(_){}if(!capa)return;
  card.addEventListener('click',()=>MI.expand(card,capa));
  capa.addEventListener('click',e=>{if(e.target.closest('[data-mi-close]'))MI.collapse(capa)})}

/* 08 cambio de ícono con desenfoque */
MI.swap=(el,volver=1600)=>{el.classList.add('is-on');clearTimeout(el._mi);if(volver)el._mi=setTimeout(()=>el.classList.remove('is-on'),volver)};

/* 09 desplazamiento elástico: rueda, dedo o arrastre con mouse */
function elastic(box){
  const hijo=box.firstElementChild;let o=0,t=0,y0=null,raton=null;
  const goma=x=>{const d=box.clientHeight;return Math.sign(x)*(1-1/(Math.abs(x)*1.5/d+1))*d*.6};
  const pinta=v=>{hijo.style.transition='none';hijo.style.transform=`translateY(${goma(v)}px)`;box.classList.toggle('mi-arriba',v>0);box.classList.toggle('mi-abajo',v<0)};
  const vuelve=()=>{o=0;hijo.style.transition=`transform ${MI.reduced?1:ms(box,'--mi-amplia',460)*1.2}ms var(--mi-resorte-medio)`;hijo.style.transform='';box.classList.remove('mi-arriba','mi-abajo')};
  const borde=dy=>(dy<0&&box.scrollTop<=0)||(dy>0&&box.scrollTop+box.clientHeight>=box.scrollHeight-1);
  box.addEventListener('wheel',e=>{if(!borde(e.deltaY)||MI.reduced)return;o-=e.deltaY;pinta(o);clearTimeout(t);t=setTimeout(vuelve,160)},{passive:true});
  box.addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});
  box.addEventListener('touchmove',e=>{if(y0===null||MI.reduced)return;const dy=e.touches[0].clientY-y0;if(borde(-dy)){o=dy;pinta(o)}else y0=e.touches[0].clientY},{passive:true});
  box.addEventListener('touchend',()=>{y0=null;if(o)vuelve()},{passive:true});
  /* con mouse: arrastrar la lista la mueve y, en el borde, la estira */
  box.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||e.target.closest('button,a,input'))return;raton={y:e.clientY,st:box.scrollTop};box.setPointerCapture(e.pointerId);e.preventDefault()});
  box.addEventListener('pointermove',e=>{if(!raton)return;const dy=e.clientY-raton.y,max=box.scrollHeight-box.clientHeight,st=raton.st-dy;
    box.scrollTop=Math.max(0,Math.min(max,st));if(MI.reduced)return;if(st<0){o=-st;pinta(o)}else if(st>max){o=max-st;pinta(o)}else if(o){o=0;pinta(0)}});
  const suelta=()=>{if(!raton)return;raton=null;if(o)vuelve()};box.addEventListener('pointerup',suelta);box.addEventListener('pointercancel',suelta);
}

/* 10 preparar el foco */
MI.focus=(dlg,fondo)=>{dlg.showModal();const f=fondo||dlg._miFondo;if(f){f.classList.add('mi-atras');dlg._miFondo=f;dlg.addEventListener('close',()=>f.classList.remove('mi-atras'),{once:true})}};

/* 11 modo oscuro que se extiende desde el botón */
MI.theme=(boton,tema)=>{const ahora=H.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  const nuevo=tema||(ahora==='dark'?'light':'dark');const aplicar=()=>{H.dataset.theme=nuevo;try{localStorage.setItem('tema',nuevo)}catch(_){}};
  if(MI.reduced||!D.startViewTransition||!boton){aplicar();return nuevo}
  const r=boton.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  D.startViewTransition(aplicar).ready.then(()=>H.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},
    {duration:ms(H,'--mi-amplia',460)*1.2,easing:'cubic-bezier(.16,1,.3,1)',pseudoElement:'::view-transition-new(root)'}));return nuevo};
try{const g=localStorage.getItem('tema');if(g&&!H.dataset.theme&&/^(light|dark)$/.test(g))H.dataset.theme=g}catch(_){}

/* 14 elevación al arrastrar (ordenar) */
function sort(lista){
  let it=null,y0=0,rs=[],desde=0,hasta=0,paso=0,activo=false;
  const filas=()=>[...lista.children];
  const empezar=()=>{activo=true;const f=filas();rs=f.map(x=>x.getBoundingClientRect());desde=hasta=f.indexOf(it);
    paso=rs.length>1?rs[1].top-rs[0].top:rs[0].height;it.classList.add('mi-lift');lista.classList.add('mi-ordenando');MI.haptic(15)};
  lista.addEventListener('pointerdown',e=>{const f=e.target.closest('[data-mi="sort"]>*');if(!f||f.parentElement!==lista||e.button>0)return;
    const asa=!!e.target.closest('[data-mi-handle]');if(!asa&&e.target.closest('button,a,input,select,textarea'))return;
    if(e.pointerType==='touch'&&!asa)return; /* en táctil se arrastra solo desde el asa: el resto de la fila deja hacer scroll */
    if(e.pointerType==='mouse')e.preventDefault();
    it=f;y0=e.clientY;activo=false;lista.setPointerCapture?.(e.pointerId)});
  lista.addEventListener('pointermove',e=>{if(!it)return;const dy=e.clientY-y0;
    if(!activo){if(Math.abs(dy)<4)return;empezar()}
    e.preventDefault();it.style.transition='none';it.style.transform=`translateY(${dy}px)`;
    const c=rs[desde].top+rs[desde].height/2+dy;hasta=0;rs.forEach((r,i)=>{if(i!==desde&&c>r.top+r.height/2)hasta++});
    filas().forEach((x,i)=>{if(x===it)return;let m=0;if(desde<hasta&&i>desde&&i<=hasta)m=-paso;if(desde>hasta&&i<desde&&i>=hasta)m=paso;x.style.transform=m?`translateY(${m}px)`:''})});
  const fin=()=>{if(!it)return;const el=it;it=null;if(!activo)return;
    el.style.transition='';el.style.transform=`translateY(${(hasta-desde)*paso}px)`;el.classList.remove('mi-lift');lista.classList.remove('mi-ordenando');
    setTimeout(()=>{const f=filas();f.forEach(x=>{x.style.transition='none';x.style.transform=''});
      const ref=f.filter(x=>x!==el)[hasta]||null;lista.insertBefore(el,ref);void lista.offsetWidth;f.forEach(x=>x.style.transition='');
      if(desde!==hasta)evento(lista,'mi:sort',{desde,hasta})},MI.reduced?0:ms(lista,'--mi-base',300))};
  lista.addEventListener('pointerup',fin);lista.addEventListener('pointercancel',fin);
  lista.addEventListener('keydown',e=>{const f=e.target.parentElement===lista?e.target:null;if(!f||!e.altKey||!/^Arrow(Up|Down)$/.test(e.key))return;e.preventDefault();
    const i=filas().indexOf(f),j=e.key==='ArrowUp'?i-1:i+1;if(j<0||j>=lista.children.length)return;
    lista.insertBefore(f,e.key==='ArrowUp'?f.previousElementSibling:f.nextElementSibling.nextElementSibling);f.focus();evento(lista,'mi:sort',{desde:i,hasta:j})});
}

/* 16 pila de notificaciones (op.en: contenedor; si no, la esquina de la pantalla) */
MI.toast=(texto,op={})=>{const caja=op.en||D.body;let pila=caja.querySelector(':scope>.mi-toasts');
  if(!pila){pila=D.createElement('ol');pila.className='mi-toasts'+(op.en?' mi-dentro':'');pila.setAttribute('aria-live','polite');pila.setAttribute('aria-label','Avisos');caja.append(pila);
    pila.addEventListener('click',()=>pila.classList.toggle('abierta'))}
  const li=D.createElement('li');li.className='mi-in';const tx=D.createElement('span');tx.textContent=String(texto);li.append(tx);
  if(op.accion){const b=D.createElement('button');b.type='button';b.className='mi-deshacer';b.textContent=op.accion.texto||'Deshacer';
    b.addEventListener('click',e=>{e.stopPropagation();try{op.accion.fn()}finally{MI.remove(li,true).then(orden)}});li.append(b)}
  const tonos={ok:'var(--mi-ok)',err:'var(--mi-err)'};if(tonos[op.tono])li.style.setProperty('--t',tonos[op.tono]);
  pila.prepend(li);const orden=()=>[...pila.children].forEach((x,i)=>{x.style.setProperty('--i',i);x.dataset.i=i});orden();
  while(pila.children.length>5)pila.lastElementChild.remove();
  requestAnimationFrame(()=>requestAnimationFrame(()=>li.classList.remove('mi-in')));
  let t;const borrar=()=>{if(pila.matches(':hover,:focus-within,.abierta')){t=setTimeout(borrar,800);return}MI.remove(li,true).then(orden)};
  t=setTimeout(borrar,op.ms||4000);return li};

/* 17 acciones al deslizar: dedo o mouse; deslizar del todo ejecuta la primera acción */
function swipe(fila){
  const fr=fila.querySelector('.mi-row'),ac=fila.querySelector('.mi-actions');if(!fr||!ac)return;
  let x0=null,y0=0,dx=0,va=null,abierta=false,antes=false;
  fr.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;va=null;dx=abierta?-ac.offsetWidth:0});
  fr.addEventListener('pointermove',e=>{if(x0===null)return;const mx=e.clientX-x0,my=e.clientY-y0;
    if(va===null&&Math.hypot(mx,my)>8){va=Math.abs(mx)>Math.abs(my);if(va){fr.setPointerCapture(e.pointerId);fila.classList.add('mi-arrastra')}else x0=null}
    if(!va)return;const w=ac.offsetWidth,W=fr.offsetWidth;dx=Math.min(0,mx+(abierta?-w:0));
    const lleno=-dx>W*.6;fila.classList.toggle('mi-lleno',lleno);if(lleno!==antes){MI.haptic(12);antes=lleno}
    fr.style.transform=`translateX(${dx}px)`});
  const fin=()=>{if(!va){x0=null;return}fila.classList.remove('mi-arrastra');const w=ac.offsetWidth,W=fr.offsetWidth;x0=null;va=null;
    if(-dx>W*.6){fr.style.transform='translateX(-100%)';fila.classList.remove('mi-lleno');abierta=false;
      setTimeout(()=>evento(fila,'mi:swipe-full',{accion:ac.firstElementChild?.textContent}),ms(fila,'--mi-base',300));return}
    abierta=-dx>w/2;fr.style.transform=abierta?`translateX(${-w}px)`:'';fila.classList.toggle('mi-abierta',abierta);
    if(abierta)D.querySelectorAll('[data-mi="swipe"]').forEach(o=>{if(o!==fila&&o._cerrar)o._cerrar()})};
  fila._cerrar=()=>{abierta=false;fr.style.transform='';fila.classList.remove('mi-abierta')};
  fr.addEventListener('pointerup',fin);fr.addEventListener('pointercancel',fin);
  fr.addEventListener('click',e=>{if(abierta&&Math.abs(dx)<4){e.preventDefault();fila._cerrar()}});
  fila.addEventListener('focusin',e=>{if(ac.contains(e.target)&&!abierta){abierta=true;fr.style.transform=`translateX(${-ac.offsetWidth}px)`}});
}

/* 18 dibujo de la marca de verificación */
const SVG='http://www.w3.org/2000/svg';
MI.check=(el,estado='loading')=>{if(!el.querySelector('svg')){const s=D.createElementNS(SVG,'svg');s.setAttribute('viewBox','0 0 52 52');s.setAttribute('aria-hidden','true');
  const c=D.createElementNS(SVG,'circle');c.setAttribute('cx','26');c.setAttribute('cy','26');c.setAttribute('r','24');
  const p=D.createElementNS(SVG,'path');p.setAttribute('d','M15 27l7 7 15-16');s.append(c,p);el.append(s);el.classList.add('mi-check');el.setAttribute('role','status')}
  el.classList.toggle('is-done',estado==='done');el.setAttribute('aria-label',estado==='done'?(el.dataset.miOk||'Listo'):(el.dataset.miWait||'Procesando'));
  if(estado==='done')setTimeout(()=>MI.haptic(20),ms(el,'--mi-base',300)*1.6)};

/* 19 profundidad del carrusel */
function depth(c){let r=0;const pinta=()=>{r=0;const m=c.getBoundingClientRect(),cx=m.left+m.width/2;
  for(const k of c.children){const b=k.getBoundingClientRect();k.style.setProperty('--d',Math.min(1,Math.abs(b.left+b.width/2-cx)/(b.width+12)).toFixed(3))}};
  c.addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(pinta)},{passive:true});addEventListener('resize',pinta);pinta();
  c.addEventListener('click',e=>{const k=e.target.closest('[data-mi="depth"]>*');if(k)k.scrollIntoView({behavior:MI.reduced?'auto':'smooth',inline:'center',block:'nearest'})})}

/* 20 colapso al eliminar: se desvanece y luego cierra el hueco */
MI.remove=(el,rapido)=>{if(MI.reduced){el.remove();return Promise.resolve()}
  const r=ms(el,'--mi-rapida',180),b=ms(el,'--mi-base',300);
  return el.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.96)'}],{duration:rapido?r*.7:r,easing:'cubic-bezier(.3,0,1,1)',fill:'forwards'}).finished.then(()=>{
    const cs=getComputedStyle(el);el.style.overflow='hidden';
    return el.animate([{height:el.offsetHeight+'px',marginTop:cs.marginTop,marginBottom:cs.marginBottom,paddingTop:cs.paddingTop,paddingBottom:cs.paddingBottom},
      {height:'0px',marginTop:'0px',marginBottom:'0px',paddingTop:'0px',paddingBottom:'0px'}],{duration:b,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'}).finished})
  .then(()=>el.remove())};

/* 21 pestañas deslizantes: el resaltado viaja y se estira (el borde de adelante sale primero) */
function tabs(t){const ind=D.createElement('span');ind.className='mi-ind';ind.setAttribute('aria-hidden','true');t.prepend(ind);
  const bs=()=>[...t.querySelectorAll('[role="tab"],:scope>button')];let antes=null;
  const mover=(b,sin)=>{if(!b)return;const l=b.offsetLeft,r=t.clientWidth-l-b.offsetWidth,der=antes!==null&&l>antes;antes=l;
    ind.style.setProperty('--dl',der?'60ms':'0ms');ind.style.setProperty('--dr',der?'0ms':'60ms');
    if(sin)ind.style.transition='none';
    Object.entries({'--l':l+'px','--r':r+'px','--y':b.offsetTop+'px','--h':b.offsetHeight+'px'}).forEach(([k,v])=>ind.style.setProperty(k,v));
    if(sin){void ind.offsetWidth;ind.style.transition=''}};
  const activo=()=>bs().find(b=>b.getAttribute('aria-selected')==='true')||bs()[0];
  const elegir=b=>{bs().forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});mover(b);evento(t,'mi:tab',{indice:bs().indexOf(b)})};
  t.setAttribute('role','tablist');bs().forEach(b=>{b.setAttribute('role','tab');b.addEventListener('click',()=>elegir(b))});
  t.addEventListener('keydown',e=>{const l=bs(),i=l.indexOf(D.activeElement);if(i<0)return;const j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;
    if(j===null)return;const b=l[(j+l.length)%l.length];b.focus();elegir(b)});
  const a=activo();bs().forEach(x=>{x.setAttribute('aria-selected',x===a);x.tabIndex=x===a?0:-1});
  mover(a,true);new ResizeObserver(()=>mover(activo(),true)).observe(t)}

/* 22 entrada escalonada */
const io='IntersectionObserver'in W?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('mi-visto');io.unobserve(e.target)}}),{threshold:.15}):null;
function stagger(g){[...g.children].forEach((k,i)=>k.style.setProperty('--i',i));if(io)io.observe(g);else g.classList.add('mi-visto')}
MI.replay=g=>{g.classList.remove('mi-visto');void g.offsetWidth;requestAnimationFrame(()=>g.classList.add('mi-visto'))};

/* 23 me gusta optimista: cambia ya y sincroniza después; si falla, vuelve atrás */
MI.optimista=async(btn,accion)=>{const on=btn.getAttribute('aria-pressed')!=='true',n=btn.querySelector('[data-mi-count]');
  const pon=v=>{btn.setAttribute('aria-pressed',v);if(n){const c=parseInt(n.textContent.replace(/\D/g,''),10)||0;n.textContent=String(Math.max(0,c+(v?1:-1)))}};
  pon(on);MI.pop(btn.querySelector('svg,[data-mi-icon]')||btn);MI.haptic(10);
  try{await accion(on);evento(btn,'mi:sync',{on})}catch(err){pon(!on);MI.shake(btn);evento(btn,'mi:sync-error',{on,err})}};

/* 25 información emergente: la primera espera, las siguientes salen al instante */
let tip=null,tipT=0,ultimaVez=0,tipDe=null;
const verTip=el=>{if(!tip){tip=D.createElement('div');tip.className='mi-tip';tip.id='mi-tip';tip.setAttribute('role','tooltip');D.body.append(tip)}
  tip.textContent=el.dataset.miTip;tipDe=el;el.setAttribute('aria-describedby','mi-tip');
  const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,y=r.top-h-8<4?r.bottom+8:r.top-h-8;
  tip.style.left=Math.max(4,Math.min(innerWidth-w-4,r.left+r.width/2-w/2))+'px';tip.style.top=y+'px';
  const al=Date.now()-ultimaVez<500;tip.classList.toggle('ya',al);tip.classList.add('on')};
const ocultarTip=()=>{clearTimeout(tipT);if(tip&&tip.classList.contains('on')){tip.classList.remove('on');ultimaVez=Date.now()}tipDe?.removeAttribute('aria-describedby');tipDe=null};
const pedirTip=el=>{clearTimeout(tipT);const al=(tip&&tip.classList.contains('on'))||Date.now()-ultimaVez<500;
  if(al)verTip(el);else{const w=MI.reduced?300:500;evento(el,'mi:tip-espera',{ms:w});tipT=setTimeout(verTip,w,el)}};
D.addEventListener('pointerover',e=>{const el=e.target.closest?.('[data-mi-tip]');if(e.pointerType==='touch')return;if(el&&el!==tipDe)pedirTip(el);else if(!el&&tipDe)ocultarTip()},{passive:true});
D.addEventListener('focusin',e=>{const el=e.target.closest?.('[data-mi-tip]');if(el)pedirTip(el)});
D.addEventListener('focusout',ocultarTip);D.addEventListener('keydown',e=>{if(e.key==='Escape')ocultarTip()});
addEventListener('scroll',ocultarTip,{passive:true,capture:true});

/* 27 estado dentro del botón: guardando… → guardado (o error y vuelve) */
MI.estado=async(btn,trabajo,txt={})=>{if(btn.dataset.estado==='cargando')return;const orig=btn.textContent;btn.classList.add('mi-estado');
  btn.style.minWidth=btn.offsetWidth+'px';btn.dataset.estado='cargando';btn.setAttribute('aria-busy','true');btn.disabled=true;btn.lastChild.textContent=txt.cargando||'Guardando…';
  const fin=(e,t)=>{btn.dataset.estado=e;btn.lastChild.textContent=t;btn.removeAttribute('aria-busy');
    setTimeout(()=>{delete btn.dataset.estado;btn.textContent=orig;btn.disabled=false;btn.style.minWidth=''},txt.ms||1600)};
  try{const r=await(typeof trabajo==='function'?trabajo():trabajo);fin('listo',txt.listo||'Guardado');MI.haptic(15);return r}
  catch(err){fin('error',txt.error||'No se guardó');MI.haptic([30,40,30]);throw err}};

/* 28 deshacer en vez de "¿estás seguro?" */
MI.deshacer=(texto,alDeshacer,op={})=>MI.toast(texto,{...op,ms:op.ms||5000,accion:{texto:op.textoBoton||'Deshacer',fn:alDeshacer}});

/* 29 errores pacientes: se muestran al salir del campo y se quitan apenas se corrige */
function paciente(f){f.setAttribute('novalidate','');
  /* el navegador acepta "ana@correo" sin punto: pedimos dominio con punto si no traen su propio pattern */
  f.querySelectorAll('input[type=email]:not([pattern])').forEach(c=>c.pattern='[^@\\s]+@[^@\\s]+\\.[^@\\s]+');
  const msg=c=>{let m=c.dataset.miErrorEl?D.getElementById(c.dataset.miErrorEl):(c.nextElementSibling?.classList.contains('mi-error')?c.nextElementSibling:null);
    if(!m){m=D.createElement('div');m.className='mi-error';m.id='mi-e-'+Math.random().toString(36).slice(2,8);c.after(m)}
    if(!m.id)m.id='mi-e-'+Math.random().toString(36).slice(2,8);c.setAttribute('aria-describedby',m.id);return m};
  const ver=(c,mostrar)=>{const ok=c.checkValidity(),m=msg(c);
    if(!ok&&mostrar){c.setAttribute('aria-invalid','true');m.textContent=c.dataset.miMsg||c.validationMessage;c.classList.remove('mi-valido')}
    else if(ok){c.removeAttribute('aria-invalid');m.textContent='';c.classList.toggle('mi-valido',!!c.value)}};
  f.addEventListener('focusout',e=>{if(e.target.matches('input,textarea,select'))ver(e.target,true)});
  f.addEventListener('input',e=>{const c=e.target;if(c.getAttribute('aria-invalid')==='true')ver(c,false);else c.classList.remove('mi-valido')});
  f.addEventListener('submit',e=>{let primero=null;f.querySelectorAll('input,textarea,select').forEach(c=>{ver(c,true);if(!c.checkValidity()&&!primero)primero=c});
    if(primero){e.preventDefault();primero.focus();MI.shake(primero)}})}

/* 30 atracción magnética: al soltarlo cerca, cae justo en su lugar */
function iman(it){let x0=0,y0=0,dest=null,base=null;const radio=+(it.dataset.miRadio||70);
  const destinos=()=>[...D.querySelectorAll(it.dataset.miDestinos||'[data-mi-destino]')];
  it.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();it.setPointerCapture(e.pointerId);x0=e.clientX;y0=e.clientY;
    base=it.getBoundingClientRect();const t=new DOMMatrix(getComputedStyle(it).transform);base={x:base.left-t.e,y:base.top-t.f,w:base.width,h:base.height,tx:t.e,ty:t.f};
    it.classList.add('mi-agarrado','mi-libre');MI.haptic(10)});
  it.addEventListener('pointermove',e=>{if(!base)return;let dx=e.clientX-x0+base.tx,dy=e.clientY-y0+base.ty;const cx=base.x+dx+base.w/2,cy=base.y+dy+base.h/2;
    const cerca=destinos().find(d=>{const r=d.getBoundingClientRect();return Math.hypot(r.left+r.width/2-cx,r.top+r.height/2-cy)<radio});
    destinos().forEach(d=>d.classList.toggle('mi-cerca',d===cerca));if(cerca!==dest){dest=cerca;if(cerca)MI.haptic(8)}
    if(cerca){const r=cerca.getBoundingClientRect();dx=r.left+(r.width-base.w)/2-base.x;dy=r.top+(r.height-base.h)/2-base.y;it.classList.remove('mi-libre')}else it.classList.add('mi-libre');
    it.style.transform=`translate(${dx}px,${dy}px)`});
  const fin=()=>{if(!base)return;it.classList.remove('mi-agarrado','mi-libre');destinos().forEach(d=>d.classList.remove('mi-cerca'));
    if(dest){evento(it,'mi:iman',{destino:dest})}else{if(it.dataset.miLibre==='si'){base=null;return}it.style.transform=''}base=null;dest=null};
  it.addEventListener('pointerup',fin);it.addEventListener('pointercancel',fin)}

/* 32 adelante y atrás: el paso nuevo entra por la derecha al avanzar y por la izquierda al volver */
MI.paso=(cont,i)=>{const ps=[...cont.children],act=ps.findIndex(p=>!p.hidden),dir=i>act?1:-1;if(i===act||!ps[i])return;
  const sale=ps[act],entra=ps[i];entra.hidden=false;if(MI.reduced||act<0){if(sale)sale.hidden=true;return}
  const d=ms(cont,'--mi-amplia',460),c='cubic-bezier(.16,1,.3,1)';
  sale?.animate([{transform:'none',opacity:1},{transform:`translateX(${-dir*35}%)`,opacity:0}],{duration:d*.7,easing:c}).finished.then(()=>sale.hidden=true);
  entra.animate([{transform:`translateX(${dir*35}%)`,opacity:0},{transform:'none',opacity:1}],{duration:d,easing:c});evento(cont,'mi:paso',{desde:act,hasta:i})};

/* 33 sacudir el mouse para encontrar el cursor (opcional; zona = donde se activa) */
MI.sacudir=(zona=D)=>{let c=D.querySelector('.mi-cursor');if(!c){c=D.createElementNS(SVG,'svg');c.setAttribute('class','mi-cursor');c.setAttribute('viewBox','0 0 24 24');c.setAttribute('aria-hidden','true');
  const p=D.createElementNS(SVG,'path');p.setAttribute('d','M3 2l7 19 2.5-7.5L20 11z');p.setAttribute('fill','#111');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width','1.5');c.append(p);D.body.append(c)}
  let ult=null,vueltas=[],t=0;const fn=e=>{if(e.pointerType!=='mouse')return;c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';
    if(ult){const dx=e.clientX-ult.x;if(Math.abs(dx)>6){const s=Math.sign(dx);if(s!==ult.s){vueltas.push(performance.now());ult.s=s}}}else ult={s:0};ult.x=e.clientX;
    const ahora=performance.now();vueltas=vueltas.filter(v=>ahora-v<600);if(vueltas.length>=4&&!MI.reduced){c.classList.add('on');clearTimeout(t);t=setTimeout(()=>c.classList.remove('on'),900)}};
  zona.addEventListener('pointermove',fn);return()=>{zona.removeEventListener('pointermove',fn);c.classList.remove('on')}};

/* 35 de borroso a nítido: fondo con la miniatura hasta que la imagen carga */
function nitido(w){const img=w.querySelector('img');if(!img)return;w.classList.add('mi-nitido');
  const u=w.dataset.miMini;if(u&&/^(data:image\/(png|jpe?g|webp|gif);|\/|\.\/|https:)/.test(u))w.style.backgroundImage='url("'+u.replace(/["\\\n]/g,'')+'")';
  const listo=()=>w.classList.remove('mi-cargando');if(img.complete&&img.naturalWidth)return;w.classList.add('mi-cargando');img.addEventListener('load',listo,{once:true})}
MI.nitido=(w,src)=>{const img=w.querySelector('img');w.classList.add('mi-nitido','mi-cargando');img.addEventListener('load',()=>w.classList.remove('mi-cargando'),{once:true});img.src=src};

/* 39 desvanecer el borde cuando hay más contenido */
function borde(b){const pinta=()=>{b.classList.toggle('mi-mas-arriba',b.scrollTop>2);b.classList.toggle('mi-mas-abajo',b.scrollTop+b.clientHeight<b.scrollHeight-2)};
  b.addEventListener('scroll',pinta,{passive:true});new ResizeObserver(pinta).observe(b);pinta()}

/* 41 números largos en grupos (tarjeta, cuenta, teléfono) */
MI.grupos=(t,n=4,sep=' ')=>String(t).replace(/\D/g,'').replace(new RegExp(`(\\d{${n}})(?=\\d)`,'g'),'$1'+sep);
function grupos(c){const n=+(c.dataset.miGrupo||4);c.addEventListener('input',()=>{const d=c.value.slice(0,c.selectionStart).replace(/\D/g,'').length;
  c.value=MI.grupos(c.value,n);let p=0,k=0;while(p<c.value.length&&k<d){if(/\d/.test(c.value[p]))k++;p++}c.setSelectionRange(p,p)})}

/* 42 acepta cualquier formato: deja escribir espacios, guiones o puntos y limpia al salir */
MI.limpiar=(t,formato)=>{const d=String(t).replace(/\D/g,'');if(!formato)return d;let i=0,o='';for(const ch of formato){if(i>=d.length)break;o+=ch==='#'?d[i++]:ch}return o+d.slice(i)};
function limpio(c){c.addEventListener('blur',()=>{if(!c.value)return;c.value=MI.limpiar(c.value,c.dataset.miFormato);const n=c.value.replace(/\D/g,'').length,min=+(c.dataset.miMin||0);
  c.classList.toggle('mi-valido',n>=min);if(n<min){c.setAttribute('aria-invalid','true')}else c.removeAttribute('aria-invalid')})}

/* 10 preparar el foco: clic en el fondo cierra el diálogo */
function foco(d){d.addEventListener('click',e=>{if(e.target===d&&d.dataset.miLight!=='no'){const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}

/* arranque */
const tipos={hold,safe,origin,expand,elastic,sort,swipe,depth,tabs,stagger,paciente,iman,nitido,borde,grupos,limpio};
MI.init=(raiz=D)=>{raiz.querySelectorAll?.('[data-mi]').forEach(el=>{if(el._miOk)return;const f=tipos[el.dataset.mi];if(f){el._miOk=1;f(el)}});
  raiz.querySelectorAll?.('dialog.mi-focus').forEach(d=>{if(!d._miOk){d._miOk=1;foco(d)}});
  raiz.querySelectorAll?.('.mi-avatars:not([tabindex])').forEach(a=>a.tabIndex=0);
  raiz.querySelectorAll?.('.mi-check:empty').forEach(c=>MI.check(c))};
let pend=0;const mo=new MutationObserver(()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;MI.init()})});
const go=()=>{MI.init();mo.observe(D.body,{childList:true,subtree:true})};
D.readyState==='loading'?D.addEventListener('DOMContentLoaded',go):go();
W.MI=MI;
})();
