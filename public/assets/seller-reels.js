for (const form of document.querySelectorAll('[data-reel-upload]')) {
  const recorder=form.querySelector('[data-record]');
  if (!recorder) continue;
  const input=form.elements.video;
  const preview=form.querySelector('[data-record-preview]');
  const label=form.querySelector('[data-record-label]');
  label.hidden=!('capture' in recorder);
  label.onclick=()=>recorder.click();
  recorder.onchange=()=>{
    if (!recorder.files.length) return;
    input.files=recorder.files;
    input.dispatchEvent(new Event('change'));
  };
  input.addEventListener('change',()=>{
    if (preview.src) URL.revokeObjectURL(preview.src);
    preview.hidden=!input.files.length;
    if (!preview.hidden) preview.src=URL.createObjectURL(input.files[0]);
    else preview.removeAttribute('src');
  });
}

// Count once per player, excluding time spent paused, seeking or in a hidden tab.
const players=new WeakSet();
document.addEventListener('playing',event=>{
  const video=event.target;
  if (!(video instanceof HTMLVideoElement)||players.has(video)||video.closest('.reel-card')?.querySelector('[data-api]')) return;
  const url=new URL(video.currentSrc||video.src,location.href);
  const match=url.pathname.match(/^(\/demo)?\/rolka\/([a-f0-9-]+)$/i);
  if (!match||match[1]||url.origin!==location.origin) return;
  const state={seconds:0,last:performance.now()};
  players.add(video);
  const count=()=>{
    if (state.counted) return;
    state.counted=true;
    video.removeEventListener('timeupdate',tick);
    fetch('/api/reels/'+match[2]+'/play',{method:'POST',keepalive:true}).catch(()=>{});
  };
  function tick() {
    const now=performance.now();
    if (!video.paused&&!video.seeking&&!document.hidden) state.seconds+=Math.min(.5,(now-state.last)/1000);
    state.last=now;
    if (state.seconds>=3) count();
  }
  video.addEventListener('playing',()=>{state.last=performance.now();});
  video.addEventListener('timeupdate',tick);
  video.addEventListener('ended',()=>{
    if (video.duration<=3 && !document.hidden && video.played.length===1 && video.played.start(0)<.1) count();
  });
},true);
