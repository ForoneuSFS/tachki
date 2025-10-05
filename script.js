// бургер-меню
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.style.display === 'flex';
    menu.style.display = open ? 'none' : 'flex';
    if (!open) {
      menu.style.flexDirection = 'column';
      menu.style.gap = '10px';
      menu.style.background = '#ffffffcc';
      menu.style.padding = '12px';
      menu.style.borderRadius = '12px';
      menu.style.position = 'absolute';
      menu.style.right = '16px';
      menu.style.top = '60px';
      menu.style.boxShadow = '0 10px 30px rgba(18,48,83,.15)';
      menu.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> menu.style.display='none'));
    }
  });
}

// галерея — кнопки вперёд/назад
const track = document.getElementById('track');
if (track) {
  const btns = document.querySelectorAll('.gallery-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const width = track.clientWidth;
      const dir = btn.dataset.dir === 'next' ? 1 : -1;
      track.scrollBy({ left: width * dir, behavior: 'smooth' });
    });
  });

  // свайп на телефоне
  let startX = 0;
  track.addEventListener('touchstart', (e) => startX = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    const width = track.clientWidth;
    if (endX - startX > 40) track.scrollBy({ left: -width, behavior: 'smooth' });
    if (startX - endX > 40) track.scrollBy({ left: width, behavior: 'smooth' });
  });
}
