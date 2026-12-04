'use strict';
// Inscrição via checkout direto. A única animação visual está no CSS.
// O Pixel original só é iniciado após escolha expressa nas preferências.
(() => {
  const key = 'dzap-marketing-consent';
  try { if (localStorage.getItem(key) !== 'accepted') return; } catch { return; }
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init','1726442425123804');
  fbq('track','PageView');
})();


// Carrossel manual, circular: cinco cards, um por clique, sem autoplay.
(() => {
  const track = document.querySelector('.carousel-track');
  const prev = document.querySelector('.carousel-prev');
  const next = document.querySelector('.carousel-next');
  if (!track || !prev || !next) return;
  next.addEventListener('click', () => track.append(track.firstElementChild));
  prev.addEventListener('click', () => track.prepend(track.lastElementChild));
})();

// V8 — carrossel independente para mobile, sem animação automática.
(() => {
  const root = document.querySelector('.mobile-speakers-carousel');
  if (!root) return;
  const track = root.querySelector('.mobile-carousel-track');
  root.querySelector('.mobile-carousel-next').addEventListener('click', () => track.append(track.firstElementChild));
  root.querySelector('.mobile-carousel-prev').addEventListener('click', () => track.prepend(track.lastElementChild));
})();
