// Two possible entry points share one QR and one announcement surface.
(()=>{
 const scriptURL=document.currentScript.src;
 const stylesheet=document.createElement('link');stylesheet.rel='stylesheet';stylesheet.href=new URL('contact.css',scriptURL);document.head.append(stylesheet);
 const codeURL=new URL('assets/wechat.svg',scriptURL),wechat='DIVIDE_99',email='66666.char@gmail.com';
 const english=()=>document.documentElement.lang==='en';
 const groups=[];let active,timer;
 const preview=document.createElement('div');preview.className='contact-qr';preview.id='wechat-preview';preview.hidden=true;preview.setAttribute('role','tooltip');preview.setAttribute('translate','no');
 const hint=document.createElement('span'),card=new Image();card.hidden=true;preview.append(hint,card);
 card.onload=()=>{hint.hidden=true;card.hidden=false;position()};card.src=codeURL;
 const status=document.createElement('div');status.className='contact-message';status.setAttribute('translate','no');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 function position(){
  if(preview.hidden||!active)return;
  const r=active.getBoundingClientRect(),w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
  if(r.bottom<=0||r.top>=h)return dismiss();
  const above=r.top>h-r.bottom&&r.top>=preview.offsetHeight+8;
  preview.style.left=Math.max(8,Math.min(r.left+(r.width-preview.offsetWidth)/2,w-preview.offsetWidth-8))+'px';
  preview.style.top=(above?Math.ceil(r.top)-preview.offsetHeight:Math.floor(r.bottom))+'px';
 }
 function show(button){if(active&&active!==button)active.removeAttribute('aria-describedby');active=button;preview.hidden=false;button.setAttribute('aria-describedby',preview.id);position()}
 function dismiss(){preview.hidden=true;active?.removeAttribute('aria-describedby');active=null}
 function leave(e){if(!active)return;if(!active.contains(e.relatedTarget)&&!preview.contains(e.relatedTarget)&&!active.matches(':focus-visible'))dismiss()}
 function message(zh,en){clearTimeout(timer);status.textContent=english()?en:zh;timer=setTimeout(()=>{status.textContent=''},4600)}
 function fallbackCopy(){
  let copied=false;const copy=e=>{if(!e.clipboardData)return;e.preventDefault();e.clipboardData.setData('text/plain',wechat);copied=true};
  document.addEventListener('copy',copy,{once:true});try{return document.execCommand('copy')&&copied}catch{return false}finally{document.removeEventListener('copy',copy)}
 }
 async function copy(){try{await navigator.clipboard.writeText(wechat)}catch{if(!fallbackCopy()){message('浏览器未允许复制，请允许访问剪贴板后重试。','Allow clipboard access and try again.');return}}message('微信号已复制。','WeChat ID copied.')}
 function labels(){
  for(const group of groups){group.setAttribute('aria-label',english()?'Contact':'联系方式');group.querySelector('[data-contact=wechat]').setAttribute('aria-label',english()?'Copy WeChat ID':'复制微信号');group.querySelector('[data-contact=gmail]').setAttribute('aria-label',english()?'Email 99 at Gmail':'发邮件到 Gmail')}
  card.alt=english()?'Scan in WeChat to add me':'用微信扫码添加好友';hint.textContent=english()?'Click to copy WeChat ID':'点击复制微信号';status.textContent='';position();
 }
 function mountGroup(target){
  if(!target)return;
  const group=document.createElement('div');group.className='contact-icons';group.setAttribute('role','group');group.setAttribute('translate','no');group.innerHTML=`
    <button type="button" data-contact="wechat">
      <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" fill-rule="evenodd">
        <path d="M12.7 3.4C6.4 3.4 1.3 7.6 1.3 12.8c0 3.1 1.7 5.7 4.4 7.5l-1 4 4.6-2.4a15 15 0 0 0 3.3.4c-.2-.7-.3-1.5-.3-2.2 0-5.1 4.6-9.1 10.5-9.1h.9C22.7 6.6 18.2 3.4 12.7 3.4ZM8.8 8.6a1.5 1.5 0 1 0 .01 3 1.5 1.5 0 0 0-.01-3Zm7.6 0a1.5 1.5 0 1 0 .01 3 1.5 1.5 0 0 0-.01-3Z"/>
        <path d="M22 12.4c-4.9 0-8.9 3.4-8.9 7.6s4 7.6 8.9 7.6c1 0 2-.1 2.9-.4l3.7 2-.9-3.3c2-1.4 3.2-3.5 3.2-5.9 0-4.2-4-7.6-8.9-7.6Zm-3.1 4.2a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5Zm6.2 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5Z"/>
      </svg>
    </button>
    <button type="button" data-contact="gmail">
      <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
        <path d="M2.4 8.4a2.7 2.7 0 0 1 4.3-2.2l9.3 7 9.3-7a2.7 2.7 0 0 1 4.3 2.2v15.9a2 2 0 0 1-2 2H24V14.4l-8 6-8-6v11.9H4.4a2 2 0 0 1-2-2Z"/>
      </svg>
    </button>`;
  const chat=group.querySelector('[data-contact=wechat]'),mail=group.querySelector('[data-contact=gmail]');
  chat.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(chat)});chat.addEventListener('pointerleave',leave);
  chat.addEventListener('focus',()=>{if(chat.matches(':focus-visible'))show(chat)});chat.addEventListener('blur',dismiss);chat.onclick=copy;
  mail.onclick=()=>{location.href='mailto:'+email};target.prepend(group);groups.push(group);
 }
 function mount(){mountGroup(document.querySelector('#folio-foot .dock-actions'));mountGroup(document.getElementById('about-contact'));document.body.append(preview,status);labels();new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
 preview.addEventListener('pointerleave',leave);addEventListener('scroll',position,{passive:true});addEventListener('resize',position);document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
