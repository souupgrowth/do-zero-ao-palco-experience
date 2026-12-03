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


// Carrossel desktop dos palestrantes
(() => {
  const viewport = document.querySelector('.carousel-viewport');
  const track = document.querySelector('.carousel-track');
  const prev = document.querySelector('.carousel-prev');
  const next = document.querySelector('.carousel-next');
  if (!viewport || !track || !prev || !next) return;
  const cards = Array.from(track.children);
  let index = 0;

  function stepSize() {
    if (cards.length < 2) return cards[0]?.getBoundingClientRect().width || 0;
    const a = cards[0].getBoundingClientRect();
    const b = cards[1].getBoundingClientRect();
    return b.left - a.left;
  }

  function visibleCount() {
    return window.innerWidth > 600 ? 5 : 1;
  }

  function maxIndex() {
    return Math.max(0, cards.length - visibleCount());
  }

  function update() {
    const step = stepSize();
    track.style.transform = `translateX(${-index * step}px)`;
    prev.disabled = index <= 0;
    next.disabled = index >= maxIndex();
  }

  prev.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    update();
  });

  next.addEventListener('click', () => {
    index = Math.min(maxIndex(), index + 1);
    update();
  });

  window.addEventListener('resize', () => {
    index = Math.min(index, maxIndex());
    update();
  });

  update();
})();
