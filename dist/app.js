const projects=[...document.querySelectorAll('.project')];document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('chosen',b===button);b.setAttribute('aria-pressed',String(b===button))});projects.forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter)}));
// Each card opens its own photo session. Add session frames here as assets/ filenames.
const sessions = {
  'hero.webp': ['hero.webp'],
  'studio.webp': ['studio.webp'],
  'after-dark.webp': ['after-dark.webp'],
  'quiet-confidence.webp': ['quiet-confidence.webp'],
  'summer-light.webp': ['summer-light.webp'],
  'in-motion.webp': ['in-motion.webp']
};
const lightbox=document.querySelector('#lightbox');
const thumbs=document.createElement('div');thumbs.className='session-thumbs';thumbs.setAttribute('aria-label','Кадры фотосессии');lightbox.append(thumbs);
const counter=document.createElement('span');counter.className='session-counter';counter.setAttribute('aria-live','polite');lightbox.querySelector('.lightbox-bottom').append(counter);
let activeProject=null,frames=[],frameIndex=0,opener=null;
function setPhoto(){
  const title=activeProject.dataset.title;
  lightbox.querySelector('img').src='assets/'+frames[frameIndex];
  lightbox.querySelector('img').alt=`${title} — кадр ${frameIndex+1}`;
  lightbox.querySelector('p').textContent=title;
  counter.textContent=`${frameIndex+1} / ${frames.length}`;
  document.querySelector('#lightbox-prev').disabled=frames.length<2;
  document.querySelector('#lightbox-next').disabled=frames.length<2;
  [...thumbs.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===frameIndex)));
}
function stepPhoto(delta){frameIndex=(frameIndex+delta+frames.length)%frames.length;setPhoto()}
projects.forEach(project=>{
  project.querySelector('.view').textContent='Смотреть сет';
  project.addEventListener('click',()=>{
    activeProject=project;opener=project;frames=sessions[project.dataset.image]||[project.dataset.image];frameIndex=0;
    thumbs.replaceChildren();
    frames.forEach((file,i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Кадр ${i+1}`);const img=document.createElement('img');img.src='assets/'+file;img.alt='';button.append(img);button.onclick=()=>{frameIndex=i;setPhoto()};thumbs.append(button)});
    setPhoto();lightbox.showModal();document.body.style.overflow='hidden';
  });
});
lightbox.querySelector('.close').onclick=()=>lightbox.close();
lightbox.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
document.querySelector('#lightbox-prev').onclick=()=>stepPhoto(-1);
document.querySelector('#lightbox-next').onclick=()=>stepPhoto(1);
document.addEventListener('keydown',e=>{if(lightbox.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepPhoto(e.key==='ArrowRight'?1:-1)}});
let touchX=0;lightbox.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true});lightbox.addEventListener('touchend',e=>{if(e.target.closest('.session-thumbs'))return;const delta=e.changedTouches[0].screenX-touchX;if(Math.abs(delta)>60)stepPhoto(delta<0?1:-1)},{passive:true});
document.querySelector('#brief-form').addEventListener('submit',e=>{e.preventDefault();const name=document.querySelector('#name'),idea=document.querySelector('#idea');if(!name.value.trim()||!idea.value.trim()){document.querySelector('#form-status').textContent='Добавьте имя и несколько слов об идее.';return}const brief=`VARVARA PHOTO — Бриф на съёмку\n\nИмя: ${name.value.trim()}\nФормат: ${document.querySelector('#type').value}\n\nИдея:\n${idea.value.trim()}\n`;const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='varvara-photo-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);document.querySelector('#form-status').textContent='Бриф сохранён. Его можно отправить фотографу удобным вам способом.'});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))})},{rootMargin:'-15% 0px -55% 0px'});['work','about','contact'].forEach(id=>observer.observe(document.getElementById(id)));

