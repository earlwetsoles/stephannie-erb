const $=id=>document.getElementById(id);const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const pathPrefix=document.body.dataset.depth==='1'?'../':'';const asset=p=>p?pathPrefix+p:'';
async function loadData(name){try{const r=await fetch(pathPrefix+'data/'+name+'.json');if(!r.ok)throw Error();return await r.json()}catch(e){return window.SITE_DEFAULTS[name]}}
// Support both repository-local artwork and public direct image URLs.
function safeImage(p){
  if(typeof p!=='string')return '';
  p=p.trim();
  if(/^(images\/|\.\/images\/)/.test(p)&&!p.split('/').includes('..'))return asset(p);
  try {
    const url=new URL(p);
    if(url.protocol!=='https:')return '';
    // GitHub's blob page is HTML, not an image; use its raw view.
    if(url.hostname==='github.com'&&/^\/[^/]+\/[^/]+\/blob\//.test(url.pathname)){
      url.hostname='raw.githubusercontent.com';
      url.pathname=url.pathname.replace('/blob/','/');
      url.search='';url.hash='';
    }
    return url.href;
  } catch {return ''}
}
function renderProfile(d){if(!d)return;for(const [id,k] of [['hero-line','heroLine'],['intro','intro'],['about-text','about'],['about-extra','aboutExtra']])if($(id)&&typeof d[k]==='string')$(id).textContent=d[k];if($('hero-name')&&d.name){const n=d.name.trim().split(/\s+/);$('hero-name').innerHTML=esc(n.shift())+'<br>'+esc(n.join(' '))+'<span>.</span>'}if($('facts'))$('facts').innerHTML=(d.facts||[]).map(x=>`<div><strong>${esc(x.label)}</strong><span>${esc(x.value)}</span></div>`).join('');if($('currently'))$('currently').innerHTML=(d.currently||[]).map(x=>`<div><small>${esc(x.label)}</small><span>${esc(x.value)}</span></div>`).join('')}
function renderFavorites(d){
  if(!d)return;
  for(const key of ['albums','movies']){
    const list=$(key);
    if(!list)continue;
    list.innerHTML=(Array.isArray(d[key])?d[key]:[]).map((x,i)=>{
      const img=safeImage(x.image);
      const label=key==='albums'?'Album cover':'Movie poster';
      return `<li><span class="fav-number">${String(i+1).padStart(2,'0')}</span><span class="fav-art ${key==='albums'?'album-art':'poster-art'}"><span class="fav-placeholder" aria-hidden="true">${label}</span>${img?`<img class="fav-image" src="${esc(img)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:''}</span><span class="fav-copy"><strong>${esc(x.title)}</strong><small>${esc(key==='albums'?x.artist:x.year)}</small></span></li>`;
    }).join('');
    list.querySelectorAll('img').forEach(img=>{
      const fail=()=>img.remove();
      img.addEventListener('error',fail,{once:true});
      if(img.complete&&!img.naturalWidth)fail();
    });
  }
}
function renderTravel(d){if(!d)return;if($('travel-intro')&&d.intro)$('travel-intro').textContent=d.intro;const entries=Array.isArray(d.entries)?d.entries:[];for(const id of ['travel-preview','travel-list'])if($(id)){$(id).innerHTML=entries.length?entries.slice(0,id==='travel-preview'?3:undefined).map(x=>{const img=safeImage(x.image);return `<article class="travel-entry">${img?`<img class="fav-image" src="${esc(img)}" alt="" loading="lazy">`:''}<p class="eyebrow">${esc(x.date||'')} / ${esc(x.place||'')}</p><h3>${esc(x.title||'Untitled')}</h3><p>${esc(x.story||'')}</p></article>`}).join(''):'<p class="placeholder">[No entries yet. Add your first real memory to data/travel.json when you’re ready.]</p>'}}
Promise.all(['profile','favorites','travel'].map(loadData)).then(([p,f,t])=>{renderProfile(p);renderFavorites(f);renderTravel(t)});const menu=$('nav');const toggle=document.querySelector('.menu-toggle');if(menu&&toggle){toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'CLOSE −':'MENU +'});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='MENU +'}))}if($('year'))$('year').textContent=new Date().getFullYear();
