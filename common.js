// Edit WA_NUMBER (international, no +) to turn on WhatsApp buttons.
window.SITE={WA_NUMBER:"",IG:"https://www.instagram.com/pixelstation.me",TT:"https://www.tiktok.com/@pixelyfykn0",YT:"https://www.youtube.com/@PixelStation-101"};
document.querySelectorAll('[data-contact]').forEach(a=>{const t=encodeURIComponent(a.dataset.contact);a.href=SITE.WA_NUMBER?`https://wa.me/${SITE.WA_NUMBER}?text=${t}`:SITE.IG;a.target="_blank";a.rel="noopener"});
function download(bytes,name,type){const b=new Blob([bytes],{type});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function readBuf(f){return new Promise((r,j)=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=j;x.readAsArrayBuffer(f)})}
function parseRanges(s,max){const out=[];s.split(/[,،]/).forEach(p=>{p=p.trim();if(!p)return;const m=p.match(/^(\d+)(?:\s*-\s*(\d+))?$/);if(!m)throw new Error('صيغة غلط: '+p);let a=+m[1],b=m[2]?+m[2]:a;if(a<1||b>max||a>b)throw new Error('رقم خارج الحدود: '+p);for(let i=a;i<=b;i++)out.push(i-1)});return out}
