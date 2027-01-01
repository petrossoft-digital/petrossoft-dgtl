/* Puts the reels from settings.js on the home page. */
{
const R=SITE.reels||[];
if(R.length){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, lite=navigator.connection?.saveData;
  const motion=!calm&&!lite;
  const img=(r,alt='')=>`<img src="${esc(r.still)}" alt="${esc(alt)}" decoding="async">`;
  const media=(r,alt)=>r.video&&motion?`<video src="${esc(r.video)}" poster="${esc(r.still)}" muted loop playsinline preload="none" aria-label="${esc(alt||r.title)}"></video>`:img(r,alt);

  /* Services: a window for each */
  const pick=n=>R.find(r=>r.still.includes(n))||R[0];
  const two=(a,b)=>`<span class="shot two-up" aria-hidden="true">${img(pick(a))}${img(pick(b))}</span>`;
  const shots={ai:two('zobo-bottle','chewmoore-pour'),
    mini:`<span class="shot" aria-hidden="true">${img(pick('newyear'))}</span>`,
    web:`<span class="shot" aria-hidden="true"><span class="page">${img(pick('chewmoore-jar'))}<i></i><i></i><b>Order on WhatsApp</b></span></span>`};
  for(const [id,html] of Object.entries(shots)){
    const l=document.querySelector(`label[for="s-${id}"]`); if(!l)continue;
    l.parentElement.classList.add('has-shot'); l.insertAdjacentHTML('beforeend',html)}

  /* Shelf: every reel, linking to the post */
  $('shelf').innerHTML=R.map(r=>`<li><a href="https://www.instagram.com/reel/${encodeURIComponent(r.post)}/" target="_blank" rel="noopener"><span class="frame">${media(r,'')}</span><b>${esc(r.title)}</b><small>${esc(r.kind)}</small></a></li>`).join('');
  $('shelf-block').hidden=false;

  /* Footer strip */
  const row=R.map(r=>img(r)).join('');
  $('strip').innerHTML=`<div class="strip-run">${row}${row}</div>`;

  /* Shelf: a tap plays the real reel here, sound included */
  const player=$('player'), hero=$('hero-reel');
  $('shelf').addEventListener('click',e=>{
    const a=e.target.closest('a'); if(!a||!player.showModal||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault(); const r=R[[...$('shelf').querySelectorAll('a')].indexOf(a)];
    setSound(false); $('player-title').textContent=r.title;
    $('player-body').innerHTML=`<iframe src="https://www.instagram.com/reel/${encodeURIComponent(r.post)}/embed/" title="${esc(r.title)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    player.showModal(); held=true; run()});
  $('player-close').addEventListener('click',()=>player.close());
  player.addEventListener('close',()=>{$('player-body').innerHTML='';held=false;run()});

  /* Videos play only while on screen */
  let paused=!motion, held=false; const seen=new Set();
  const run=()=>{document.querySelectorAll('video').forEach(v=>{!paused&&!held&&seen.has(v)?v.play().catch(()=>{}):v.pause()});
    document.body.classList.toggle('still',paused);$('pause').textContent=paused?'Play motion':'Pause motion'};
  const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));run()},{threshold:.25});
  document.querySelectorAll('video').forEach(v=>{v.muted=true;io.observe(v)});
  function setSound(on){hero.muted=!on;$('sound').setAttribute('aria-pressed',on);$('sound').textContent=on?'Sound off':'Sound on'}
  $('sound').addEventListener('click',()=>{const on=hero.muted;setSound(on);if(on){paused=false;hero.currentTime=0;seen.add(hero);run()}});
  $('pause').addEventListener('click',()=>{paused=!paused;if(paused)setSound(false);run()});
  run();
} else {$('sound').hidden=$('pause').hidden=true}
}

/* END OF FILE. If this line is missing on GitHub, the file was cut off. Upload it again instead of pasting. */
