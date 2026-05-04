document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // PAGE FADE NAVIGATION
  // =========================
  window.next = function(page) {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.5s ease";

    setTimeout(() => {
      window.location.href = page;
    }, 500);
  };

  // =========================
  // TYPE EFFECT (LINES)
  // =========================
  window.typeLines = function(id, lines) {
    let i = 0, j = 0;
    const el = document.getElementById(id);
    if (!el) return;

    el.innerHTML = "";

    function type() {
      if (i < lines.length) {
        if (j < lines[i].length) {
          el.innerHTML += lines[i].charAt(j);
          j++;
          setTimeout(type, 30);
        } else {
          el.innerHTML += "<br>";
          i++;
          j = 0;
          setTimeout(type, 400);
        }
      }
    }
    type();
  };

  // =========================
  // TYPE HTML (SAFE TAGS)
  // =========================
  window.typeHTML = function(id, html, speed = 40) {
    const el = document.getElementById(id);
    if (!el) return;

    el.innerHTML = "";
    let i = 0;

    function type() {
      if (i < html.length) {

        if (html[i] === "<") {
          let tag = "";
          while (html[i] !== ">") {
            tag += html[i];
            i++;
          }
          tag += ">";
          el.innerHTML += tag;
          i++;
        } else {
          el.innerHTML += html[i];
          i++;
        }

        setTimeout(type, speed);
      }
    }

    type();
  };

  // =========================
  // CHOICE SYSTEM (TEXT + IMAGE)
  // =========================
  window.showChoice = function(key) {

    const data = {
      m1: {
        text: "Out of all the normal days… that one became my favorite—because it gave me you.",
        img: "assets/m1.jpg"
      },
      m2: {
        text: "It was such a small moment… but somehow, I keep replaying it.",
        img: "assets/m2.jpg"
      },
      m3: {
        text: "I don’t say this enough… but you’ve become someone I never want to lose.",
        img: "assets/m3.jpg"
      }
    };

    const box = document.getElementById("resultBox");
    const text = document.getElementById("resultText");
    const img = document.getElementById("resultImg");

    if (!box || !text || !img || !data[key]) return;

    box.classList.remove("show");

    setTimeout(() => {
      text.innerText = data[key].text;
      img.src = data[key].img;
      box.classList.add("show");
    }, 200);
  };

  // =========================
  // SECRET CLICK
  // =========================
  const secret = document.getElementById("secret");
  if (secret) {
    secret.addEventListener("click", () => {
      alert("It was never just a ‘like’… it was always you… ❤️");
    });
  }

  // =========================
// AUDIO PLAYER (WITH BOOST)
// =========================
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

let context, source, gainNode;

if (audio && playBtn && progressBar) {

  // 🔥 setup audio boost
  context = new (window.AudioContext || window.webkitAudioContext)();
  source = context.createMediaElementSource(audio);

  gainNode = context.createGain();
  gainNode.gain.value = 3.0; // 🔥 increase volume here (1.5–3 ideal)

  source.connect(gainNode);
  gainNode.connect(context.destination);

  playBtn.onclick = () => {

    // required for browser autoplay policy
    if (context.state === "suspended") {
      context.resume();
    }

    if (audio.paused) {
      audio.play();
      playBtn.innerText = "⏸";
    } else {
      audio.pause();
      playBtn.innerText = "▶";
    }
  };

  audio.onloadedmetadata = () => {
    if (durationEl) {
      durationEl.innerText = formatTime(audio.duration);
    }
  };

  audio.ontimeupdate = () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = percent + "%";

    if (currentTimeEl) {
      currentTimeEl.innerText = formatTime(audio.currentTime);
    }
  };
}

  function formatTime(time) {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return mins + ":" + (secs < 10 ? "0" + secs : secs);
  }

  // =========================
  // VIDEO
  // =========================
  const video = document.getElementById("video");
  const videoBtn = document.getElementById("videoBtn");

  if (video && videoBtn) {
    videoBtn.onclick = () => {
      video.style.display = "block";
      video.play();
      videoBtn.style.display = "none";
    };

    if (audio) {
      audio.onended = () => {
        videoBtn.style.display = "block";
      };
    }
  }

  // =========================
  // RIPPLE EFFECT (SAFE)
  // =========================
  document.querySelectorAll(".ripple-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {

      const circle = document.createElement("span");
      const size = Math.max(this.clientWidth, this.clientHeight);

      circle.style.width = circle.style.height = size + "px";
      circle.style.left = e.offsetX - size / 2 + "px";
      circle.style.top = e.offsetY - size / 2 + "px";
      circle.classList.add("ripple");

      this.appendChild(circle);

      setTimeout(() => circle.remove(), 600);
    });
  });

  // =========================
  // MOUSE GLOW (CLEAN)
  // =========================
  document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--mouse-x", e.clientX + "px");
    document.body.style.setProperty("--mouse-y", e.clientY + "px");
  });

  // =========================
  // PAGE FADE IN
  // =========================
  document.body.style.opacity = "1";

});

document.addEventListener("click", () => {
  const music = document.getElementById("bgMusic");
  if (music && music.paused) {
    music.volume = 0.4;
    music.play();
  }
}, { once: true });

function spawnBalloon() {

  const wrapper = document.createElement("div");
  wrapper.classList.add("balloon-wrapper");

  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  // random horizontal position
  wrapper.style.left = Math.random() * 100 + "vw";

  // random speed
  wrapper.style.animationDuration = (14 + Math.random() * 8) + "s";

  // random drift
  wrapper.style.setProperty("--drift1", (Math.random() * 80 - 40) + "px");
  wrapper.style.setProperty("--drift2", (Math.random() * 80 - 40) + "px");

  wrapper.appendChild(balloon);
  document.body.appendChild(wrapper);

  // click to pop
  wrapper.addEventListener("click", () => popBalloon(wrapper));

  setTimeout(() => wrapper.remove(), 20000);
}

function popBalloon(balloon) {
  const popSound = document.getElementById("popSound");
  const burstSound = document.getElementById("burstSound");

  if (popSound) {
    popSound.currentTime = 0;
    popSound.play();
  }

  if (burstSound) burstSound.play();

  balloon.classList.add("pop");
  createConfetti(balloon);

  setTimeout(() => balloon.remove(), 300);
}

function createConfetti(source) {
  const rect = source.getBoundingClientRect();

  for (let i = 0; i < 14; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.innerText = "❤️";

    heart.style.left = rect.left + rect.width / 2 + "px";
    heart.style.top = rect.top + rect.height / 2 + "px";

    heart.style.setProperty("--x", (Math.random() - 0.5) * 200 + "px");
    heart.style.setProperty("--y", (Math.random() - 0.5) * 200 + "px");

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
  }
}

// START SPAWNING
document.addEventListener("DOMContentLoaded", () => {

  // spawn some immediately
  for (let i = 0; i < 5; i++) {
    setTimeout(spawnBalloon, i * 200);
  }

  // then continuous
  setInterval(spawnBalloon, 1200);

});

function openPopup(type, src) {

  const popup = document.getElementById("popup");
  const img = document.getElementById("popupImg");
  const pdf = document.getElementById("popupPdf");

  popup.style.display = "flex";

  if (type === "img") {
    img.style.display = "block";
    pdf.style.display = "none";
    img.src = src;
  }

  if (type === "pdf") {
    pdf.style.display = "block";
    img.style.display = "none";
    pdf.src = src;
  }
}

function closePopup() {
  const popup = document.getElementById("popup");
  popup.style.display = "none";
}