(() => {
  let ctx = null;
  let musicTimer = null;
  let step = 0;
  let enabled = localStorage.getItem("mahjongSound") === "on";
  const notes = [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 587.33];
  const bass = [130.81, 196, 146.83, 196];

  const button = document.createElement("button");
  button.type = "button";
  button.id = "mahjongSoundToggle";
  button.textContent = enabled ? "Sound On" : "Sound Off";
  button.setAttribute("aria-pressed", String(enabled));
  button.style.cssText = "padding:.55rem .9rem;border-radius:999px;border:1px solid rgba(214,168,75,.65);background:rgba(10,18,16,.92);color:#f3d27a;font:800 14px system-ui;cursor:pointer";
  const langBox = document.querySelector(".lang");
  if (langBox && langBox.parentElement) langBox.parentElement.insertBefore(button, langBox.nextSibling);
  else { button.style.position = "fixed"; button.style.right = "16px"; button.style.bottom = "16px"; button.style.zIndex = "9999"; document.body.appendChild(button); }

  function ensureContext() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, duration, volume, type = "sine", delay = 0) {
    if (!enabled) return;
    const audio = ensureContext();
    const start = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  function tileClick() {
    tone(1800, 0.07, 0.08, "triangle");
    tone(920, 0.09, 0.05, "sine", 0.025);
  }

  function readyChime() {
    tone(659.25, 0.22, 0.07, "sine");
    tone(987.77, 0.3, 0.06, "sine", 0.09);
  }

  function startMusic() {
    if (musicTimer || !enabled) return;
    ensureContext();
    const playStep = () => {
      tone(notes[step % notes.length], 0.55, 0.028, "sine");
      if (step % 2 === 0) tone(bass[(step / 2) % bass.length], 0.9, 0.022, "triangle");
      step += 1;
    };
    playStep();
    musicTimer = setInterval(playStep, 620);
  }

  function stopMusic() {
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = null;
  }

  function render() {
    button.textContent = enabled ? "Sound On" : "Sound Off";
    button.setAttribute("aria-pressed", String(enabled));
  }

  button.addEventListener("click", () => {
    enabled = !enabled;
    localStorage.setItem("mahjongSound", enabled ? "on" : "off");
    render();
    if (enabled) {
      tileClick();
      startMusic();
    } else {
      stopMusic();
    }
  });

  document.addEventListener("click", (event) => {
    if (!enabled || event.target === button) return;
    const target = event.target.closest("button, a, .tile, .hand-tile, .seat-sit, .ready-overlay");
    if (!target) return;
    const label = (target.textContent || "").toLowerCase();
    if (label.includes("ready")) readyChime();
    else tileClick();
  });

  render();
  if (enabled) {
    document.addEventListener("pointerdown", startMusic, { once: true });
  }
})();
