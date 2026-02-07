const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const heartsContainer = document.querySelector(".hearts");
// Make the "No" button move away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 250;
  const y = Math.random() * 100;
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});
// When "Yes" is clicked
yesBtn.addEventListener("click", () => {
  message.innerHTML = "Yaaay!! 💖🥰 I knew it!!! 💕💞💘";
  startHearts();
});
// Create floating hearts
function startHearts() {
  for(let i=0; i<30; i++){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";
    heartsContainer.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
}