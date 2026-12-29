(function(){
  if(window.__DYFI_CHATBOT_MOUNTED__) return;
  window.__DYFI_CHATBOT_MOUNTED__=true;
  var assetRoot=(document.currentScript&&document.currentScript.src||'').replace(/assets\/js\/chatbot\.js(?:\?.*)?$/,'');
  function mount(){
    if(document.querySelector('df-messenger')) return;
    var css=document.createElement('style');
    css.textContent='df-messenger{position:fixed!important;z-index:9998!important;right:16px!important;bottom:16px!important;--df-messenger-button-titlebar-color:#D50000;--df-messenger-button-titlebar-font-color:#fff;--df-messenger-chat-background-color:#fff;--df-messenger-font-color:#222;--df-messenger-send-icon:#D50000;--df-messenger-user-message:#D50000;--df-messenger-bot-message:#f2f2f2;--df-messenger-chat-window-width:360px;--df-messenger-chat-window-height:520px}@media(max-width:600px){df-messenger{right:10px!important;bottom:10px!important;--df-messenger-chat-window-width:calc(100vw - 20px);--df-messenger-chat-window-height:min(72dvh,560px)}}';
    document.head.appendChild(css);
    var el=document.createElement('df-messenger');
    el.setAttribute('intent','WELCOME');el.setAttribute('chat-title','DYFI Tamilnadu');
    el.setAttribute('agent-id','5b378a03-accb-407c-8e12-e15b8602d3cd');
    el.setAttribute('language-code','en');el.setAttribute('chat-icon',assetRoot+'assets/images/red.png');
    document.body.appendChild(el);
    if(!window.__DYFI_DF_SCRIPT__){window.__DYFI_DF_SCRIPT__=true;var s=document.createElement('script');s.src='https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1';s.async=true;document.head.appendChild(s);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();