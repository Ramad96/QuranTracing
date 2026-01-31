// ====== BASIC QURAN DATA SOURCE ======
// Lightweight Arabic-only dataset (first few surahs for MVP)
// You can replace this later with a full JSON file
const quranData = [
    { number: 1, name: "Al-Fātiḥah", ayahs: [
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      "الرَّحْمَٰنِ الرَّحِيمِ",
      "مَالِكِ يَوْمِ الدِّينِ",
      "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
      "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ"
    ]},
    { number: 112, name: "Al-Ikhlāṣ", ayahs: [
      "قُلْ هُوَ اللَّهُ أَحَدٌ",
      "اللَّهُ الصَّمَدُ",
      "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ"
    ]}
  ];
  
  // ====== ELEMENTS ======
  const surahSelect = document.getElementById("surahSelect");
  const ayahContainer = document.getElementById("ayahContainer");
  const canvas = document.getElementById("traceCanvas");
  const ctx = canvas.getContext("2d");
  
  const sizeSlider = document.getElementById("sizeSlider");
  const opacitySlider = document.getElementById("opacitySlider");
  const clearBtn = document.getElementById("clearBtn");
  
  // ====== INIT SURAH SELECT ======
  quranData.forEach(surah => {
    const option = document.createElement("option");
    option.value = surah.number;
    option.textContent = `${surah.number}. ${surah.name}`;
    surahSelect.appendChild(option);
  });
  
  // ====== LOAD SURAH ======
  function loadSurah(number) {
    const surah = quranData.find(s => s.number == number);
    ayahContainer.innerHTML = surah.ayahs.map(a => `<div>${a}</div>`).join("");
    resizeCanvas();
  }
  
  surahSelect.addEventListener("change", e => {
    loadSurah(e.target.value);
  });
  
  // ====== TEXT SIZE ======
  sizeSlider.addEventListener("input", e => {
    ayahContainer.style.fontSize = e.target.value + "px";
    resizeCanvas();
  });
  
  // ====== TEXT OPACITY ======
  opacitySlider.addEventListener("input", e => {
    ayahContainer.style.opacity = e.target.value;
  });
  
  // ====== CANVAS HANDLING ======
  function resizeCanvas() {
    const rect = ayahContainer.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
  }
  
  window.addEventListener("resize", resizeCanvas);
  
  // ====== DRAWING ======
  let drawing = false;
  
  function getPos(e) {
    if (e.touches) {
      const t = e.touches[0];
      return { x: t.clientX - canvas.offsetLeft, y: t.clientY - canvas.offsetTop };
    }
    return { x: e.offsetX, y: e.offsetY };
  }
  
  canvas.addEventListener("mousedown", () => drawing = true);
  canvas.addEventListener("mouseup", () => drawing = false);
  canvas.addEventListener("mouseleave", () => drawing = false);
  
  canvas.addEventListener("mousemove", e => {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });
  
  // Touch support
  canvas.addEventListener("touchstart", e => {
    drawing = true;
    e.preventDefault();
  });
  
  canvas.addEventListener("touchend", () => drawing = false);
  
  canvas.addEventListener("touchmove", e => {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 2, 0, Math.PI * 2);
    ctx.fill();
    e.preventDefault();
  });
  
  // ====== CLEAR ======
  clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
  
  // ====== INITIAL LOAD ======
  loadSurah(1);
  ayahContainer.style.fontSize = sizeSlider.value + "px";
  ayahContainer.style.opacity = opacitySlider.value;
  resizeCanvas();
  