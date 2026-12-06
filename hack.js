/* Shared HimOS effects for profil.html and projects.html: overlays, reticle, reveal, parallax, progress */
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,FINE=matchMedia("(pointer:fine)").matches,body=document.body;
document.documentElement.classList.add("js");
function add(cls,html){var d=document.createElement("div");d.className=cls;d.setAttribute("aria-hidden","true");if(html)d.innerHTML=html;body.appendChild(d);return d}
add("fx scan");add("fx vig");var prog=add("prog","<i></i>");
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
$$(".hero > *,.sec-h,.case,.pcard,.serv li,.stk .row,.grp,.pg-intro > *,.contact .wrap > *,.strip").forEach(function(el,i){el.classList.add("rv");el.style.setProperty("--dl",((i%3)*.08)+"s");io.observe(el)});
$$(".hero h1,.sec-h h2,.pg-intro h1,.contact h2,.case h3").forEach(function(h){h.classList.add("h-in");io.observe(h)});
/* ghost words + floaters */
var items=[];
var secs=$$("section.block,.pg-intro,.contact");
var shapes=["+","◇","01","//","○","▲","10","[ ]"],cols=["var(--cy)","var(--mg)","var(--yl)"];
secs.forEach(function(sc,i){
  var name=(sc.id||(sc.classList.contains("pg-intro")?"projects":"deploy")).toUpperCase();
  var g=document.createElement("div");g.className="ghost";g.setAttribute("aria-hidden","true");g.textContent=name;g.dataset.hx="-.28";g.dataset.speed=".1";if(getComputedStyle(sc).position==="static")sc.style.position="relative";sc.style.overflow="hidden";sc.insertBefore(g,sc.firstChild);
  for(var k=0;k<6;k++){var f=document.createElement("span");f.className="flt";f.setAttribute("aria-hidden","true");f.textContent=shapes[(i*3+k)%shapes.length];f.style.left=(4+((k*37+i*19)%90))+"%";f.style.top=(3+((k*29+i*13)%90))+"%";f.style.color=cols[(i+k)%3];f.style.fontSize=(16+((k*7)%30))+"px";f.dataset.speed=((k%2?1:-1)*(.14+((k*13)%28)/100)).toFixed(2);sc.appendChild(f)}
});
if(RM)return;
/* reticle cursor */
if(FINE){var ret=add("ret"),rx=-100,ry=-100,tx=-100,ty=-100;body.classList.add("rt");
  addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY;ret.classList.add("on")});
  document.addEventListener("pointerover",function(e){ret.classList.toggle("hot",!!e.target.closest("a,button,summary"))});
  (function f(){rx+=(tx-rx)*.25;ry+=(ty-ry)*.25;ret.style.transform="translate3d("+rx+"px,"+ry+"px,0)";requestAnimationFrame(f)})()}
/* parallax + progress */
items=$$("[data-speed],[data-hx]");var hero=$(".hero"),frames=$$(".frame img"),pbar=$("i",prog);
function loop(){var vh=innerHeight,y=scrollY;
  items.forEach(function(el){var p=el.parentNode.getBoundingClientRect();if(p.bottom<-400||p.top>vh+400)return;var mid=p.top+p.height/2-vh/2;el.style.translate=(-mid*(+el.dataset.hx||0)).toFixed(1)+"px "+(-mid*(+el.dataset.speed||0)).toFixed(1)+"px"});
  frames.forEach(function(im){var r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;im.style.translate="0 "+(((r.top+r.height/2-vh/2)/vh)*-20).toFixed(1)+"px";im.style.transform="scale(1.1)"});
  if(hero&&y<vh){hero.style.translate="0 "+(y*.25).toFixed(1)+"px"}
  var tot=document.documentElement.scrollHeight-vh;pbar.style.width=(tot>0?y/tot*100:0)+"%";
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
