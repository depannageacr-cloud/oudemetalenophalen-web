(()=>{
 const $=s=>document.querySelector(s), config=window.siteContact||{};
 const menu=$('.menu'),nav=$('#navigation');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Menu openen':'Menu sluiten');nav.classList.toggle('open',!open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}))}
 const dialog=$('#contact-dialog');if(!dialog)return;
 function contact(kind){
  if(config.ready&&kind==='Bellen'&&config.phone){window.location.href='tel:'+config.phone;return}
  if(config.ready&&kind==='WhatsApp'&&config.whatsapp){window.location.href='https://wa.me/'+config.whatsapp.replace(/\D/g,'');return}
  $('#dialog-title').textContent=kind;$('#dialog-text').textContent='De definitieve contactgegevens zijn nog niet beschikbaar. Er wordt nog geen aanvraag verstuurd.';dialog.showModal();
 }
 document.querySelectorAll('.demo-call').forEach(b=>b.addEventListener('click',()=>contact('Bellen')));
 document.querySelectorAll('.demo-whatsapp').forEach(b=>b.addEventListener('click',()=>contact('WhatsApp')));
 $('.close').addEventListener('click',()=>dialog.close());$('#dialog-link').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
