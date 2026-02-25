// Countdown Timer
const weddingDate = new Date("Aug 15, 2026 15:00:00").getTime();
const countdownElement = document.getElementById("countdown");

if (countdownElement) {
  setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      countdownElement.innerHTML = "The celebration has begun!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

// Multiple petals falling
const petalImages = ["petal1.png","petal2.png","petal3.png","petal4.png","petal5.png"];
const petalsContainer = document.getElementById("petals-container");

if (petalsContainer) {
  petalImages.forEach((src) => {
    for (let j = 0; j < 3; j++) { // 3 of each type for density
      const petal = document.createElement("div");
      petal.classList.add("petal");
      petal.style.backgroundImage = `url('images/${src}')`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDelay = `${Math.random() * 10}s`;
      petal.style.animationDuration = `${8 + Math.random() * 5}s`;
      petalsContainer.appendChild(petal);
    }
  });
}