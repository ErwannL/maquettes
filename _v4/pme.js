(function(){var d=document,b=d.body,h=d.querySelector('header.top'),z=d.querySelector('.zw');
if(z){var a=z.style.getPropertyValue('--after');if(a)b.style.setProperty('--after',a)}
if(h&&getComputedStyle(h).mixBlendMode==='difference')h.classList.add('lux');
// photos chargées à l'approche, à la bonne taille
var L=[].slice.call(d.querySelectorAll('[data-bg]'));function put(e){var w=Math.max(320,Math.min(1900,Math.ceil((e.offsetWidth||innerWidth)*Math.min(devicePixelRatio||1,2)*1.15/160)*160));e.style.backgroundImage="url('"+e.dataset.bg.replace(/w=\d+&q=\d+/,'w='+w+'&q=72')+"')"}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);put(x.target)}})},{rootMargin:'900px 0px'});L.forEach(function(e){io.observe(e)})}else L.forEach(put);
var t1=d.querySelector('.hero h1');d.querySelectorAll('.tun .w').forEach(function(e){var c=getComputedStyle(t1);e.style.fontFamily=c.fontFamily;e.style.fontWeight=c.fontWeight;e.style.fontVariationSettings=c.fontVariationSettings;e.style.fontStretch=c.fontStretch;e.style.textTransform=c.textTransform});
// titres : jamais plus larges que leur colonne, jamais un mot coupé
var T=[].slice.call(d.querySelectorAll('h1,h2,h3,.giant,.nums b,.steps b,.tun .w'));
function wide(e){var r=d.createRange();r.selectNodeContents(e);var o=e.offsetWidth,s=getComputedStyle(e);
return e.scrollWidth>o+2||0}
function fit(){T.forEach(function(e){e.style.fontSize='';var n=0,f=parseFloat(getComputedStyle(e).fontSize);
while(n++<30&&f>20&&wide(e)){f*=.94;e.style.fontSize=f+'px'}
if(e.matches('.hero h1')){var m=innerHeight*.56;while(n++<60&&f>30&&e.offsetHeight>m){f*=.95;e.style.fontSize=f+'px'}}})}
fit();if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);addEventListener('load',fit);
var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;fit()}});
d.querySelectorAll('[data-lang]').forEach(function(x){x.addEventListener('click',function(){setTimeout(fit,0)})});
var y0=scrollY,H=d.querySelector('.mqf');
function s(){var y=scrollY;if(h&&Math.abs(y-y0)>6){h.classList.toggle('up',y>y0&&y>innerHeight*.5);y0=y}
b.classList.toggle('loin',y>innerHeight*.35);
b.classList.toggle('fin',!!H&&H.getBoundingClientRect().top<innerHeight)}
addEventListener('scroll',s,{passive:true});s()})();
