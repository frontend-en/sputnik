// можно добавить звёздочки на фоне
const body = document.querySelector("body");

for (let i = 0; i < 20; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  body.appendChild(star);
}

const style = document.createElement("style");
style.textContent = `
  .star {
    position: absolute;
    width: 2px;
    height: 2px;
    background: white;
    border-radius: 50%;
    animation: twinkle 2s infinite alternate;
  }
  @keyframes twinkle {
    from { opacity: 0.2; }
    to { opacity: 1; }
  }
`;
document.head.appendChild(style);
