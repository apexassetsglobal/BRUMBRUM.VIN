const body=document.body;
const tvRoot=body.dataset.tvRoot||'/tv';
const apiRoot=body.dataset.apiRoot||'/api';
let lastInput=Date.now();
const focusables=()=>[...document.querySelectorAll('[data-focus]:not([disabled]),button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])')].filter(el=>el.getClientRects().length);
function moveFocus(key){const items=focusables(),active=document.activeElement;if(!items.length)return;if(!items.includes(active)){items[0].focus();return;}const a=active.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;const candidates=items.filter(el=>el!==active).map(el=>{const r=el.getBoundingClientRect(),x=r.left+r.width/2-ax,y=r.top+r.height/2-ay;const primary=key==='ArrowRight'?x:key==='ArrowLeft'?-x:key==='ArrowDown'?y:-y;if(primary<=0)return null;const cross=key.startsWith('ArrowLeft')||key.startsWith('ArrowRight')?Math.abs(y):Math.abs(x);return{el,score:primary+cross*2.25};}).filter(Boolean).sort((x,y)=>x.score-y.score);(candidates[0]?.el||items[0]).focus();}
function galleryStep(delta){const gallery=document.querySelector('[data-gallery]');if(!gallery)return false;const photos=JSON.parse(gallery.dataset.photos||'[]');if(photos.length<2)return true;let index=Number(gallery.dataset.index||0);index=(index+delta+photos.length)%photos.length;gallery.dataset.index=String(index);gallery.querySelector('[data-gallery-image]').src=photos[index];gallery.querySelector('[data-gallery-current]').textContent=String(index+1);return true;}
const tvFeed=document.querySelector('[data-tv-reel-feed]');
const tvSlides=tvFeed?[...tvFeed.querySelectorAll('[data-tv-slide]')]:[];
function reelIndex(){return tvFeed?Math.max(0,Math.min(tvSlides.length-1,Number(tvFeed.dataset.currentIndex??Math.round(tvFeed.scrollTop/Math.max(1,tvFeed.clientHeight))))):0;}
function updateReelPosition(index=Math.round(tvFeed.scrollTop/Math.max(1,tvFeed.clientHeight))){if(!tvFeed||!tvSlides.length)return;index=Math.max(0,Math.min(tvSlides.length-1,index));tvFeed.dataset.currentIndex=String(index);tvSlides.forEach((slide,i)=>{slide.setAttribute('aria-current',String(i===index));const position=slide.querySelector('[data-tv-position]');if(position)position.textContent=(i+1)+' / '+tvSlides.length;});}
function stepListing(delta){if(!tvFeed||!tvSlides.length)return;const index=reelIndex(),target=index+delta;if(target<0){if(tvFeed.dataset.previousPageUrl)location.href=tvFeed.dataset.previousPageUrl;return;}if(target>=tvSlides.length){if(tvFeed.dataset.nextPageUrl)location.href=tvFeed.dataset.nextPageUrl;return;}updateReelPosition(target);tvFeed.scrollTo({top:target*tvFeed.clientHeight,behavior:'instant'});tvSlides[target].querySelector('[data-tv-open]')?.focus({preventScroll:true});}
function stepReelPhoto(delta){if(!tvFeed||!tvSlides.length)return;const slide=tvSlides[reelIndex()],controls=slide?.querySelector('[data-tv-photo-list]');if(!controls)return;const photos=JSON.parse(controls.dataset.tvPhotoList||'[]');if(photos.length<2)return;const index=(Number(slide.dataset.photoIndex||0)+delta+photos.length)%photos.length;slide.dataset.photoIndex=String(index);const image=slide.querySelector('[data-tv-reel-image]');image.src=photos[index];image.alt=slide.querySelector('h1').textContent+' · zdjęcie '+(index+1);controls.querySelector('[data-tv-photo-count]').textContent=(index+1)+' / '+photos.length;}
if(tvFeed&&tvSlides.length){const requested=tvFeed.dataset.startIndex==='ostatnie'?tvSlides.length-1:Number(tvFeed.dataset.startIndex||0);tvFeed.scrollTop=Math.max(0,Math.min(tvSlides.length-1,requested))*tvFeed.clientHeight;updateReelPosition(requested);tvFeed.addEventListener('scroll',()=>updateReelPosition(),{passive:true});}
document.addEventListener('keydown',event=>{lastInput=Date.now();if(document.querySelector('.tv-offline'))return;const input=event.target.matches('input,textarea,select');if(event.key==='Escape'||event.keyCode===10009||event.keyCode===461||event.key==='Backspace'&&!input){event.preventDefault();const back=document.querySelector('[data-back]');if(back)location.href=back.href;else location.href=tvRoot;return;}if(event.target.matches('textarea'))return;if(input&&['ArrowLeft','ArrowRight'].includes(event.key))return;const inSideNav=Boolean(event.target.closest('.tv-side'));if(tvFeed&&!inSideNav&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();if(event.key==='ArrowUp')stepListing(-1);else if(event.key==='ArrowDown')stepListing(1);else stepReelPhoto(event.key==='ArrowRight'?1:-1);return;}const gallery=document.querySelector('[data-gallery]');if(gallery?.contains(document.activeElement)&&event.key==='ArrowLeft'){event.preventDefault();galleryStep(-1);return;}if(gallery?.contains(document.activeElement)&&event.key==='ArrowRight'){event.preventDefault();galleryStep(1);return;}if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();moveFocus(event.key);}});
document.addEventListener('click',async event=>{const back=event.target.closest('[data-back]');if(back){event.preventDefault();location.href=back.href;return;}const listingStep=event.target.closest('[data-tv-list-prev],[data-tv-list-next]');if(listingStep){event.preventDefault();stepListing(listingStep.hasAttribute('data-tv-list-next')?1:-1);return;}const photoStep=event.target.closest('[data-tv-photo-prev],[data-tv-photo-next]');if(photoStep){event.preventDefault();stepReelPhoto(photoStep.hasAttribute('data-tv-photo-next')?1:-1);return;}const button=event.target.closest('[data-gallery-prev],[data-gallery-next]');if(button){event.preventDefault();galleryStep(button.hasAttribute('data-gallery-next')?1:-1);return;}const phone=event.target.closest('[data-phone]');if(phone){event.preventDefault();phone.disabled=true;try{const response=await fetch(apiRoot+'/offers/'+encodeURIComponent(phone.dataset.phone)+'/phone');if(!response.ok)throw new Error();const result=await response.json();if(!result.phone)throw new Error();location.href='tel:'+result.phone;}catch{phone.disabled=false;phone.textContent='Telefon niedostępny';}return;}const favorite=event.target.closest('[data-favorite]');if(favorite){event.preventDefault();if(!body.dataset.user){location.href='/zaloguj?dalej='+encodeURIComponent(location.pathname+location.search);return;}favorite.disabled=true;try{const response=await fetch(apiRoot+'/favorites',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:favorite.dataset.favorite,add:true})});if(!response.ok)throw new Error();favorite.textContent='★ Zapisano ogłoszenie';favorite.classList.add('saved');}catch{favorite.disabled=false;alert('Nie udało się zapisać ogłoszenia. Ponów próbę.');}}});
document.querySelector('[data-tv-message]')?.addEventListener('submit',async event=>{event.preventDefault();const form=event.currentTarget,button=form.querySelector('[type="submit"]'),error=form.querySelector('[data-form-error]');button.disabled=true;error.hidden=true;try{const response=await fetch(apiRoot+'/offers/'+encodeURIComponent(form.dataset.listing)+'/message',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:form.elements.key.value,body:form.elements.body.value})});const result=await response.json();if(!response.ok)throw new Error(result.error||'Nie udało się wysłać wiadomości.');location.href=tvRoot+'/oferta/'+encodeURIComponent(form.dataset.slug)+'?wyslano=1&back='+encodeURIComponent(form.dataset.backUrl||tvRoot);}catch(err){error.textContent=err.message;error.hidden=false;error.focus();button.disabled=false;}});
if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('/tv-sw.js',{scope:'/tv/'}).catch(()=>{});
document.addEventListener('pointerdown',()=>{lastInput=Date.now();});
let logoutStarted=false;
async function expireSession() {
  if (!body.dataset.user || logoutStarted || Date.now()-lastInput <= 30*60*1000) return;
  logoutStarted=true;
  const lock=document.createElement('section');
  lock.className='tv-offline';
  lock.innerHTML='<h2>Sesja wygasła</h2><p>Kończenie sesji na tym telewizorze.</p><button class="tv-primary">Ponów wylogowanie</button>';
  document.querySelector('.tv-shell').hidden=true;
  document.body.append(lock);
  const retry=lock.querySelector('button');
  async function logout() {
    retry.disabled=true;
    try {
      const response=await fetch(apiRoot+'/auth/logout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
      if (!response.ok) throw new Error();
      location.replace(tvRoot+'?logout=1');
    } catch {
      lock.querySelector('p').textContent='Połącz telewizor z internetem i ponów wylogowanie.';
      retry.disabled=false;
      retry.focus();
    }
  }
  retry.addEventListener('click',logout);
  await logout();
}
setInterval(expireSession,30000);
function showOffline(){if(document.querySelector('.tv-offline'))return;const overlay=document.createElement('section');overlay.className='tv-offline';overlay.innerHTML='<h2>Brak połączenia</h2><p>Sprawdź internet w telewizorze i spróbuj ponownie.</p><button class="tv-primary" data-focus>Ponów ładowanie</button>';overlay.querySelector('button').addEventListener('click',()=>location.reload());document.body.append(overlay);overlay.querySelector('button').focus();}
window.addEventListener('offline',showOffline);
if(!navigator.onLine)showOffline();
else fetch('/healthz',{cache:'no-store'}).then(response=>{if(!response.ok)showOffline();}).catch(showOffline);
window.addEventListener('online',()=>{if(!logoutStarted)document.querySelector('.tv-offline')?.remove();});
if(location.search.includes('logout=1')){const note=document.createElement('p');note.className='tv-logout-note';note.textContent='Wylogowano po okresie bezczynności.';document.querySelector('.tv-hero')?.prepend(note);}
const initialTvFocus=(tvFeed&&tvSlides.length?tvSlides[reelIndex()]?.querySelector('[data-tv-open]'):null)||document.querySelector('[data-tv-open]')||document.querySelector('[data-focus]');initialTvFocus?.focus({preventScroll:true});
