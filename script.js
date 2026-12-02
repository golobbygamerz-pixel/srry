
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

  envelope.classList.add('open');
  hint.textContent = 'Read every word... ❤️';
  nextBtn.classList.add('show');
}

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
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
function showLetter() {
  document.getElementById('letterClosed').style.display = 'none';
  document.getElementById('letterOpened').classList.add('show');
}
