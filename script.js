
document.addEventListener("DOMContentLoaded", function () {

  window.goTo = function (id) {
    document.querySelectorAll(".screen").forEach(function (screen) {
      screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    if (target) {
      target.classList.add("active");
    }

    window.scrollTo(0, 0);
  };

  window.showLetter = function () {
    const closed = document.getElementById("letterClosed");
    const opened = document.getElementById("letterOpened");

    if (closed && opened) {
      closed.style.display = "none";
      opened.style.display = "block";
    }
  };

  window.finalMessage = function () {
    const message = document.getElementById("finalText");

    if (message) {
      message.textContent =
        "Thank you for listening, Shrejal. I love you! ❤️🥺";
    }

    for (let i = 0; i < 15; i++) {
      setTimeout(createHeart, i * 150);
    }
  };

  function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = ["❤️", "💕", "💗", "💖"][
      Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 18) + "px";

    document.body.appendChild(heart);

    setTimeout(function () {
      heart.remove();
    }, 5000);
  }

  setInterval(createHeart, 1200);

});

