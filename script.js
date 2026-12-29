const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');

document.querySelectorAll('.note').forEach(note => note.addEventListener('click', () => {
  modalText.textContent = note.dataset.message;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}));

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function heart() {
  const h = document.createElement('span');
  h.className = 'heart';
  h.textContent = ['♡', '♥', '✧'][Math.floor(Math.random() * 3)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (12 + Math.random() * 18) + 'px';
  h.style.animationDuration = (4 + Math.random() * 3) + 's';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 7500);
}

setInterval(heart, 900);
document.getElementById('celebrate').addEventListener('click', () => {
  for (let i = 0; i < 28; i++) setTimeout(heart, i * 45);
});
