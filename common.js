// Edit WA_NUMBER (international, no +) to turn on WhatsApp buttons.
window.SITE={WA_NUMBER:"",IG:"https://www.instagram.com/pixelstation.me",TT:"https://www.tiktok.com/@pixelyfykn0",YT:"https://www.youtube.com/@PixelStation-101"};
document.querySelectorAll('[data-contact]').forEach(a=>{const t=encodeURIComponent(a.dataset.contact);a.href=SITE.WA_NUMBER?`https://wa.me/${SITE.WA_NUMBER}?text=${t}`:SITE.IG;a.target="_blank";a.rel="noopener"});
function download(bytes,name,type){const b=new Blob([bytes],{type});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function readBuf(f){return new Promise((r,j)=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=j;x.readAsArrayBuffer(f)})}
function parseRanges(s,max){const out=[];s.split(/[,،]/).forEach(p=>{p=p.trim();if(!p)return;const m=p.match(/^(\d+)(?:\s*-\s*(\d+))?$/);if(!m)throw new Error('صيغة غلط: '+p);let a=+m[1],b=m[2]?+m[2]:a;if(a<1||b>max||a>b)throw new Error('رقم خارج الحدود: '+p);for(let i=a;i<=b;i++)out.push(i-1)});return out}
// Social row in every footer
(function(){const f=document.querySelector('footer');if(!f)return;
f.querySelectorAll('a[href*="instagram.com"],a[href*="tiktok.com"],a[href*="youtube.com"]').forEach(a=>a.remove());
const S={facebook:["https://www.facebook.com/profile.php?id=61597126853667","#1877f2","فيسبوك",'<path fill="#fff" d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.5 1.600-1.500H16.600V4.400c-.3 0-1.200-.1-2.200-.1-2.300 0-3.900 1.400-3.900 4v2.200H8v3h2.500V21z"/>'],
instagram:[SITE.IG,"linear-gradient(45deg,#f9a825,#e91e63 55%,#7b1fa2)","إنستجرام",'<rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.3" cy="7.7" r="1" fill="#fff"/>'],
tiktok:[SITE.TT,"#000","تيك توك",'<path fill="#fff" d="M16 4.500c.3 1.900 1.400 3 3.300 3.200v2.500c-1.200 0-2.300-.4-3.300-1v5.400c0 3-2.300 5-5 5-2.800 0-4.800-2.200-4.800-4.700 0-3 2.600-5 5.600-4.600v2.600c-1.500-.4-2.900.5-2.900 2 0 1.100.9 2 2 2 1.300 0 2.100-.9 2.100-2.300V4.500z"/>'],
youtube:[SITE.YT,"#e62117","يوتيوب",'<rect x="4.500" y="7" width="15" height="10" rx="3" fill="#fff"/><path fill="#e62117" d="M10.500 9.700v4.600l4-2.300z"/>']};
const w=document.createElement('div');w.style.cssText='margin:0 0 1.2rem';
w.innerHTML='<p style="margin-bottom:.8rem">تابعنا على منصات التواصل</p><div style="display:flex;gap:.9rem;justify-content:center">'+Object.values(S).map(([u,bg,t,svg])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" style="margin:0;width:2.6rem;height:2.6rem;border-radius:.6rem;background:${bg};display:grid;place-items:center"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${svg}</svg></a>`).join('')+'</div>';
f.prepend(w)})();
