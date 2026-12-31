/* Shown only when someone arrives from one of our emails (utm_source=email). Marcus, Dec 31 2026: "if they click it they can't get back to the rest of the email." */
(function(){try{if(!/[?&]utm_source=email/.test(location.search))return}catch(e){return}
var U=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(U),b=document.createElement('button');b.type='button';b.textContent='← Back to your letter';
b.style.cssText='position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;border:0;border-radius:99px;padding:13px 24px;font:700 16px/1.25 "Nunito Sans",Arial,sans-serif;background:#e0b45a;color:#1a1408;box-shadow:0 6px 20px rgba(0,0,0,.45);max-width:88vw;width:max-content;cursor:pointer';
b.onclick=function(){if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'back-to-email',title:'Back to your letter',event:true});try{window.close()}catch(e){}if(history.length>1&&!b.dataset.t){b.dataset.t=1;history.back()}
setTimeout(function(){b.textContent=ios?'Your letter is still open: tap ✕, Done, or ◀ at the top of your screen':/Android/.test(U)?'Your letter is still open: use your phone’s back button':'Your letter is still open in your email tab'},500)};
function add(){document.body.appendChild(b)}document.body?add():addEventListener('DOMContentLoaded',add)})();
