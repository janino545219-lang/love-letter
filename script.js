const button = document.getElementById("loveBtn");
const card = document.getElementById("loveCard");
const nameText = document.getElementById("nameText");
const music = document.getElementById("bgMusic");

button.addEventListener("click", () => {
  const herName = prompt("What's her name? 💖");
  if (herName) {
    nameText.textContent = `Hi, ${herName} 💕`;
  }

  card.classList.add("show");
  music.play();
  button.style.display = "none";
});

