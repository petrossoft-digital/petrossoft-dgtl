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

  /* Photos in, ad out */
  const ex=SITE.example||{}, ad=R.find(r=>r.post===ex.post);
  if(ad){
    const shots=(ex.photos||[]).filter(Boolean);
    const jar=(name,body)=>`<span><svg viewBox="0 0 60 90" aria-hidden="true">${body}</svg><small>${name}</small></span>`;
    const cap='<path d="M18 6h24v10H18z"/>', front=cap+'<path d="M12 22h36v62H12z"/>';
    $('sends').innerHTML=shots.length?shots.map((s,i)=>`<span><img src="${esc(s)}" alt="Product photo ${i+1}" loading="lazy"></span>`).join('')
      :jar('Front',front+'<path d="M18 40h24v24H18z"/>')+jar('Back',front+'<path d="M19 42h22M19 50h22M19 58h14"/>')+jar('Side','<path d="M20 6h20v10H20zM17 22h26v62H17z"/><path d="M17 40h8v24h-8"/>');
    $('sends-note').textContent=shots.length?'The photos this ad was made from.':'Photos from the front, back and sides. These drawings stand in for yours.';
    $('gets').href=`https://www.instagram.com/reel/${encodeURIComponent(ad.post)}/`;
    $('gets').innerHTML=`<span class="frame">${img(ad,ad.title)}</span>`;
    $('gets-note').textContent=`A finished ad like ${ad.title} (${ad.kind}). Tap to watch.`;
    $('proof').hidden=false;
  }

  /* A tap plays the real reel here, sound included */
  const player=$('player'), hero=$('hero-reel');
  const play=(e,r)=>{
    if(!player.showModal||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault(); setSound(false); $('player-title').textContent=r.title;
    $('player-body').innerHTML=`<iframe src="https://www.instagram.com/reel/${encodeURIComponent(r.post)}/embed/" title="${esc(r.title)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    player.showModal(); held=true; run()};
  $('shelf').addEventListener('click',e=>{const a=e.target.closest('a'); if(a)play(e,R[[...$('shelf').querySelectorAll('a')].indexOf(a)])});
  if(ad)$('gets').addEventListener('click',e=>play(e,ad));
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
