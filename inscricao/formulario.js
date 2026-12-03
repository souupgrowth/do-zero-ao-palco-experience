'use strict';
const form = document.querySelector('#registration-form');
const phone = document.querySelector('#whatsapp');
const message = document.querySelector('#form-message');
const button = form.querySelector('button');
button.disabled=false;
function showMessage(text){message.textContent=text;message.hidden=false;}
function normalizePhone(value){let digits=value.replace(/\D/g,'');if(digits.length===13 && digits.startsWith('55'))digits=digits.slice(2);if(digits.length===12 && digits.startsWith('55'))digits=digits.slice(2);return digits;}
phone.addEventListener('input',()=>phone.setCustomValidity(''));
phone.addEventListener('blur',()=>{const d=normalizePhone(phone.value);if(d.length===10||d.length===11){const split=d.length===11?7:6;phone.value='('+d.slice(0,2)+') '+d.slice(2,split)+'-'+d.slice(split);}});
form.addEventListener('submit',event=>{
 const digits=normalizePhone(phone.value);
 if(!/^[1-9]{2}\d{8,9}$/.test(digits)){event.preventDefault();phone.setCustomValidity('Informe o DDD e um número de WhatsApp válido.');phone.reportValidity();return;}
 const endpoint=window.INSCRICAO_ENDPOINT || '';
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)){event.preventDefault();showMessage('As inscrições ainda não estão disponíveis. Tente novamente mais tarde.');return;}
 form.action=endpoint;button.disabled=true;button.textContent='ENVIANDO INSCRIÇÃO…';
});
window.addEventListener('pageshow',()=>{button.disabled=false;button.innerHTML='QUERO GARANTIR MINHA VAGA <span aria-hidden="true">›</span>';});
