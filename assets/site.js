/* Shared by every page: helpers, menu, contact links, link reading. */
document.documentElement.classList.add('js');
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa=text=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const go=(href,blank=true)=>{const a=document.createElement('a');a.href=href;if(blank){a.target='_blank';a.rel='noopener'}document.body.append(a);a.click();a.remove()};
function showErr(id,msg){const e=$(id+'-err');e.textContent=msg;e.hidden=!msg;msg?$(id).setAttribute('aria-invalid','true'):$(id).removeAttribute('aria-invalid')}

/* ---------- Menu ---------- */
const menu=$('menu'),nav=$('nav');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});

/* ---------- Links ---------- */
const SOCIAL=[[/(^|\.)instagram\.com$/,'Instagram'],[/(^|\.)(facebook|fb)\.com$/,'Facebook'],[/(^|\.)tiktok\.com$/,'TikTok'],[/(^|\.)linkedin\.com$/,'LinkedIn'],[/(^|\.)(x|twitter)\.com$/,'X'],[/(^|\.)(youtube\.com|youtu\.be)$/,'YouTube'],[/(^|\.)threads\.(net|com)$/,'Threads'],[/(^|\.)pinterest\.com$/,'Pinterest']];
const platform=u=>(SOCIAL.find(([r])=>r.test(u.hostname))||[])[1];

function readUrl(raw){
  const t=raw.trim(); if(!t)return{err:'Paste a link first.'};
  if(/\s/.test(t))return{err:'That link has a space in it. Copy it again from your browser.'};
  if(/^@/.test(t))return{err:'Paste the full page link, for example instagram.com/yourpage.'};
  let u; try{u=new URL(/^https?:\/\//i.test(t)?t:'https://'+t)}catch{return{err:'That link has a missing part. Copy it again from your browser.'}}
  if(!/^[^.\s]+(\.[^.\s]+)+$/.test(u.hostname)||/^[\d.]+$/.test(u.hostname)||u.username)return{err:'That does not look like a public web address. It should look like yourbusiness.com.'};
  return{u,http:/^http:\/\//i.test(t)};
}

/* ---------- Passing a link or a report between pages ---------- */
const save=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}};
const take=k=>{try{const v=JSON.parse(sessionStorage.getItem(k));sessionStorage.removeItem(k);return v}catch{return null}};

/* ---------- Contact links ---------- */
const phone='+'+SITE.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{4})$/,'$1 $2 $3 $4');
const CONTACTS=`<p>Or reach us directly:</p><a href="${esc(wa('Hello Petrossoft Digital,'))}" target="_blank" rel="noopener">WhatsApp ${esc(phone)}</a><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><a href="https://www.instagram.com/${esc(SITE.instagram)}/" target="_blank" rel="noopener">Instagram @${esc(SITE.instagram)}</a>${SITE.behance?`<a href="https://www.behance.net/${esc(SITE.behance)}" target="_blank" rel="noopener">Behance: ${esc(SITE.behance)}</a>`:''}`;
const contactLinks=CONTACTS.slice(CONTACTS.indexOf('</p>')+4);
if($('contacts'))$('contacts').innerHTML=CONTACTS;
$('foot-links').innerHTML=contactLinks;

/* END OF FILE. If this line is missing on GitHub, the file was cut off. Upload it again instead of pasting. */
