(function(){
var C = window.MAFA_CONFIG || {};
var cs = document.querySelector('script[src$="config.js"]');
var BASE = cs ? cs.src.replace(/js\/config\.js.*$/, '') : '';
function fix(u){return /^(https?:|data:|\/\/)/.test(u) ? u : BASE + u.replace(/^\//,'')}
function toast(m){var t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
var mb=document.querySelector('.menu-btn'),nv=document.querySelector('nav.main');
if(mb&&nv){mb.addEventListener('click',function(){nv.classList.toggle('open')});nv.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nv.classList.remove('open')})})}
function linkUp(sel,url,msg){document.querySelectorAll(sel).forEach(function(a){
  if(url){a.href=url;a.target='_blank';a.rel='noopener'}
  else{a.href='#';a.addEventListener('click',function(e){e.preventDefault();toast(msg)})}})}
linkUp('.reg-link',C.registrationUrl,'MAFA Conclave registration link will be added soon.');
linkUp('.reg-physio-link',C.physioRegistrationUrl,'MAFA Physio Connect registration link will be added soon.');
document.querySelectorAll('.brochure-link').forEach(function(a){
  if(C.brochureUrl){a.href=C.brochureUrl;a.target='_blank';a.rel='noopener'}
  else{a.href='#';a.addEventListener('click',function(e){e.preventDefault();toast('Brochure will be added soon.')})}});
document.querySelectorAll('[data-contact]').forEach(function(el){var k=el.getAttribute('data-contact');
  if(k==='phone'&&C.contactPhone){el.textContent=C.contactPhone;el.href='tel:'+C.contactPhone.replace(/[^+\d]/g,'')}
  if(k==='email'&&C.contactEmail){el.textContent=C.contactEmail;el.href='mailto:'+C.contactEmail}});
document.querySelectorAll('img[data-img]').forEach(function(im){var k=im.getAttribute('data-img');if(C.images&&C.images[k]){im.src=fix(C.images[k])}});
var cd=document.getElementById('countdown');
if(cd){var target=new Date(C.eventDate||'2027-04-03T08:00:00+05:30').getTime();
  function tick(){var d=target-Date.now();if(d<0)d=0;var s=Math.floor(d/1000);var v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
    cd.querySelectorAll('.box b').forEach(function(b,i){b.textContent=String(v[i]).padStart(2,'0')})}
  tick();setInterval(tick,1000)}
var hero=document.querySelector('.hero');
if(hero&&C.slideshow&&C.slideshow.length){hero.classList.add('has-slides');var layers=[],dots=document.createElement('div');dots.className='dots';
  C.slideshow.forEach(function(u,i){var l=document.createElement('div');l.className='layer'+(i===0?' show':'');l.style.backgroundImage='url("'+fix(u)+'")';hero.insertBefore(l,hero.firstChild);layers.push(l);
    var d=document.createElement('i');if(i===0)d.className='on';dots.appendChild(d)});
  var sh=document.createElement('div');sh.className='shade';hero.insertBefore(sh,layers[layers.length-1].nextSibling);if(layers.length>1)hero.appendChild(dots);
  var n=0;if(layers.length>1)setInterval(function(){layers[n].classList.remove('show');dots.children[n].className='';n=(n+1)%layers.length;layers[n].classList.add('show');dots.children[n].className='on'},5000)}
document.querySelectorAll('.tabs').forEach(function(t){var box=t.parentElement;
  t.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
    t.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
    [].forEach.call(box.children,function(p){if(p.hasAttribute('data-pane'))p.style.display=p.getAttribute('data-pane')===b.getAttribute('data-tab')?'':'none'})})})});
function openHash(){if(!location.hash)return;var hb=document.querySelector('.tabs button[data-tab="'+location.hash.slice(1)+'"]');if(hb)hb.click()}
openHash();window.addEventListener('hashchange',openHash);
var links=[].filter.call(document.querySelectorAll('nav.main a[href^="#"]'),function(a){return a.getAttribute('href').length>1});
if(links.length){var secs=[].map.call(links,function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
  function spy(){var y=window.scrollY+120,cur=null;secs.forEach(function(s){if(s.offsetTop<=y)cur=s});
    links.forEach(function(a){a.classList.toggle('on',cur&&a.getAttribute('href')==='#'+cur.id)})}
  window.addEventListener('scroll',spy,{passive:true});spy()}
})();
