const passcode = document.getElementById("passcode");
const errorText = document.getElementById("errorText");
const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const app = document.getElementById("app");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const posterModal = document.getElementById("posterModal");
const letterCard = document.getElementById("letterCard");
const compliment = document.getElementById("compliment");

let musicPlaying = false;

/* PASSWORD */
function unlockSite() {
  const key = passcode.value.trim();

  if (key === "Punnesh") {
    errorText.style.color = "#9effb7";
    errorText.innerText = "Unlocked ✨";
    enterBtn.classList.remove("hidden");
  } else {
    errorText.style.color = "#ff9f9f";
    errorText.innerText = "Wrong key 😌";
  }
}

/* ENTER */
function enterSite() {
  intro.style.opacity = "0";
  intro.style.transition = "1s ease";

  setTimeout(() => {
    intro.style.display = "none";
    app.classList.remove("hidden");
    startMusic();
    showSurprise();
  }, 900);
}

/* MUSIC */
function startMusic() {
  bgMusic.volume = 0.25;
  bgMusic.play().then(() => {
    musicPlaying = true;
    musicBtn.innerText = "🔊";
  }).catch(() => {
    musicBtn.innerText = "🔇";
  });
}

function toggleMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    musicBtn.innerText = "🔇";
  } else {
    bgMusic.play();
    musicPlaying = true;
    musicBtn.innerText = "🔊";
  }
}

/* SCROLL */
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

/* POSTER */
function openPoster() {
  posterModal.classList.remove("hidden");
}

function closePoster() {
  posterModal.classList.add("hidden");
}

/* LETTER */
function openLetter() {
  letterCard.classList.remove("hidden");
  letterCard.style.animation = "fadeUp 1s ease";
  burstMini();
}

/* COMPLIMENT ROTATOR */
const words = [
  "Beautiful ✨",
  "Lovely ❤️",
  "Chaotic 😂",
  "Main Character 🌟",
  "Smart 🥂",
  "Adorable 🌷",
  "Unforgettable ❤️"
];

let index = 0;

setInterval(() => {
  if (!compliment) return;

  compliment.style.opacity = "0";
  compliment.style.transform = "translateY(15px)";

  setTimeout(() => {
    index++;

    if (index >= words.length) {
      index = 0;
    }

    compliment.innerText = words[index];
    compliment.style.opacity = "1";
    compliment.style.transform = "translateY(0)";
  }, 350);

}, 2200);

/* BIG CONFETTI */
function burstConfetti() {
  const icons = ["✨", "🌹", "🎉", "❤️", "🥂", "🌸"];

  for (let i = 0; i < 45; i++) {
    const el = document.createElement("div");

    el.innerText = icons[Math.floor(Math.random() * icons.length)];

    el.style.position = "fixed";
    el.style.left = Math.random() * 100 + "vw";
    el.style.top = "-30px";
    el.style.fontSize = (18 + Math.random() * 18) + "px";
    el.style.zIndex = "999999";
    el.style.transition = "4s linear";
    el.style.pointerEvents = "none";

    document.body.appendChild(el);

    setTimeout(() => {
      el.style.top = "110vh";
      el.style.opacity = "0";
      el.style.transform =
        `rotate(${Math.random() * 720}deg)`;
    }, 40);

    setTimeout(() => {
      el.remove();
    }, 4200);
  }
}

/* MINI SPARKLE */
function burstMini() {
  const icons = ["✨", "🌷", "❤️"];

  for (let i = 0; i < 15; i++) {
    const el = document.createElement("div");

    el.innerText = icons[Math.floor(Math.random() * icons.length)];

    el.style.position = "fixed";
    el.style.left = 30 + Math.random() * 40 + "vw";
    el.style.top = 35 + Math.random() * 20 + "vh";
    el.style.fontSize = "24px";
    el.style.zIndex = "999999";
    el.style.transition = "2s ease";
    el.style.pointerEvents = "none";

    document.body.appendChild(el);

    setTimeout(() => {
      el.style.transform = "translateY(-120px)";
      el.style.opacity = "0";
    }, 50);

    setTimeout(() => {
      el.remove();
    }, 2000);
  }
}

/* SURPRISE POPUP */
function showSurprise() {
  setTimeout(() => {
    const popup = document.createElement("div");

    popup.innerHTML = `
      <div style="
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.65);
        display:flex;
        align-items:center;
        justify-content:center;
        z-index:999999;
        padding:25px;
      ">
        <div style="
          max-width:460px;
          width:100%;
          padding:35px;
          border-radius:26px;
          text-align:center;
          color:white;
          background:rgba(255,255,255,.08);
          border:1px solid rgba(255,255,255,.1);
          backdrop-filter:blur(20px);
        ">
          <p style="
            color:#f3c97a;
            margin-bottom:12px;
            letter-spacing:2px;
          ">
            one more thing
          </p>

          <h2 style="
            font-family:'Cormorant Garamond',serif;
            font-size:42px;
            margin-bottom:15px;
          ">
            You deserve beautiful things ❤️
          </h2>

          <p style="
            color:#eee;
            line-height:1.8;
            margin-bottom:20px;
          ">
            happiness that stays,
            laughter that echoes,
            and moments worth remembering forever.
          </p>

          <button id="closePopup"
            style="
              border:none;
              padding:14px 22px;
              border-radius:14px;
              background:linear-gradient(135deg,#f3c97a,#d8a847);
              color:#2a0610;
              font-weight:700;
              cursor:pointer;
            ">
            Continue ✨
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(popup);

    document.getElementById("closePopup")
      .onclick = () => {
        popup.remove();
      };

  }, 2500);
}

/* ENTER KEY SUPPORT */
passcode.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    unlockSite();
  }
});