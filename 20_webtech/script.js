const text = ["Web Developer", "Coder", "Frontend Developer"];
let i = 0, j = 0;
const el = document.querySelector(".typing");

function typeEffect() {
  el.textContent = text[i].slice(0, j++);
  if (j <= text[i].length) {
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(() => {
      j = 0;
      i = (i + 1) % text.length;
      typeEffect();
    }, 1200);
  }
}
typeEffect();