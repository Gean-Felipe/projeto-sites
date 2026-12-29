const $=s=>document.querySelector(s), menu=$('.menu'), nav=$('nav'), dialog=$('dialog');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const subject=$('#subject');
function update(){
 const period=$('input:checked').value;
 const txt='Olá, Dr. Tales! Gostaria de agendar uma consulta'+(subject.selectedIndex?' sobre '+subject.value:'')+'. '+(period?'Tenho preferência por um horário '+period+'. ':'')+'Qual é a sua disponibilidade?';
 $('output').textContent=txt;
 $('#send').href='https://wa.me/5532998117834?text='+encodeURIComponent(txt)
}
$('form').onchange=update;
document.querySelectorAll('[data-topic]').forEach(button=>button.onclick=()=>{
 subject.value=button.dataset.topic||'Ainda não sei';update();dialog.showModal()
});
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('details').forEach(d=>{
 const content=d.querySelector('div');let animation;
 d.querySelector('summary').onclick=e=>{
  if(reduce.matches)return;
  e.preventDefault();if(animation)return;
  const closing=d.open;d.open=true;
  const frames=[{height:'0px',opacity:0},{height:content.scrollHeight+'px',opacity:1}];
  animation=content.animate(closing?frames.reverse():frames,{duration:340,easing:'cubic-bezier(.25,.8,.35,1)'});
  animation.onfinish=()=>{d.open=!closing;animation=null}
 }
});
if(!reduce.matches){
 const reveal=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
 if(!isIntersecting)return;
 const photo=target.classList.contains('crop');
 target.animate(photo?[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}]:[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:photo?980:660,easing:'cubic-bezier(.21,.69,.26,1)',fill:'backwards',delay:target.matches('details')?Math.min(4,[...target.parentNode.children].indexOf(target))*55:0});
 reveal.unobserve(target)
 }),{threshold:.07});
 document.querySelectorAll('.aside,details,.bio,.crop,#contato h2').forEach(el=>reveal.observe(el))
}

const viewer=$('#viewer'),contents=$('#contents');
function present(item){
 contents.replaceChildren(item);
 viewer.showModal();
}
document.querySelectorAll('.post').forEach(btn=>btn.onclick=()=>{
 const image=btn.querySelector('img').cloneNode();
 image.loading='eager';present(image);
});
$('#loadFeed').onclick=()=>{
 const frame=document.createElement('iframe');
 frame.title='Perfil de Tales Candido Paiva no Instagram';
 frame.src='https://www.instagram.com/talescandido_adv/embed/';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 present(frame);
};
$('#viewer .close').onclick=()=>viewer.close();
viewer.onclose=()=>contents.replaceChildren();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
const progress=$('.progress'),header=$('header');
let scheduled=false,previous=0;
function track(){
 const y=Math.max(0,window.scrollY);
 progress.style.transform='scaleX('+y/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)+')';
 header.classList.toggle('fixed',y>110);
 if(y<110||y<previous-2)header.classList.remove('away');
 else if(y>previous+2&&!nav.classList.contains('open')&&!header.matches(':focus-within'))header.classList.add('away');
 previous=y;scheduled=false;
}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(track)}}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',queue);
new ResizeObserver(queue).observe(document.body);
const sections=[...nav.querySelectorAll('a')];
function highlight(){
 const current=sections.filter(link=>$(link.hash).getBoundingClientRect().top<innerHeight*.37).pop();
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-4?sections.at(-1):current;
 sections.forEach(link=>link.classList.toggle('current',active===link))
}
addEventListener('scroll',highlight,{passive:true});highlight();
if(!reduce.matches){
 const gallery=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return;
 entry.target.animate([{opacity:0,translate:'0 45px'},{opacity:1,translate:'0 0'}],{duration:900,delay:entry.target.matches('.post:last-child')?160:0,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});
 gallery.unobserve(entry.target)
 }),{threshold:.16});
 document.querySelectorAll('.post,.igText').forEach(el=>gallery.observe(el))
}
