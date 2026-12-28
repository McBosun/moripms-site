(function(){
'use strict';
var C=window.MORI||{},$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var t0=Date.now();

/* sign-in links and direct contact details */
$$('[data-app]').forEach(function(a){a.href=C.APP_URL||'#'});
(function(){var d=$('#direct'),h='';
  if(C.WHATSAPP)h+='<a href="https://wa.me/'+encodeURIComponent(C.WHATSAPP)+'" rel="noopener">WhatsApp us</a>';
  if(C.PHONE)h+='<a href="tel:'+encodeURIComponent(C.PHONE)+'">'+esc(C.PHONE)+'</a>';
  if(C.EMAIL)h+='<a href="mailto:'+encodeURIComponent(C.EMAIL)+'">'+esc(C.EMAIL)+'</a>';
  if(d)d.innerHTML=h})();
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fallback(){var b=[];if(C.WHATSAPP)b.push('<a href="https://wa.me/'+encodeURIComponent(C.WHATSAPP)+'">WhatsApp</a>');if(C.EMAIL)b.push('<a href="mailto:'+encodeURIComponent(C.EMAIL)+'">'+esc(C.EMAIL)+'</a>');if(C.PHONE)b.push('<a href="tel:'+encodeURIComponent(C.PHONE)+'">'+esc(C.PHONE)+'</a>');return b.length?' You can also reach us on '+b.join(' or ')+'.':''}

/* mobile menu */
var mb=$('#menuBtn'),nav=$('#nav');
if(mb)mb.addEventListener('click',function(){var o=nav.classList.toggle('show');mb.setAttribute('aria-expanded',o?'true':'false')});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('show');mb.setAttribute('aria-expanded','false')})});

/* server calls */
function api(body){return fetch(C.API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json()})}

/* quote form */
var qf=$('#qf'),qm=$('#qmsg'),qb=$('#qbtn');
function qshow(cls,html){qm.innerHTML='<div class="msg '+cls+'">'+html+'</div>';qm.scrollIntoView({block:'nearest',behavior:'smooth'})}
if(qf)qf.addEventListener('submit',function(e){
  e.preventDefault();qm.innerHTML='';
  var d={},fd=new FormData(qf);fd.forEach(function(v,k){if(k!=='feat')d[k]=String(v).trim()});
  d.features=$$('input[name=feat]:checked',qf).map(function(x){return x.value});d.t=Date.now()-t0;
  if(!d.business_name||!d.contact_name||!d.email||!d.business_type){qshow('err','Please fill in your business name, your name, your email and the type of business.');return}
  qb.disabled=true;qb.textContent='Sending…';
  api({action:'quote',data:d}).then(function(r){
    if(r&&r.ok){qf.reset();qm.innerHTML='';qf.innerHTML='<div class="msg ok" style="font-size:18px">Thank you, '+esc(d.contact_name.split(' ')[0])+'. Your request is in.</div><p>Your reference is <b>'+esc(r.ref)+'</b>. We will contact you'+(d.preferred_contact?' by '+esc(d.preferred_contact.toLowerCase()):'')+' at '+esc(d.email)+' with your quote.</p><p><button class="btn teal" type="button" data-chat>Chat with us now</button></p>';bindChat()}
    else{qshow('err',esc((r&&r.error)||'Something went wrong. Please try again.')+fallback());qb.disabled=false;qb.textContent='Send my request'}
  }).catch(function(){qshow('err','We could not send your request just now. Please try again in a moment.'+fallback());qb.disabled=false;qb.textContent='Send my request'})
});

/* chat widget */
var chat=$('#chat'),btn=$('#chatBtn'),dot=$('#chatDot'),msgs=$('#msgs'),pre=$('#pre'),snd=$('#send'),ci=$('#ci');
var st=null,after=0,seen={},unread=0,isOpen=false,timer=null;
try{st=JSON.parse(localStorage.getItem('mori_chat')||'null')}catch(e){st=null}
function save(){try{if(st)localStorage.setItem('mori_chat',JSON.stringify(st));else localStorage.removeItem('mori_chat')}catch(e){}}
function add(m){if(seen[m.id])return;seen[m.id]=1;var d=document.createElement('div');d.className='m '+(m.sender==='visitor'?'v':m.sender==='agent'?'a':'s');d.textContent=m.body;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function note(t){var d=document.createElement('div');d.className='m s';d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function badge(){if(unread>0&&!isOpen){dot.style.display='inline-flex';dot.textContent=unread}else dot.style.display='none'}
function ui(){var has=!!st;pre.style.display=has?'none':'block';snd.style.display=has?'flex':'none'}
function poll(){
  if(!st)return;
  api({action:'chat_poll',thread:st.thread,token:st.token,after:after}).then(function(r){
    if(!r||!r.ok){if(r&&/no longer available/i.test(r.error||'')){st=null;save();after=0;seen={};msgs.innerHTML='';ui();note('This chat has ended. You can start a new one.')}return}
    r.messages.forEach(function(m){add(m);after=Math.max(after,m.id);if(m.sender==='agent'&&!isOpen)unread++});badge()
  }).catch(function(){})
}
function loop(){clearTimeout(timer);if(st)poll();timer=setTimeout(loop,isOpen?4000:20000)}
function openChat(){isOpen=true;unread=0;badge();chat.classList.add('open');btn.style.display='none';ui();if(!st&&!msgs.children.length)note('Hi! Ask us anything about Mori-PMS. We usually reply here, and we can follow up by email or phone if you leave your details.');if(st)loop();setTimeout(function(){(st?ci:$('#cm')).focus()},50)}
function closeChat(){isOpen=false;chat.classList.remove('open');btn.style.display='flex';loop()}
function bindChat(){$$('[data-chat]').forEach(function(b){if(!b._b){b._b=1;b.addEventListener('click',openChat)}})}
btn.addEventListener('click',openChat);$('#chatX').addEventListener('click',closeChat);bindChat();
pre.addEventListener('submit',function(e){e.preventDefault();var m=$('#cm').value.trim();if(!m)return;var b=pre.querySelector('button');b.disabled=true;
  api({action:'chat_start',name:$('#cn').value,contact:$('#cc').value,message:m,page:location.pathname}).then(function(r){
    b.disabled=false;
    if(r&&r.ok){st={thread:r.thread,token:r.token};save();after=0;seen={};msgs.innerHTML='';$('#cm').value='';ui();loop();ci.focus()}
    else note((r&&r.error)||'We could not start the chat. Please try the quote form.'+fallback().replace(/<[^>]+>/g,''))
  }).catch(function(){b.disabled=false;msgs.insertAdjacentHTML('beforeend','<div class="m s">Chat is unavailable right now. Please use the quote form.'+fallback()+'</div>');msgs.scrollTop=msgs.scrollHeight})
});
snd.addEventListener('submit',function(e){e.preventDefault();var m=ci.value.trim();if(!m||!st)return;ci.value='';
  api({action:'chat_send',thread:st.thread,token:st.token,message:m}).then(function(r){
    if(r&&r.ok)poll();else{note((r&&r.error)||'That message could not be sent.');if(r&&/no longer available/i.test(r.error||'')){st=null;save();ui()}}
  }).catch(function(){note('That message could not be sent. Please check your connection.')})
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen)closeChat()});
if(st){loop()}
})();
