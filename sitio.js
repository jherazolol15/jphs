const calma=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.etapa').forEach(etapa=>{
  const c=etapa.querySelector('.carrusel');
  if(!c||c.children.length<2)return;
  const total=c.children.length;
  let visible=false,encima=false,pausaHasta=0;
  const mover=d=>{const paso=c.clientWidth+12,i=(Math.round(c.scrollLeft/paso)+d+total)%total;c.scrollTo({left:i*paso,behavior:calma?'auto':'smooth'})};
  const pausar=()=>{pausaHasta=Date.now()+8000};
  etapa.querySelectorAll('.mandos button').forEach(b=>b.addEventListener('click',()=>{pausar();mover(Number(b.dataset.d))}));
  ['pointerdown','touchstart','touchend','wheel','keydown'].forEach(e=>c.addEventListener(e,pausar,{passive:true}));
  c.addEventListener('mouseenter',()=>{encima=true});
  c.addEventListener('mouseleave',()=>{encima=false});
  const puntos=etapa.querySelector('.puntos');
  puntos.innerHTML='<i></i>'.repeat(total);
  const marcar=()=>{const i=Math.round(c.scrollLeft/(c.clientWidth+12));[...puntos.children].forEach((p,n)=>p.classList.toggle('on',n===i));[...c.children].forEach((f,n)=>f.classList.toggle('on',n===i))};
  c.addEventListener('scroll',marcar,{passive:true});marcar();
  new IntersectionObserver(x=>{visible=x[0].isIntersecting},{threshold:.5}).observe(c);
  if(!calma)setInterval(()=>{if(visible&&!encima&&!document.hidden&&Date.now()>pausaHasta)mover(1)},4000);
});

(()=>{
  const ver=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;e.target.style.setProperty('--d',Math.min(n++,5)*70+'ms');e.target.classList.add('in');ver.unobserve(e.target)})},{rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.sec h2,.tray>h2,.tray>h3,.sobre img,.sobre p,.datos li,.serv .cabeza img,.serv article,.metodo blockquote,.metodo .intro,.metodo .lista,.metodo .boton-metodo,.metodo article,.metodo .cta,.metodo .videos,.cab-pag .pag,.cab-pag blockquote,.etapa,.titulos li,.jornada,.forma details,.proy h3,.proy details,.club .escudo,.club p,.club .campeones,.club .enlaces,.contacto .botones').forEach(el=>{el.classList.add('r');ver.observe(el)});

  const barra=document.querySelector('.barra'),burger=barra.querySelector('.burger'),menu=barra.querySelector('.menu'),flota=document.querySelector('.flota');
  const cerrar=()=>{barra.classList.remove('abierto');burger.setAttribute('aria-expanded','false')};
  burger.addEventListener('click',()=>{burger.setAttribute('aria-expanded',barra.classList.toggle('abierto'))});
  menu.addEventListener('click',e=>{if(e.target.closest('a'))cerrar()});
  document.addEventListener('click',e=>{if(!barra.contains(e.target))cerrar()});
  addEventListener('keydown',e=>{if(e.key==='Escape')cerrar()});
  matchMedia('(min-width:1100px)').addEventListener('change',cerrar);

  const secs=[...menu.querySelectorAll('a[data-sec]')],portada=document.querySelector('.portada'),fin2=document.getElementById('contacto')||document.querySelector('.cta');
  let actual=null,espera=false;
  const mirar=()=>{
    espera=false;
    if(secs.length){
      const medio=innerHeight*.4,fin=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
      let a=null;
      secs.forEach(l=>{if(document.getElementById(l.dataset.sec).getBoundingClientRect().top<medio)a=l});
      if(fin)a=secs[secs.length-1];
      if(a!==actual){actual=a;secs.forEach(l=>l.classList.toggle('activo',l===a))}
    }
    const pasado=portada?portada.getBoundingClientRect().bottom<80:scrollY>240;
    const abajo=fin2?fin2.getBoundingClientRect().top<innerHeight*.8:false;
    flota.classList.toggle('ver',pasado&&!abajo);
  };
  addEventListener('scroll',()=>{if(!espera){espera=true;requestAnimationFrame(mirar)}},{passive:true});
  mirar();
})();

(()=>{
  const p=document.querySelector('.visitas');
  if(!p)return;
  fetch('https://juanherazo.goatcounter.com/counter/TOTAL.json').then(r=>r.ok?r.json():null).then(d=>{
    if(!d||!d.count)return;
    p.querySelector('b').textContent=d.count;p.hidden=false;
  }).catch(()=>{});
})();

(()=>{
  const vids=[...document.querySelectorAll('.videos video')];
  if(!vids.length)return;
  if(calma){vids.forEach(v=>{v.controls=true});return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.5});
  vids.forEach(v=>io.observe(v));
})();

;(function(){
  var pzs=[].slice.call(document.querySelectorAll('svg.pz'));
  if(!pzs.length)return;
  var quita=function(s){[].slice.call(s.querySelectorAll('animate,animateTransform')).forEach(function(e){e.parentNode.removeChild(e)})};
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){pzs.forEach(quita);return}
  if(!pzs[0].pauseAnimations)return;
  var visibles=new Set(),pausa=false;
  var aplicar=function(s){try{(visibles.has(s)&&!pausa)?s.unpauseAnimations():s.pauseAnimations()}catch(e){}};
  pzs.forEach(function(s){s.pauseAnimations()});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?visibles.add(e.target):visibles.delete(e.target);aplicar(e.target)})},{threshold:.35});
    pzs.forEach(function(s){io.observe(s)});
  }else pzs.forEach(function(s){visibles.add(s);aplicar(s)});
  [].slice.call(document.querySelectorAll('.pz-pausa')).forEach(function(b){
    b.addEventListener('click',function(){pausa=!pausa;[].slice.call(document.querySelectorAll('.pz-pausa')).forEach(function(x){x.setAttribute('aria-pressed',pausa?'true':'false')});pzs.forEach(aplicar)});
  });
})();

document.querySelectorAll('.anio').forEach(e=>{e.textContent=Math.max(2026,new Date().getFullYear())});
(()=>{
  const nav=document.querySelector('.indice');
  if(!nav)return;
  const ls=[...nav.querySelectorAll('a')],fs=ls.map(l=>document.getElementById(l.hash.slice(1)));
  let act=-1,esp=false;
  const mirar=()=>{
    esp=false;let n=-1;
    fs.forEach((f,i)=>{if(f.getBoundingClientRect().top<innerHeight*.4)n=i});
    if(n===act)return;act=n;
    ls.forEach((l,i)=>{l.classList.toggle('activo',i===n);i===n?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')});
    if(n>=0)nav.scrollTo({left:ls[n].offsetLeft-nav.offsetLeft-24,behavior:calma?'auto':'smooth'});
  };
  addEventListener('scroll',()=>{if(!esp){esp=true;requestAnimationFrame(mirar)}},{passive:true});mirar();
})();
