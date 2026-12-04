"""Shared, page-local image viewer. Original image bytes and captions stay intact."""

LIGHTBOX_HTML = '''<dialog class="k-lightbox" aria-label="Image viewer"><div class="k-lightbox-bar"><span data-lb-count aria-live="polite"></span><button type="button" data-lb-prev aria-label="Previous image">‹</button><button type="button" data-lb-next aria-label="Next image">›</button><button type="button" data-lb-zoom aria-pressed="false">Zoom in</button><button type="button" data-lb-close aria-label="Close image viewer">×</button></div><div class="k-lightbox-view"><img alt=""></div><p class="k-lightbox-caption"></p><p class="k-meta" data-lb-status role="status"></p></dialog>'''

LIGHTBOX_CSS = '''
.kz .k-image-open{display:block;width:100%;padding:0;border:0;background:transparent;cursor:zoom-in;color:inherit}
.kz .k-card-media>.k-image-open{height:100%}
.kz .k-lightbox{position:fixed;inset:0;width:calc(100vw - 32px);height:calc(100dvh - 32px);max-width:none;max-height:none;margin:auto;padding:16px;background:#111;color:#fff;border:1px solid #555}
.kz .k-lightbox[open]{display:flex;flex-direction:column;gap:12px}
.kz .k-lightbox::backdrop{background:rgb(0 0 0 / 88%)}
.kz .k-lightbox-bar{display:flex;align-items:center;gap:8px;flex-shrink:0}
.kz .k-lightbox-bar>span{margin-right:auto;font-size:14px}
.kz .k-lightbox-bar button{min-width:44px;padding:6px 12px;background:#111;color:#fff}
.kz .k-lightbox-view{flex:1;min-height:0;overflow:auto;position:relative;overscroll-behavior:contain}
.kz .k-lightbox-view img{position:absolute;inset:0;margin:auto;display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;cursor:zoom-in}
.kz .k-lightbox.k-zoomed .k-lightbox-view{display:block}
.kz .k-lightbox.k-zoomed img{position:static;margin:0;max-width:none;max-height:none;cursor:zoom-out}
.kz .k-lightbox-caption{font-size:14px;line-height:22px;max-height:15vh;overflow:auto;flex-shrink:0}
@media(max-width:479px){.kz .k-lightbox{width:100vw;height:100dvh;padding:10px;border:0}.kz .k-lightbox-bar{gap:4px}.kz .k-lightbox-bar button{padding:6px 8px}}
'''.replace('\n', '')

LIGHTBOX_JS = '''
(()=>{const r=document.querySelector('[data-kennie-prototype]'),d=r&&r.querySelector('.k-lightbox');if(!d)return;
const controls=[...r.querySelectorAll('[data-lightbox]')],items=[],seen=new Map();
controls.forEach(b=>{const src=b.dataset.lightbox;if(!seen.has(src)){seen.set(src,items.length);items.push({src,alt:b.querySelector('img')?.alt||b.getAttribute('aria-label'),caption:b.closest('figure')?.querySelector('figcaption')?.innerText.trim()||''});}});
const q=s=>d.querySelector(s),im=q('img'),zoom=q('[data-lb-zoom]'),view=q('.k-lightbox-view');let index=0,opener,overflow;
function reset(){d.classList.remove('k-zoomed');zoom.textContent='Zoom in';zoom.setAttribute('aria-pressed','false');view.scrollTop=view.scrollLeft=0;}
function show(n){index=(n+items.length)%items.length;reset();const x=items[index];im.alt=x.alt;q('[data-lb-status]').textContent='Loading image…';im.src=x.src;q('.k-lightbox-caption').textContent=x.caption;q('[data-lb-count]').textContent=(index+1)+' / '+items.length;q('[data-lb-prev]').hidden=q('[data-lb-next]').hidden=items.length<2;}
function close(){d.close();}
controls.forEach(b=>b.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||typeof d.showModal!=='function')return;e.preventDefault();opener=b;overflow=document.documentElement.style.overflow;show(seen.get(b.dataset.lightbox));d.showModal();document.documentElement.style.overflow='hidden';q('[data-lb-close]').focus();}));
q('[data-lb-close]').onclick=close;q('[data-lb-prev]').onclick=()=>show(index-1);q('[data-lb-next]').onclick=()=>show(index+1);
function toggle(){const on=d.classList.toggle('k-zoomed');zoom.textContent=on?'Fit image':'Zoom in';zoom.setAttribute('aria-pressed',String(on));}
zoom.onclick=toggle;im.onclick=toggle;im.onload=()=>q('[data-lb-status]').textContent='';im.onerror=()=>q('[data-lb-status]').textContent='Image could not be loaded.';
d.addEventListener('close',()=>{document.documentElement.style.overflow=overflow||'';reset();opener?.focus({preventScroll:true});});
d.addEventListener('click',e=>{const b=d.getBoundingClientRect();if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)||e.target===view)close();});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}});
})();
'''.replace('\n', '')
