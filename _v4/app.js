/* Maquettes v4 */
(function(){
var d=document,H=d.documentElement,W=innerWidth,V=innerHeight;
function cl(x,a,b){return x<a?a:x>b?b:x}
function $(s,r){return [].slice.call((r||d).querySelectorAll(s))}
/* titres : jamais de débordement, quelle que soit la longueur du nom */
function fit(){$('[data-fit]').forEach(function(e){e.style.fontSize='';var box=e.closest('.dive-t'),max=e.dataset.fit*V/100,f=parseFloat(getComputedStyle(e).fontSize),n=0;
 while(n++<40&&f>20&&(e.scrollWidth>e.clientWidth+(e.className.indexOf('gi')<0?8:1)||e.offsetHeight>max||(box&&!e.closest('.v-a')&&box.scrollHeight>box.clientHeight+14))){f*=.95;e.style.fontSize=f+'px'}});
 $('main h2.d,main h3.d').forEach(function(e){e.style.fontSize='';var f=parseFloat(getComputedStyle(e).fontSize),n=0;while(n++<14&&e.scrollWidth>e.clientWidth+1){f*=.94;e.style.fontSize=f+'px'}})}
var opened=0;function open(){if(opened)return;opened=1;fit();H.classList.add('ok')}
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){setTimeout(open,320)});setTimeout(open,1500);
/* apparitions */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -9% 0px'});
$('.rv').forEach(function(e){io.observe(e)});
/* phrase qui s'allume */
$('.big[data-w]').forEach(function(e){e.innerHTML=e.textContent.trim().split(/\s+/).map(function(w){var s=d.createElement('span');s.className='w';s.textContent=w;return s.outerHTML}).join(' ')});
var big=$('.big[data-w]').map(function(e){return [e,$('.w',e)]});
/* menu : disparaît en descendant, revient en remontant */
var top=d.querySelector('.top'),mb=d.querySelector('.mb'),bk=d.querySelector('.bk'),ly=0,acc=0,dive=d.querySelector('.dive'),dIn=dive.querySelector('.dive-in');
function head(y){var lim=dive.offsetHeight*.55;if(y<lim){if(top.classList.contains('fx')){top.classList.remove('up');if(y<V*.25)top.classList.remove('fx','go')}}
 else{if(!top.classList.contains('fx')){top.classList.add('fx');requestAnimationFrame(function(){top.classList.add('go')})}var dy=y-ly;acc=dy*acc>0?acc+dy:dy;if(acc>8)top.classList.remove('up');else if(acc<-24)top.classList.add('up')}
 if(mb)mb.classList.toggle('up',y>V*.7&&bk.getBoundingClientRect().top>V*.75);ly=y}
/* défilement */
var hs=$('.hs').map(function(s){return [s,s.querySelector('.hs-t'),$('.hs-c .ph img',s)]}),par=$('[data-par]'),st=$('.st-c'),tun=$('.tun');
function size(){W=innerWidth;V=innerHeight;hs.forEach(function(h){h[0].style.height=W>900?Math.max(0,h[1].scrollWidth-W)+V*1.15+'px':''})}
function prog(e){var r=e.getBoundingClientRect();return cl(-r.top/(r.height-V),0,1)}
function tick(){var y=scrollY;head(y);
 if(y<dive.offsetHeight)dIn.style.setProperty('--p',prog(dive).toFixed(4));
 if(W>900)hs.forEach(function(h){var r=h[0].getBoundingClientRect();if(r.bottom<0||r.top>V)return;var p=cl(-r.top/(r.height-V),0,1);h[1].style.transform='translate3d('+(-(h[1].scrollWidth-W)*p).toFixed(1)+'px,0,0)';h[0].style.setProperty('--hp',p.toFixed(3));
  h[2].forEach(function(i){var b=i.parentNode.getBoundingClientRect();i.style.setProperty('--px',((b.left+b.width/2-W/2)/W*-7).toFixed(2)+'%')})});
 tun.forEach(function(t){var r=t.getBoundingClientRect();if(r.bottom>0&&r.top<V)t.firstElementChild.style.setProperty('--p',prog(t).toFixed(4))});
 par.forEach(function(e){var w=e.parentNode.getBoundingClientRect();if(w.bottom<0||w.top>V)return;e.style.transform='translate3d(0,'+((w.top+w.height/2-V/2)/V*-8).toFixed(2)+'%,0)'});
 st.forEach(function(c,i){var n=st[i+1],k=c.firstElementChild;if(!n)return;var t=n.getBoundingClientRect().top;if(t>V*1.3||t<-V)return;var p=cl(1-(t-parseFloat(getComputedStyle(c).top))/(V*.8),0,1);k.style.transform='scale('+(1-p*.06).toFixed(4)+')';k.style.filter='brightness('+(1-p*.4).toFixed(3)+')'});
 big.forEach(function(b){var r=b[0].getBoundingClientRect();if(r.top>V||r.bottom<-V*.5)return;var p=cl((V*.86-r.top)/(r.height+V*.36),0,1),n=Math.ceil(p*b[1].length);b[1].forEach(function(w,i){w.classList.toggle('on',i<n)})});
}
var t=0;addEventListener('scroll',function(){if(!t){t=1;requestAnimationFrame(function(){t=0;tick()})}},{passive:true});
var lw=W;addEventListener('resize',function(){size();if(innerWidth!==lw){lw=innerWidth;fit()}tick()});addEventListener('load',function(){size();fit();tick()});size();tick();
/* index : la photo suit la ligne */
$('.ix').forEach(function(s){var li=$('li',s),ph=$('.ix-v .ph',s),k=0;function go(i){if(i===k)return;ph.forEach(function(x,j){x.classList.toggle('was',j===k);x.classList.toggle('on',j===i)});li.forEach(function(x,j){x.classList.toggle('on',j===i)});k=i}
 li.forEach(function(x,i){x.addEventListener('mouseenter',function(){go(i)})});
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)go(li.indexOf(e.target))})},{rootMargin:'-46% 0px -46% 0px'});li.forEach(function(x){o.observe(x)})});
/* carte du restaurant : vrais onglets */
$('.ca').forEach(function(s){var b=$('.tb button',s),u=$('ul',s),v=$('.ca-v .ph',s);function show(k){v.forEach(function(x){x.classList.toggle('on',x.dataset.k===k)})}
 b.forEach(function(x,i){x.onclick=function(){b.forEach(function(y,j){y.classList.toggle('on',j===i);y.setAttribute('aria-selected',j===i);u[j].classList.toggle('on',j===i)});show(i+'-0')}});
 $('li',s).forEach(function(l){l.addEventListener('mouseenter',function(){show(l.dataset.k)})})});
