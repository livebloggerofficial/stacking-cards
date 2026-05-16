const cards = document.querySelectorAll(".stack-card");

function updateCardScale() {
  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const progress = Math.min(Math.max((120 - rect.top) / 300, 0), 1);
    const scale = 1 - progress * 0.035;
    card.style.setProperty("--scale", scale.toFixed(3));
  });
}

updateCardScale();
window.addEventListener("scroll", updateCardScale, { passive: true });
