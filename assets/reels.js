/* Puts the reels from settings.js on the home page. */
{
const R=SITE.reels||[];
if(R.length){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, lite=navigator.connection?.saveData;
  const motion=!calm&&!lite;
  const img=(r,alt='')=>`<img src="${esc(r.still)}" alt="${esc(alt)}" decoding="async">`;
  const media=(r,alt)=>r.video&&motion?`<video src="${esc(r.video)}" poster="${esc(r.still)}" muted loop playsinline preload="none" aria-label="${esc(alt||r.title)}"></video>`:img(r,alt);

  /* Hero: four columns, each list repeated once so the drift has no seam */
  $('wall').innerHTML=[0,1,2,3].map(c=>{
    const set=[0,1,2].map(n=>R[(c*3+n)%R.length]).map(r=>`<div class="tile">${media(r)}</div>`).join('');
    return `<div class="col">${set}${set}</div>`}).join('');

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

  /* Videos play only while on screen, never more than four at once */
  let paused=false; const seen=new Set();
  const run=()=>{let n=0;document.querySelectorAll('video').forEach(v=>{
    if(!paused&&seen.has(v)&&n<4){n++;v.play().catch(()=>{})}else v.pause()})};
  const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));run()});
  document.querySelectorAll('video').forEach(v=>{v.muted=true;io.observe(v)});

  if(motion){const b=$('pause');b.hidden=false;
    b.addEventListener('click',()=>{paused=!paused;document.body.classList.toggle('still',paused);b.textContent=paused?'Play motion':'Pause motion';run()})}
  else document.body.classList.add('still');
}
}

/* END OF FILE. If this line is missing on GitHub, the file was cut off. Upload it again instead of pasting. */
