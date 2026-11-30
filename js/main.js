(function(){
var C = window.MAFA_CONFIG || {};
function toast(msg){var t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
// menu
var mb=document.querySelector('.menu-btn'),nv=document.querySelector('nav.main');
if(mb&&nv){mb.addEventListener('click',function(){nv.classList.toggle('open')})}
// register + brochure links
document.querySelectorAll('.reg-link').forEach(function(a){
  if(C.registrationUrl){a.href=C.registrationUrl;a.target='_blank';a.rel='noopener'}
  else{a.href='#';a.addEventListener('click',function(e){e.preventDefault();toast('Registration link will be added soon.')})}
});
document.querySelectorAll('.brochure-link').forEach(function(a){
  if(C.brochureUrl){a.href=C.brochureUrl;a.target='_blank';a.rel='noopener'}
  else{a.href='#';a.addEventListener('click',function(e){e.preventDefault();toast('Brochure will be added soon.')})}
});
// picture overrides
document.querySelectorAll('img[data-img]').forEach(function(im){var k=im.getAttribute('data-img');if(C.images&&C.images[k]){im.src=C.images[k]}});
// countdown
var cd=document.getElementById('countdown');
if(cd){var target=new Date(C.eventDate||'2027-04-03T08:00:00+05:30').getTime();
  function tick(){var d=target-Date.now();if(d<0)d=0;var s=Math.floor(d/1000);
    var v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
    cd.querySelectorAll('.box b').forEach(function(b,i){b.textContent=String(v[i]).padStart(2,'0')})}
  tick();setInterval(tick,1000)}
// hero slideshow
var hero=document.querySelector('.hero');
if(hero&&C.slideshow&&C.slideshow.length){var layers=[];
  C.slideshow.forEach(function(u,i){var l=document.createElement('div');l.className='layer'+(i===0?' show':'');l.style.backgroundImage='url("'+u+'")';hero.insertBefore(l,hero.firstChild);layers.push(l)});
  var n=0;setInterval(function(){layers[n].classList.remove('show');n=(n+1)%layers.length;layers[n].classList.add('show')},5000);
  var sh=document.createElement('div');sh.className='shade';hero.insertBefore(sh,hero.children[layers.length])}
// faculty tabs
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b)});
  document.querySelectorAll('[data-pane]').forEach(function(p){p.style.display=p.getAttribute('data-pane')===b.getAttribute('data-tab')?'':'none'})})});
// partners
document.querySelectorAll('.partners').forEach(function(box){
  if(C.partners&&C.partners.length){box.innerHTML='';C.partners.forEach(function(p){
    var a=document.createElement('a');a.className='partner';a.href=p.url||'#';a.target='_blank';a.rel='noopener';
    if(p.logo){var i=document.createElement('img');i.src=p.logo;i.alt=p.name||'Partner';a.appendChild(i)}else{a.textContent=p.name||'Partner'}
    box.appendChild(a)})}});
})();