/* avant / après */
$('.ba input').forEach(function(i){i.addEventListener('input',function(){i.parentNode.style.setProperty('--b',i.value+'%')})});
/* secteur */
$('.zo').forEach(function(z){var l=$('li[data-n]',z);l.forEach(function(x){var c=z.querySelector('.nb[data-n="'+x.dataset.n+'"]');if(c){x.onmouseenter=function(){c.classList.add('on')};x.onmouseleave=function(){c.classList.remove('on')}}})});
/* une seule question ouverte à la fois */
$('.fq').forEach(function(s){var a=$('details',s);a.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)a.forEach(function(y){if(y!==x)y.open=false})})})});
/* calendrier */
var M='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ');
$('.cal').forEach(function(c){var now=new Date(),o=0,a=null,z=null,g=c.querySelector('.cg'),h=c.querySelector('header b'),bt=$('header button',c),out=c.closest('.di').querySelector('.ou'),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime(),D=864e5;
 function busy(t){var n=Math.round(t/D),w=Math.floor(n/7);return (w*37+11)%5<2&&(n%7)<((w*13)%4)+2}
 function f(t){var x=new Date(t);return x.getDate()+' '+M[x.getMonth()]}
 function draw(){var m=new Date(now.getFullYear(),now.getMonth()+o,1),n=new Date(m.getFullYear(),m.getMonth()+1,0).getDate(),s=(m.getDay()+6)%7,q='';h.textContent=M[m.getMonth()][0].toUpperCase()+M[m.getMonth()].slice(1)+' '+m.getFullYear();bt[0].disabled=o===0;bt[1].disabled=o===11;
  'lun mar mer jeu ven sam dim'.split(' ').forEach(function(x){q+='<span>'+x+'</span>'});for(var i=0;i<s;i++)q+='<span></span>';
  for(i=1;i<=n;i++){var t=new Date(m.getFullYear(),m.getMonth(),i).getTime(),k=t===a||t===z?'s':a&&z&&t>a&&t<z?'m':'';q+='<button type="button" data-t="'+t+'" class="'+k+'"'+(t<t0||busy(t)?' disabled':'')+'>'+i+'</button>'}g.innerHTML=q;
  out.textContent=a&&z?'Du '+f(a)+' au '+f(z)+', '+Math.round((z-a)/D)+(Math.round((z-a)/D)>1?' nuits.':' nuit.'):a?'Arrivée le '+f(a)+'. Et le départ ?':'Choisissez votre date d’arrivée.'}
 g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var t=+b.dataset.t;if(!a||z||t<=a){a=t;z=null}else{for(var k=a+D,ok=1;k<t-36e5;k+=D)if(busy(k))ok=0;if(ok)z=t;else{a=t;z=null}}draw()});
 bt[0].onclick=function(){o--;draw()};bt[1].onclick=function(){o++;draw()};draw()});
/* formulaire de démonstration */
$('form.fo').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('sent');f.querySelector('.dn').focus({preventScroll:true})})});
/* ancres */
$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var i=a.getAttribute('href'),t=i==='#top'?d.body:i.length>1&&d.querySelector(i);if(!t)return;e.preventDefault();scrollTo({top:i==='#top'?0:t.getBoundingClientRect().top+scrollY,behavior:'smooth'})})});
})();
