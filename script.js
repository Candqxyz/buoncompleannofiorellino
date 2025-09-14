// Sequenza pezzo per pezzo
const timeline = [
  { id: 'slice1', delay: 800 },
  { id: 'cream1', delay: 1400 },
  { id: 'slice2', delay: 2000 },
  { id: 'cream2', delay: 2600 },
  { id: 'slice3', delay: 3200 },
  { id: 'glaze', delay: 3800 },
  { id: 'candle', delay: 4400 },
  { id: 'flame', delay: 4800 },
  { id: 'greeting', delay: 5200 }
];

function showElementById(id, animationClass) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  requestAnimationFrame(() => {
    el.classList.add(animationClass);
  });
}

function resetAllHidden() {
  const els = document.querySelectorAll('#scene .slice, #scene .cream, #glaze, #candle, #flame, #greeting');
  els.forEach(el => {
    el.classList.remove('drop-in','fade-up','fade-in');
    el.classList.add('hidden');
  });
}

function startAssemblySequence() {
  resetAllHidden();
  timeline.forEach(item => {
    setTimeout(() => {
      let anim = 'drop-in';
      if (item.id === 'greeting') {
        anim = 'fade-in'; // scritta in dissolvenza
      } else if (item.id === 'flame' || item.id.startsWith('cream')) {
        anim = 'fade-up';
      }
      showElementById(item.id, anim);
    }, item.delay);
  });
  setTimeout(startConfetti, 400);
}

// CORIANDOLI
const confettiHolder = document.getElementById('confetti-holder');
const confettiColors = ['#ff4b4b','#ffd34d','#6ef0b8','#7cc2ff','#e06cff','#f5a2d9','#ffd1a8'];

function makeConfetto() {
  const el = document.createElement('div');
  el.className = 'confetti';
  const size = 6 + Math.random() * 10;
  el.style.width = `${size}px`;
  el.style.height = `${size*1.4}px`;
  el.style.background = confettiColors[Math.floor(Math.random()*confettiColors.length)];
  el.style.left = `${Math.random()*100}%`;
  el.style.top = `-10vh`;
  el.style.animationDuration = `${2500 + Math.random()*3000}ms`;
  confettiHolder.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

let confettiInterval = null;
function startConfetti() {
  if (confettiInterval) return;
  for (let i=0;i<18;i++) {
    setTimeout(makeConfetto, i*120);
  }
  confettiInterval = setInterval(() => {
    const n = 3 + Math.floor(Math.random()*4);
    for (let i=0;i<n;i++) {
      setTimeout(makeConfetto, i*80);
    }
  }, 1200);
}

const music = document.getElementById('backgroundMusic');
window.addEventListener('click', () => {
  music.play().catch(() => {
    console.log('Interazione richiesta per far partire l’audio');
  });
}, { once: true });

window.addEventListener('DOMContentLoaded', startAssemblySequence);
