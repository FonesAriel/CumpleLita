const chest = document.getElementById('openChest');
const openText = document.getElementById('openChestText');
const modal = document.getElementById('letterModal');
const closeModal = document.getElementById('closeModal');
const celebrate = document.getElementById('celebrate');
const toast = document.getElementById('toast');

let giftOpened = false;
let toastTimer;

function openGift() {
  if (giftOpened) return;
  giftOpened = true;
  chest.classList.add('open');
  chest.setAttribute('aria-expanded', 'true');
  chest.disabled = true;
  openText.disabled = true;
  window.setTimeout(() => {
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    closeModal.focus();
  }, 420);
  confetti(24);
}

function closeGift() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  chest.focus();
}

chest.addEventListener('click', openGift);
openText.addEventListener('click', openGift);
closeModal.addEventListener('click', closeGift);
modal.addEventListener('click', event => {
  if (event.target === modal) closeGift();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('show')) closeGift();
});

function confetti(amount = 35) {
  const symbols = ['✦', '♥', '✿', '◆', '★'];
  const colors = ['#f7d77d', '#f3a9bf', '#b9d78b', '#fff1ce'];
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < amount; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti';
    bit.setAttribute('aria-hidden', 'true');
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.left = Math.random() * 100 + 'vw';
    bit.style.color = colors[Math.floor(Math.random() * colors.length)];
    bit.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    bit.style.fontSize = (13 + Math.random() * 17) + 'px';
    fragment.appendChild(bit);
    window.setTimeout(() => bit.remove(), 5200);
  }
  document.body.appendChild(fragment);
}

celebrate.addEventListener('click', () => {
  closeGift();
  confetti(65);
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
});
