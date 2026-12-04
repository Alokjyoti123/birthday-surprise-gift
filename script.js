const music = document.getElementById('birthdayMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Pause our song';
    } catch (error) {
      musicLabel.textContent = 'Add birthday-song.mp3';
    }
  } else {
    music.pause();
    musicToggle.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'Play our song';
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const wishButton = document.getElementById('wishButton');
const wishResult = document.getElementById('wishResult');
wishButton.addEventListener('click', () => {
  wishResult.textContent = 'May every beautiful thing find its way to you, Niru Didi. Happy Birthday! ♡';
  const symbols = ['✦', '✧', '♡', '✿', '·'];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.animationDuration = (2.5 + Math.random() * 3) + 's';
    piece.style.fontSize = (10 + Math.random() * 17) + 'px';
    piece.style.animationDelay = (Math.random() * .7) + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6500);
  }
});
