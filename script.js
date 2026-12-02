
function goTo(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
}

function openLetter() {
  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('hint');
  const nextBtn = document.getElementById('nextBtn');

  envelope.classList.toggle('open');

  if (envelope.classList.contains('open')) {
    hint.textContent = 'Read every word... ❤️';
    nextBtn.classList.add('show');
  } else {
    hint.textContent = 'Tap to open 💌';
    nextBtn.classList.remove('show');
  }
}

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = ['❤️', '💕', '💗', '💖'][Math.floor(Math.random() * 4)];

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (15 + Math.random() * 18) + 'px';

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 1000);

function finalMessage() {
  document.getElementById('finalText').textContent =
    'Thank you for listening, Shrejal. I love you! ❤️🥺';

  for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 150);
  }
}
});
