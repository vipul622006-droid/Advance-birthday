
const menu=document.querySelector('.menu'), links=document.querySelector('.navlinks');
if(menu) menu.addEventListener('click',()=>{links.classList.toggle('open');menu.setAttribute('aria-expanded',links.classList.contains('open'))});
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>links?.classList.remove('open')));
function celebrate(){for(let i=0;i<65;i++){const p=document.createElement('i');p.className='confetti';p.textContent=['♥','✦','✿','❤'][Math.floor(Math.random()*4)];p.style.left=Math.random()*100+'vw';p.style.color=['#e96d91','#d9a24f','#b65b7e','#f4a9be'][Math.floor(Math.random()*4)];p.style.fontSize=(12+Math.random()*18)+'px';p.style.animationDuration=(3+Math.random()*3)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),6500)}}
document.querySelectorAll('[data-celebrate]').forEach(b=>b.addEventListener('click',celebrate));
const wishes=['May your smile always shine brighter than every star. ✨','May every dream in your heart find its way to you. 💗','May our love keep growing, one beautiful day at a time. 🌷','You deserve all the happiness this world can hold. 🎂','Here is to endless laughter, little adventures, and us. 🥂'];
let wi=0;const wish=document.querySelector('#wish');const next=document.querySelector('#nextWish');if(next&&wish)next.addEventListener('click',()=>{wi=(wi+1)%wishes.length;wish.textContent=wishes[wi];celebrate()});

// Heti's birthday countdown: 1 December 2026 (local device time).
const countdown = document.querySelector('#birthday-countdown');
if (countdown) {
  const birthday = new Date(2026, 11, 1, 0, 0, 0);
  const updateCountdown = () => {
    const diff = birthday - new Date();
    if (diff <= 0) {
      countdown.textContent = "It's your day, Heti! Happy Birthday! 🎂❤️";
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    countdown.textContent = `${days} days · ${hours} hours · ${minutes} minutes until Heti's birthday ✨`;
  };
  updateCountdown();
  setInterval(updateCountdown, 60000);
}
