const chest = document.getElementById('openChest');
const openText = document.getElementById('openChestText');
const modal = document.getElementById('letterModal');
const closeModal = document.getElementById('closeModal');
const celebrate = document.getElementById('celebrate');
const toast = document.getElementById('toast');

function openGift(){
  chest.classList.add('open');
  setTimeout(()=>{ modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); },320);
  confetti(24);
}
function closeGift(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
}
chest.addEventListener('click',openGift);
openText.addEventListener('click',openGift);
closeModal.addEventListener('click',closeGift);
modal.addEventListener('click',e=>{if(e.target===modal)closeGift()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeGift()});

function confetti(amount=35){
  const symbols=['✦','♥','✿','◆','★'];
  for(let i=0;i<amount;i++){
    const bit=document.createElement('span');
    bit.className='confetti';
    bit.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    bit.style.left=Math.random()*100+'vw';
    bit.style.color=['#f7d77d','#f3a9bf','#b9d78b','#fff1ce'][Math.floor(Math.random()*4)];
    bit.style.animationDuration=(2.5+Math.random()*2.5)+'s';
    bit.style.fontSize=(13+Math.random()*17)+'px';
    document.body.appendChild(bit);
    setTimeout(()=>bit.remove(),5200);
  }
}
celebrate.addEventListener('click',()=>{
  closeGift(); confetti(65);
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),3200);
});
