// =========================================
//  CONTINUOUS MUSIC (only toggle on index)
// =========================================
let music;

function loadMusic() {
  music = document.getElementById("bg-music");
  if (!music) return;

  const savedTime = Number(sessionStorage.getItem("musicTime")) || 0;
  const wasPlaying = sessionStorage.getItem("musicPlaying") === "true";

  music.addEventListener("loadedmetadata", () => {
    music.currentTime = Math.min(savedTime, music.duration || savedTime);
  });

  music.addEventListener("canplay", () => {
    if (wasPlaying) {
      music.play().catch(()=>{});
    }
  });

  setInterval(() => {
    if (!music.paused) {
      sessionStorage.setItem("musicTime", music.currentTime);
    }
  }, 800);
}

function toggleMusic(){
  if (!music) return;

  if (music.paused){
    music.play();
    sessionStorage.setItem("musicPlaying","true");
  } else {
    music.pause();
    sessionStorage.setItem("musicPlaying","false");
  }
}

window.addEventListener("pagehide", () => {
  if (music) sessionStorage.setItem("musicTime", music.currentTime);
});


// =========================================
//  HEART RAIN (ACTIVE ON ALL PAGES)
// =========================================
const effectLayer = document.getElementById("effect-layer");

function createHeart(symbol = "💖") {
  if (!effectLayer) return;

  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = symbol;

  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = (Math.random() * 18 + 16) + "px";
  h.style.animationDuration = (Math.random() * 2 + 3) + "s";

  effectLayer.appendChild(h);

  setTimeout(() => h.remove(), 5000);
}

// 💖 Continuous heart rain everywhere
function startHeartRain(){
  setInterval(() => createHeart("💖"), 280);
}


// =========================================
//  PAGE ACTIONS
// =========================================
function goToEnvelope(){
  window.location.href = "envelope.html";
}

function openLetter() {
  const env = document.querySelector(".envelope");
  if (env) env.classList.add("open");

  setTimeout(()=>{
    window.location.href = "letter.html";
  },1400);
}

function goToFinal(){
  window.location.href = "final.html";
}

// 💋 Final page kiss rain special effect
function kissRain(){
  for(let i=0;i<35;i++){
    setTimeout(()=>createHeart("💋"), i*90);
  }
}


// =========================================
//  INIT ON EVERY PAGE
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  loadMusic();        // resume music
  startHeartRain();   // start global heart rain
});
