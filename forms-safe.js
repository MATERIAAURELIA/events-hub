/* forms-safe.js · Dec 31 2026. FormSubmit's web address was suspended Dec 30, so no form depends on it any more.
   Every form is locked in the visitor's browser and kept in our own Google store; only scripts/form-inbox.py on Marcus's Mac can open it.
   It then lands in the Earth Harmony inbox. Load this BEFORE any other script on the page. */
(function(){
  var STORE='https://script.google.com/macros/s/AKfycbzzu1jXVtwDuHyBThe62Ipc10UzBJkDQDACGZfe5oEF9jXIUl3qtGjbJD2c3IW_q4EjKQ/exec',PUB='MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvmGAYV+VRuRV3zOOd2ua0AH0sRQ8DUc1AqbajEEcz6cfjCZ9Y3EIeOQVVRAMZm+/S6C9ajv4ii8me0188XtW8XudeUiTtkCFd4Y18Rx+EAkEm8YW14rzvkVIfra/1/kqcr2+AEKyHbOSnO+DMtJh9YkP1faDxKw01VN+ZKr+8Jy4LlOiKNs0frv/O9kG4PkQkCyp1ZzTFyh1HZy6QU3MVLkxhQPJlm8HAwVE2K/VOCiTrRMYylyxw7oG164X8MdADuF91t2fzVYW4q055h9J5heQCJw0Pwq/5PKqz4+T7ByQbiz3QZf5NTedm420aph2GXq8o6Wb+fpm3NppVYV+TQIDAQAB',SHARDS=8,real=window.fetch.bind(window);
  var OURS=/formsubmit\.co\/(ajax\/)?68bf44fd6c680760a90740f0fc752510/;
  var bin=function(b){return Uint8Array.from(atob(b),function(c){return c.charCodeAt(0)})},b64=function(a){var s='';new Uint8Array(a).forEach(function(x){s+=String.fromCharCode(x)});return btoa(s)};
  function limit(p,ms){return Promise.race([p,new Promise(function(_,n){setTimeout(function(){n(new Error('slow'))},ms)})])}
  async function lock(o){
    var k=await crypto.subtle.importKey('spki',bin(PUB),{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']),a=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
    return{t:Date.now(),k:b64(await crypto.subtle.encrypt({name:'RSA-OAEP'},k,await crypto.subtle.exportKey('raw',a))),iv:b64(iv),d:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},a,new TextEncoder().encode(JSON.stringify(o))))};
  }
  async function read(key){var j=await(await real(STORE+'?key='+key+'&cb='+Date.now()+Math.random())).json();return Array.isArray(j)?j:(j&&Array.isArray(j.value)?j.value:[])}
  async function save(o){
    o._page=location.hostname+location.pathname; var row=await lock(o),key='site-forms-'+Math.floor(Math.random()*SHARDS);
    for(var n=0;n<3;n++){
      var l=await read(key); if(l.some(function(x){return x.d===row.d}))return true;
      await real(STORE,{method:'POST',body:JSON.stringify({key:key,value:l.concat(row).slice(-40)})});
      if((await read(key)).some(function(x){return x.d===row.d}))return true;
    }
    throw new Error('not saved');
  }
  function obj(b){var o={};if(typeof b==='string'){try{return JSON.parse(b)}catch(e){return{message:b}}}
    if(b&&b.forEach)b.forEach(function(v,k){if(typeof v!=='string'||v==='')return;o[k]=o[k]?o[k]+' + '+v:v});return o}
  window.fetch=function(u,opt){
    var url=typeof u==='string'?u:(u&&u.url)||'';
    if(!OURS.test(url))return real(u,opt);
    var o=obj(opt&&opt.body); if(o._honey)return Promise.resolve(new Response('{"success":"true"}',{status:200}));
    return limit(save(o),30000).then(function(){return new Response('{"success":"true"}',{status:200,headers:{'Content-Type':'application/json'}})});
  };
  document.addEventListener('submit',function(e){
    var f=e.target; if(e.defaultPrevented||!f||!OURS.test(f.getAttribute('action')||''))return; e.preventDefault();
    var o=obj(new FormData(f)),b=f.querySelector('[type=submit],button:not([type=button])'),t=b&&b.textContent; if(o._honey)return;
    var next=o._next; delete o._next; if(b){b.disabled=true;b.textContent='Sending...'}
    limit(save(o),30000).then(function(){ if(next)location.href=next; else if(b)b.textContent='Sent. Thank you.' }).catch(function(){
      if(b){b.disabled=false;b.textContent=t}
      var m=f.querySelector('.fs-msg')||f.appendChild(Object.assign(document.createElement('p'),{className:'fs-msg'})),a=document.createElement('a');
      m.textContent='That did not go through. Your answers are still here. ';a.textContent='Tap to send them by email instead';
      a.href='mailto:earthharmonysoundhealing@gmail.com?subject='+encodeURIComponent(o._subject||'Website form')+'&body='+encodeURIComponent(Object.keys(o).filter(function(k){return k[0]!=='_'}).map(function(k){return k+': '+o[k]}).join('\n'));m.appendChild(a);
    });
  });
})();
