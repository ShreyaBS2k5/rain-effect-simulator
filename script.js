let raining = null;

function createRaindrop() {
  const drop = document.createElement("div");
  drop.classList.add("raindrop");

  const cloud = document.querySelector(".cloud-container");

  // Limit X position to cloud width
  const cloudWidth = cloud.offsetWidth;
  const randomX = Math.random() * cloudWidth;

  // Place raindrop inside cloud-container
  drop.style.left = randomX + "px";
  cloud.appendChild(drop);

  // Remove drop after fall
  setTimeout(() => drop.remove(), 2000);
}

document.getElementById("rainBtn").addEventListener("click", () => {
  if (!raining) {
    raining = setInterval(createRaindrop, 100); // keep making drops
  }
});

document.getElementById("stopBtn").addEventListener("click", () => {
  clearInterval(raining);
  raining = null;
});
