// Ranglar bilan ishlash
const colors = document.querySelectorAll(".color");
const mainWatch = document.querySelector(".main-watch");
const smallWatch = document.querySelector(".small-watch");
const circleBg = document.querySelector(".circle-bg");

// Rasm URL’larini ranglarga qarab sozlash (Apple-style effekt)
const colorImages = {
  "#E5E5E5": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Apple_Watch_Ultra.png",
  "#AEC8E5": "https://upload.wikimedia.org/wikipedia/commons/1/15/Apple_Watch_Blue.png",
  "#FF8C00": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Apple_Watch_Orange.png",
  "#6BAA5B": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Apple_Watch_Green.png",
};

// Rang tanlanganda
colors.forEach(color => {
  color.addEventListener("click", () => {
    colors.forEach(c => c.classList.remove("active"));
    color.classList.add("active");

    const newColor = color.dataset.color;

    // Rasmlar o‘zgarishi
    if (colorImages[newColor]) {
      mainWatch.src = colorImages[newColor];
      smallWatch.src = colorImages[newColor];
    }

    // Orqa fon ham moslashadi
    circleBg.style.background = `linear-gradient(180deg, ${newColor}33, ${newColor})`;

    // Kichik animatsiya
    mainWatch.style.transform = "scale(1.1)";
    smallWatch.style.transform = "scale(1.05) rotate(-8deg)";
    setTimeout(() => {
      mainWatch.style.transform = "scale(1)";
      smallWatch.style.transform = "scale(1) rotate(-10deg)";
    }, 300);
  });
});
