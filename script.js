const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const buttonsArea = document.getElementById("buttonsArea");

const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");
const yt = document.getElementById("ytplayer");

let lastMove = 0;

function moveNoButton() {
  const now = Date.now();
  if (now - lastMove < 180) return; // cooldown
  lastMove = now;

  const area = buttonsArea.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  const pad = 10;
  const minX = pad;
  const minY = pad;
  const maxX = area.width - btn.width - pad;
  const maxY = area.height - btn.height - pad;

  const x = Math.random() * (maxX - minX) + minX;
  const y = Math.random() * (maxY - minY) + minY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top  = `${y}px`;
  noBtn.style.transform = `translate(0,0)`;
}

// Desktop: run away when cursor comes close
noBtn.addEventListener("mouseenter", moveNoButton);

// Mobile/desktop: if they try to click/touch, run away
noBtn.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  moveNoButton();
});

// YES: open cinema
yesBtn.addEventListener("click", () => {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
});

// Close cinema
function closeCinema(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");

  // Stop YouTube playback by resetting src
  const src = yt.getAttribute("src");
  yt.setAttribute("src", src);
}

closeBtn.addEventListener("click", closeCinema);

// Close when clicking outside the box
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeCinema();
});

// Optional: ESC to close
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("show")) closeCinema();
});