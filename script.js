const LETTER = {
  title: "Happy New Year!",
  body: [
    `HAPPY NEW YEARRR MY CLAARAAA!!! i haven't sent you a letter in so long so i hope this'll feel refreshing! i wanna start by saying how I'm so proud of you! i will always be by your side :) I'm glad that I'm able to see the sides that you hide from others. because i think that just proves that we connect on a deeper level. I know we haven't been talking much, at least like we used to. but i've reflected on it a lot and I'd like to say that I'm genuinely happy. there's something about this silence that brings me peace. a silence where when i reach out, you'll be right there. i really do think love isn't constant updates, but what we have right now. i hope we'll continue to love each other and continue living as different people but on the same team.`,
    `I know you've been going through a lot these past few months, and I don't want you to dumb it down and say that it's just nothing. You've been handling a lot and it's really concerning; but I'm also happy for you. I know that you thrive in such environments and I just can't help but worry. But I think it reassures me that this is something you'd want. I'm sure you'd rather do sooo much than do nothing, right? soo I just want to assure you that everything will be okay! everything will fall just right into place okay? Next year will be a big year for the both of us, there's no doubt about it, that's why we have to attack it together! like we're fighting a big bad boss hehehe`,
    `anyway, this year was tiring, but fun for the both of us! I'm so glad that I spent this year with the one I love the most. You've been such a blessing to me this year, I hope you know that you were always there whenever i needed you the most. We may have not been talking much but I assure you that my love has never left or dwindled, not even once. I will always give you my heart! i'll give you the best version of myself, and I promise that. Merry Christmas and Happy new year my love!`
  ].join("\n\n"),
  signoffLabel: "Only Yours,",
  signoffName: "Dayag"
};

const FALLING_PHOTOS = [
  "images/prom.jpg",
  "images/photobooth.jpg",
  "images/opus.jpg",
  "images/mirror.jpg",
  "images/drinks.jpg",
  "images/christmas.jpg"
];

const PLAYLIST = [
  {
    title: "Landslide",
    artist: "Fleetwood Mac",
    cover: "images/landslide.jpg",
    src: "music/Landslide (2018 Remaster).mp3"
  },
  {
    title: "Knocks Me Off My Feet",
    artist: "Stevie Wonder",
    cover: "images/knocks.jpg",
    src: "music/Stevie Wonder - Knocks Me Off My Feet.mp3"
  },
  {
    title: "Milkyway",
    artist: "The Ridleys",
    cover: "images/milkyway.jpg",
    src: "music/Milkyway - The Ridleys (Official Lyric Video).mp3"
  },
  {
    title: "A Million Little Things",
    artist: "Clara & Dayag",
    cover: "images/million.jpg",
    src: "music/A Million Little Things.mp3"
  },
  {
    title: "Fade Into You",
    artist: "Mazzy Star",
    cover: "images/Fade.jpg",
    src: "music/Mazzy Star - Fade Into You (Lyrics).mp3"
  }
];

let observer = null;
let trackIndex = 0;
let isPlaying = false;
let shuffleEnabled = false;
let lastVolume = 0.8;

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value ?? "";
}

function renderLetter(letter) {
  const letterBody = document.getElementById("letterBody");
  if (!letterBody) return;

  setText("letterTitle", letter.title);
  setText("letterDate", letter.date);
  setText("signoffLabel", letter.signoffLabel);
  setText("signoffName", letter.signoffName);

  letterBody.innerHTML = "";
  if (observer) observer.disconnect();

  const paragraphs = letter.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -28% 0px",
      threshold: 0.25
    }
  );

  paragraphs.forEach((text, index) => {
    const p = document.createElement("p");
    p.className = "reveal-line";
    p.dataset.index = index;
    p.textContent = text;
    letterBody.appendChild(p);

    if (index === 0) {
      requestAnimationFrame(() => p.classList.add("visible"));
    } else {
      observer.observe(p);
    }
  });
}

function updateScrollProgress() {
  const letterStage = document.getElementById("letterStage");
  const progressFill = document.getElementById("progressFill");
  const scrollCue = document.getElementById("scrollCue");
  if (!letterStage || !letterStage.classList.contains("active")) return;

  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 100;
  if (progressFill) progressFill.style.width = `${pct}%`;
  if (scrollCue && scrollTop > 40) scrollCue.style.opacity = "0.45";
}

function spawnHearts() {
  const layer = document.getElementById("heartsLayer");
  if (!layer) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "heart";
    el.textContent = "♥";
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${14 + Math.random() * 18}px`;
    el.style.animationDuration = `${11 + Math.random() * 12}s`;
    el.style.animationDelay = `${-Math.random() * 16}s`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 50}deg`);
    el.style.setProperty("--scale", `${0.75 + Math.random() * 0.65}`);
    el.style.setProperty("--opacity", `${0.22 + Math.random() * 0.35}`);
    layer.appendChild(el);
  }
}

