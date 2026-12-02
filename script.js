
// Smooth navigation
function goTo(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// Envelope animation
const envelope = document.getElementById("envelope");

envelope.addEventListener("click", () => {
  const opened = envelope.querySelector(".envelope")
    .classList.toggle("open");

  document.getElementById("tapHint").textContent =
    opened ? "A little letter from my heart ♡" :
    "Tap the envelope to open it ♡";
});

// Floating hearts
const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (6 + Math.random() * 5) + "s";

  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 11000);
}

setInterval(createHeart, 900);

// Final button
const forgiveBtn = document.getElementById("forgiveBtn");

forgiveBtn.addEventListener("click", () => {
  document.getElementById("response").textContent =
    "Sending you a thousand little hearts. Take your time, Shrejal. ❤️";

  forgiveBtn.textContent = "A little love for you 💗";

  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 100);
  }
});