function spawnPhotos() {
  const layer = document.getElementById("photosLayer");
  if (!layer || FALLING_PHOTOS.length === 0) return;

  const count = 14;
  for (let i = 0; i < count; i++) {
    const img = document.createElement("img");
    img.className = "falling-photo";
    img.src = FALLING_PHOTOS[Math.floor(Math.random() * FALLING_PHOTOS.length)];
    img.alt = "";
    img.onerror = () => img.remove();

    img.style.left = `${Math.random() * 94}%`;
    img.style.setProperty("--size", `${68 + Math.random() * 64}px`);
    img.style.animationDuration = `${14 + Math.random() * 14}s`;
    img.style.animationDelay = `${-Math.random() * 24}s`;
    img.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
    img.style.setProperty("--rot-start", `${(Math.random() - 0.5) * 40}deg`);
    img.style.setProperty("--rot-end", `${(Math.random() - 0.5) * 70}deg`);
    img.style.setProperty("--opacity", `${0.32 + Math.random() * 0.35}`);

    img.addEventListener("click", (e) => {
      e.stopPropagation();
      img.classList.remove("plopping");
      void img.offsetWidth;
      img.classList.add("plopping");

      clearTimeout(img._plopTimer);
      img._plopTimer = setTimeout(() => {
        img.classList.remove("plopping");
      }, 1060);
    });

    layer.appendChild(img);
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function setPlayingState(playing) {
  const player = document.getElementById("miniPlayer");
  const playBtn = document.getElementById("playPauseBtn");
  isPlaying = playing;
  if (player) player.classList.toggle("playing", playing);
  if (playBtn) {
    playBtn.textContent = playing ? "❚❚" : "▶";
    playBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }
}

function syncVolumeUI(volume) {
  const audio = document.getElementById("audioPlayer");
  const slider = document.getElementById("volumeSlider");
  const readout = document.getElementById("volumeReadout");
  const muteBtn = document.getElementById("muteBtn");

  const clamped = Math.min(1, Math.max(0, volume));
  const pct = Math.round(clamped * 100);

  if (audio) {
    audio.volume = clamped;
    audio.muted = clamped === 0;
  }
  if (slider && Number(slider.value) !== pct) {
    slider.value = String(pct);
  }
  if (readout) {
    readout.textContent = `${pct}%`;
  }
  if (muteBtn) {
    muteBtn.textContent = pct === 0 ? "🔇" : pct < 45 ? "🔉" : "🔊";
    muteBtn.setAttribute("aria-label", pct === 0 ? "Unmute volume" : "Mute volume");
  }
}

function loadTrack(index, autoplay = false) {
  const player = document.getElementById("miniPlayer");
  const audio = document.getElementById("audioPlayer");
  const cover = document.getElementById("coverArt");
  const title = document.getElementById("trackTitle");
  const artist = document.getElementById("trackArtist");
  const seekBar = document.getElementById("seekBar");
  const currentTimeEl = document.getElementById("currentTime");
  const durationTimeEl = document.getElementById("durationTime");
  if (!player || !audio || PLAYLIST.length === 0) return;

  trackIndex = (index + PLAYLIST.length) % PLAYLIST.length;
  const track = PLAYLIST[trackIndex];

  if (cover) {
    cover.src = track.cover;
    cover.onerror = () => {
      cover.src = "images/photobooth.jpg";
    };
  }
  if (title) title.textContent = track.title;
  if (artist) artist.textContent = track.artist;
  if (seekBar) seekBar.value = "0";
  if (currentTimeEl) currentTimeEl.textContent = "0:00";
  if (durationTimeEl) durationTimeEl.textContent = "0:00";

  audio.src = track.src;
  syncVolumeUI(lastVolume);

  if (autoplay) {
    audio.play().then(() => {
      setPlayingState(true);
    }).catch(() => {
      setPlayingState(false);
    });
  }
}

function getNextTrackIndex(step = 1) {
  if (shuffleEnabled && PLAYLIST.length > 1) {
    let next = Math.floor(Math.random() * PLAYLIST.length);
    if (next === trackIndex) next = (trackIndex + 1) % PLAYLIST.length;
    return next;
  }
  return trackIndex + step;
}

function initMiniPlayer() {
  const player = document.getElementById("miniPlayer");
  const audio = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("playPauseBtn");
  const prevBtn = document.getElementById("prevTrackBtn");
  const nextBtn = document.getElementById("nextTrackBtn");
  const shuffleBtn = document.getElementById("shuffleBtn");
  const likeBtn = document.getElementById("likeBtn");
  const toggleBtn = document.getElementById("togglePlayerBtn");
  const seekBar = document.getElementById("seekBar");
  const volumeSlider = document.getElementById("volumeSlider");
  const muteBtn = document.getElementById("muteBtn");
  const currentTimeEl = document.getElementById("currentTime");
  const durationTimeEl = document.getElementById("durationTime");
  if (!audio || !playBtn) return;

  syncVolumeUI(lastVolume);
  loadTrack(0, false);

  playBtn.addEventListener("click", () => {
    if (isPlaying) {
      audio.pause();
      setPlayingState(false);
    } else {
      audio.play().then(() => {
        setPlayingState(true);
      }).catch(() => {
        setPlayingState(false);
      });
    }
  });

  prevBtn?.addEventListener("click", () => loadTrack(trackIndex - 1, isPlaying));
  nextBtn?.addEventListener("click", () => loadTrack(getNextTrackIndex(1), isPlaying));
  audio.addEventListener("ended", () => loadTrack(getNextTrackIndex(1), true));

  shuffleBtn?.addEventListener("click", () => {
    shuffleEnabled = !shuffleEnabled;
    shuffleBtn.classList.toggle("active", shuffleEnabled);
  });

  likeBtn?.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });

  toggleBtn?.addEventListener("click", () => {
    if (!player) return;
    const collapsed = player.classList.toggle("collapsed");
    toggleBtn.textContent = collapsed ? "▴" : "▾";
    toggleBtn.setAttribute("aria-label", collapsed ? "Expand player" : "Minimize player");
  });

  volumeSlider?.addEventListener("input", () => {
    const vol = Number(volumeSlider.value) / 100;
    if (vol > 0) lastVolume = vol;
    syncVolumeUI(vol);
  });

  muteBtn?.addEventListener("click", () => {
    if (audio.volume > 0) {
      lastVolume = audio.volume;
      syncVolumeUI(0);
    } else {
      syncVolumeUI(lastVolume || 0.8);
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    if (durationTimeEl) durationTimeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    if (seekBar) seekBar.value = String((audio.currentTime / audio.duration) * 100);
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  seekBar?.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
  });
}

document.addEventListener("click", (e) => {
  const openBtn = e.target.closest("#openEnvelopeBtn");
  if (openBtn) {
    const envelopeStage = document.getElementById("envelopeStage");
    const letterStage = document.getElementById("letterStage");
    const progressTrack = document.getElementById("progressTrack");

    openBtn.classList.add("opening");
    setTimeout(() => {
      if (envelopeStage) envelopeStage.classList.add("hidden");
      if (letterStage) letterStage.classList.add("active");
      if (progressTrack) progressTrack.classList.add("visible");
      window.scrollTo({ top: 0, behavior: "instant" });
      renderLetter(LETTER);
      updateScrollProgress();
    }, 620);
    return;
  }

  const closeBtn = e.target.closest("#closeEnvelopeBtn");
  if (closeBtn) {
    const envelopeStage = document.getElementById("envelopeStage");
    const letterStage = document.getElementById("letterStage");
    const progressTrack = document.getElementById("progressTrack");
    const progressFill = document.getElementById("progressFill");
    const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");

    if (letterStage) letterStage.classList.remove("active");
    if (progressTrack) progressTrack.classList.remove("visible");
    if (progressFill) progressFill.style.width = "0%";
    if (openEnvelopeBtn) openEnvelopeBtn.classList.remove("opening");
    if (envelopeStage) envelopeStage.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

window.addEventListener("scroll", updateScrollProgress, { passive: true });

document.addEventListener("DOMContentLoaded", () => {
  spawnHearts();
  spawnPhotos();
  initMiniPlayer();
  renderLetter(LETTER);
});

    img.addEventListener("click", (e) => {
      e.stopPropagation();

      const baseOpacity = parseFloat(
        getComputedStyle(img).getPropertyValue("--opacity") || "0.5"
      );

      if (img._plopAnim) {
        img._plopAnim.cancel();
      }

      img.style.zIndex = "20";
      img.style.boxShadow = "0 18px 40px rgba(92, 34, 58, 0.32)";

      img._plopAnim = img.animate(
        [
          { opacity: baseOpacity, transform: "scale(1)", filter: "brightness(1)" },
          { opacity: 1, transform: "scale(1.26)", filter: "brightness(1.06)", offset: 0.25 },
          { opacity: 1, transform: "scale(0.92)", filter: "brightness(1.03)", offset: 0.5 },
          { opacity: 0.96, transform: "scale(1.07)", filter: "brightness(1.01)", offset: 0.72 },
          { opacity: baseOpacity, transform: "scale(1)", filter: "brightness(1)" }
        ],
        {
          duration: 1050,
          easing: "cubic-bezier(0.22, 1.4, 0.36, 1)"
        }
      );

      img._plopAnim.onfinish = () => {
        img.style.zIndex = "";
        img.style.boxShadow = "";
      };
    });

