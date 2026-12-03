<template>
  <section
    :class="['gt-card', 'gt-p-' + period, { 'gt-boot': booting }]"
    :aria-label="'Sapaan portal pasien, suasana ' + period"
  >
    <!-- Lapisan langit – 4 gradien saling overlap, hanya yang aktif opacity 1 -->
    <div class="gt-sky gt-sky-pagi" aria-hidden="true"></div>
    <div class="gt-sky gt-sky-siang" aria-hidden="true"></div>
    <div class="gt-sky gt-sky-sore" aria-hidden="true"></div>
    <div class="gt-sky gt-sky-malam" aria-hidden="true"></div>

    <!-- Bintang-bintang malam -->
    <div class="gt-stars" aria-hidden="true"></div>
    <div class="gt-stars gt-b" aria-hidden="true"></div>

    <!-- Adegan langit kanan (cahaya cakrawala, matahari, bulan, bintang jatuh, kunang-kunang) -->
    <div class="gt-scene" aria-hidden="true">
      <div class="gt-hz gt-hzg"></div>
      <div class="gt-hz gt-hzo"></div>
      <div class="gt-sun"></div>
      <div class="gt-moon"></div>
      <div class="gt-shootwrap">
        <i class="gt-shoot"></i>
      </div>
      <div class="gt-ffs">
        <i></i><i></i><i></i><i></i>
      </div>
    </div>

    <!-- Awan -->
    <div class="gt-cloud gt-c1" aria-hidden="true"></div>
    <div class="gt-cloud gt-c2" aria-hidden="true"></div>
    <div class="gt-cloud gt-c3" aria-hidden="true"></div>
    <div class="gt-cloud gt-c4" aria-hidden="true"></div>

    <!-- Burung (pagi) -->
    <div class="gt-birds" aria-hidden="true">
      <svg class="gt-bird" style="top:44px" width="16" height="6" viewBox="0 0 16 6">
        <path d="M0 5q4-5 8 0q4-5 8 0" fill="none" stroke="rgba(255,255,255,.78)" stroke-width="1.4" stroke-linecap="round"></path>
      </svg>
      <svg class="gt-bird gt-b2" style="top:76px" width="12" height="5" viewBox="0 0 12 5">
        <path d="M0 4q3-4 6 0q3-4 6 0" fill="none" stroke="rgba(255,255,255,.66)" stroke-width="1.2" stroke-linecap="round"></path>
      </svg>
    </div>

    <!-- Scrim gelap kiri agar teks kontras dan terbaca -->
    <div class="gt-scrim" aria-hidden="true"></div>

    <!-- Gedung RS (diletakkan sebelum bukit agar bagian bawahnya tertutup lengkungan bukit) -->
    <svg class="gt-bld" viewBox="0 0 36 32" aria-hidden="true">
      <rect class="gt-bld-body" x="0" y="0" width="36" height="32" rx="3"></rect>
      <path class="gt-bld-cross" d="M15.5 5h5v4.5h4.5v5h-4.5v4.5h-5v-4.5h-4.5v-5h4.5z"></path>
      <rect class="gt-bld-win" x="4" y="23" width="4" height="5" rx="1"></rect>
      <rect class="gt-bld-win" x="16" y="23" width="4" height="5" rx="1"></rect>
      <rect class="gt-bld-win" x="28" y="23" width="4" height="5" rx="1"></rect>
    </svg>

    <!-- Bukit selebar penuh kartu -->
    <svg class="gt-hills" viewBox="0 0 358 76" preserveAspectRatio="none" aria-hidden="true">
      <path class="gt-hb" d="M0 40C36 26 78 40 128 34C186 27 236 18 290 34C318 42 340 40 358 34L358 76L0 76Z"></path>
      <path class="gt-hf" d="M0 56C46 46 96 60 156 54C216 48 268 46 358 56L358 76L0 76Z"></path>
    </svg>

    <!-- Konten teks & tombol Masuk Pasien -->
    <div class="gt-content">
      <div class="gt-text">
        <div class="gt-chip">
          <span class="gt-dot"></span>
          <span>{{ greeting }}</span>
          <span class="gt-t">{{ timeText }}</span>
        </div>
        <h2 class="gt-title">Portal Pasien RSUD R.A.A. Tjokronegoro (SAPA RSTN)</h2>
        <p class="gt-desc">Akses informasi jadwal dokter, ketersediaan tempat tidur, dan edukasi kesehatan. Masuk dengan No. Rekam Medis untuk pendaftaran dan rekam medis pasien umum.</p>
      </div>

      <router-link to="/login" class="gt-cta">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 3h3a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-3"></path>
          <path d="M3 12h12"></path>
          <path d="M11 8l4 4-4 4"></path>
        </svg>
        <span>Masuk Pasien</span>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTimeOfDay } from '../../composables/useTimeOfDay'

// Memakai ulang composable useTimeOfDay yang sudah ada agar sinkron dengan kartu pasien
const { period, greeting, timeText } = useTimeOfDay()

// gt-boot: nonaktifkan semua transisi pada render pertama agar tidak ada kilatan warna
const booting = ref(true)
onMounted(() => {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      booting.value = false
    })
  })
})
</script>

<style scoped>
/* ============================================================
   BASE CARD (DESKTOP > 720px)
   ============================================================ */
.gt-card {
  position: relative;
  width: 100%;
  min-height: 224px;
  border-radius: 28px;
  overflow: hidden;
  isolation: isolate;
  box-shadow: 0 14px 30px rgba(6, 70, 52, 0.28);
  font-family: 'Inter', system-ui, sans-serif;
  color: #fff;
  box-sizing: border-box;

  /* ── Variabel default (pagi) ── */
  --k: 1.28;
  --sun-x: 262px; --sun-y: 92px; --sun-s: .9; --sun-op: 1;
  --sun: #FFD98A; --glow: rgba(255,190,100,.55); --rays: 0;
  --moon-x: 282px; --moon-y: 150px; --moon-op: 0;
  --cloud: rgba(255,240,224,.5); --stars: 0; --birds: 1;
  --ff: 0; --hzg: .85; --hzo: 0;
  --hb: #0F6B52; --hf: #0B5A45;
  --bld: #EAF7F1; --cross: #19A974;
  --win: #FFD98A; --win-op: 0; --dot: #FFD98A;
}

/* ── Suasana siang ── */
.gt-card.gt-p-siang {
  --sun-x: 258px; --sun-y: 16px; --sun-s: 1;
  --sun: #FFF6C8; --glow: rgba(255,244,190,.5); --rays: 1;
  --cloud: rgba(255,255,255,.78); --birds: 0;
  --hzg: 0; --hb: #12805F; --hf: #0D6B4E; --dot: #FFF3A8;
}

/* ── Suasana sore ── */
.gt-card.gt-p-sore {
  --sun-x: 268px; --sun-y: 98px; --sun-s: 1.25;
  --sun: #FFB05E; --glow: rgba(255,140,60,.6);
  --cloud: rgba(255,206,170,.55); --hzg: 0; --hzo: .9;
  --hb: #1B5E48; --hf: #134936; --bld: #F3E4D3; --win-op: .55; --dot: #FFA95A;
}

/* ── Suasana malam ── */
.gt-card.gt-p-malam {
  --sun-x: 268px; --sun-y: 200px; --sun-op: 0;
  --moon-y: 20px; --moon-op: 1;
  --cloud: rgba(160,215,200,.16); --stars: 1; --birds: 0; --ff: 1;
  --hzg: 0; --hb: #08342D; --hf: #052A24;
  --bld: #1D4A45; --cross: #5EE0AE; --win-op: 1; --dot: #CDEBFF;
}

/* ── gt-boot: matikan transisi pada render awal ── */
.gt-boot,
.gt-boot *,
.gt-boot *::before,
.gt-boot *::after {
  transition: none !important;
  animation-play-state: paused !important;
}

/* ============================================================
   LANGIT
   ============================================================ */
.gt-sky {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1.4s ease;
}
.gt-sky-pagi  { background: linear-gradient(180deg, #0A6A58 0%, #138F72 55%, #3FB58E 100%); }
.gt-sky-siang { background: linear-gradient(180deg, #08725F 0%, #10947A 55%, #22B88F 100%); }
.gt-sky-sore  { background: linear-gradient(180deg, #0B5A4D 0%, #1F7F66 42%, #C7824A 100%); }
.gt-sky-malam { background: linear-gradient(180deg, #031C19 0%, #07302B 55%, #0C463F 100%); }

.gt-p-pagi  .gt-sky-pagi,
.gt-p-siang .gt-sky-siang,
.gt-p-sore  .gt-sky-sore,
.gt-p-malam .gt-sky-malam { opacity: 1; }

/* ============================================================
   BINTANG MALAM
   ============================================================ */
.gt-stars {
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 75%;
  opacity: var(--stars);
  transition: opacity 1.4s ease;
  animation: gt-tw 3.6s ease-in-out infinite;
  background-image:
    radial-gradient(1.3px 1.3px at 30px 24px, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 112px 70px, #fff 50%, transparent 52%),
    radial-gradient(1.5px 1.5px at 190px 38px, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 252px 98px, #fff 50%, transparent 52%),
    radial-gradient(1.2px 1.2px at 72px 122px, #fff 50%, transparent 52%);
  background-size: 290px 150px;
}
.gt-stars.gt-b {
  animation-duration: 5.2s;
  animation-delay: -2s;
  background-size: 370px 190px;
  background-position: 90px 40px;
}
@keyframes gt-tw {
  0%, 100% { opacity: calc(var(--stars) * .35); }
  50%      { opacity: var(--stars); }
}

/* ============================================================
   SCENE LANGIT KANAN
   ============================================================ */
.gt-scene {
  position: absolute;
  right: 0; bottom: 0;
  width: 358px; height: 176px;
  transform-origin: 100% 100%;
  transform: scale(var(--k));
}

.gt-hz {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 130px;
  transition: opacity 1.4s ease;
}
.gt-hzg {
  background: radial-gradient(ellipse 70% 90% at 78% 100%, rgba(255,206,120,.7), rgba(255,206,120,0) 70%);
  opacity: var(--hzg);
}
.gt-hzo {
  background: radial-gradient(ellipse 80% 100% at 80% 100%, rgba(255,138,60,.85), rgba(255,138,60,0) 72%);
  opacity: var(--hzo);
}

.gt-sun {
  position: absolute;
  left: 0; top: 0;
  width: 40px; height: 40px;
  border-radius: 50%;
  background: var(--sun);
  box-shadow: 0 0 22px 10px var(--glow), 0 0 60px 26px var(--glow);
  opacity: var(--sun-op);
  transform: translate(var(--sun-x), var(--sun-y)) scale(var(--sun-s));
  transition: transform 1.8s cubic-bezier(.4,0,.2,1),
              opacity 1.2s ease,
              background 1.2s ease,
              box-shadow 1.2s ease;
}
.gt-sun::before {
  content: "";
  position: absolute;
  inset: -26px;
  border-radius: 50%;
  background: repeating-conic-gradient(rgba(255,255,255,.5) 0 5deg, transparent 5deg 22.5deg);
  -webkit-mask-image: radial-gradient(circle, transparent 42%, #000 46%, rgba(0,0,0,0) 72%);
  mask-image: radial-gradient(circle, transparent 42%, #000 46%, rgba(0,0,0,0) 72%);
  opacity: var(--rays);
  transition: opacity 1.2s ease;
  animation: gt-spin 48s linear infinite;
}
@keyframes gt-spin { to { transform: rotate(360deg); } }

.gt-moon {
  position: absolute;
  left: 0; top: 0;
  width: 30px; height: 30px;
  border-radius: 50%;
  box-shadow: -9px 5px 0 0 #EAF6F0;
  opacity: var(--moon-op);
  transform: translate(var(--moon-x), var(--moon-y));
  transition: transform 1.8s cubic-bezier(.4,0,.2,1), opacity 1.2s ease;
  filter: drop-shadow(0 0 8px rgba(220,245,235,.55));
}

.gt-shootwrap {
  position: absolute;
  inset: 0;
  overflow: hidden;
  opacity: var(--stars);
  transition: opacity 1.4s ease;
}
.gt-shoot {
  position: absolute;
  left: 230px; top: 14px;
  width: 64px; height: 1.5px;
  background: linear-gradient(90deg, rgba(255,255,255,0), #fff);
  transform: rotate(152deg);
  opacity: 0;
  animation: gt-shoot 8s ease-in infinite 2s;
}
@keyframes gt-shoot {
  0%, 86% { opacity: 0; transform: translate(0, 0) rotate(152deg); }
  88%     { opacity: 1; }
  100%    { opacity: 0; transform: translate(-110px, 58px) rotate(152deg); }
}

.gt-ffs {
  position: absolute;
  inset: 0;
  opacity: var(--ff);
  transition: opacity 1.4s ease;
}
.gt-ffs i {
  position: absolute;
  width: 3px; height: 3px;
  border-radius: 50%;
  background: #FFE9A0;
  box-shadow: 0 0 6px 2px rgba(255,233,160,.7);
  animation: gt-float 6s ease-in-out infinite;
}
.gt-ffs i:nth-child(1) { left: 236px; top: 104px; }
.gt-ffs i:nth-child(2) { left: 196px; top: 118px; animation-duration: 7.5s; animation-delay: -2s; }
.gt-ffs i:nth-child(3) { left: 318px; top: 96px;  animation-duration: 5.5s; animation-delay: -3.4s; }
.gt-ffs i:nth-child(4) { left: 150px; top: 126px; animation-duration: 8s;   animation-delay: -1s; }
@keyframes gt-float {
  0%, 100% { transform: translate(0, 0);        opacity: .2; }
  25%      {                                    opacity: 1; }
  50%      { transform: translate(10px, -12px); opacity: .4; }
  75%      {                                    opacity: .9; }
}

/* ============================================================
   AWAN & BURUNG
   ============================================================ */
.gt-cloud {
  position: absolute;
  height: 14px; width: 64px;
  border-radius: 14px;
  background: var(--cloud);
  transition: background 1.4s ease;
  animation: gt-drift 120s linear infinite;
}
.gt-cloud::before,
.gt-cloud::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  background: inherit;
  transition: background 1.4s ease;
}
.gt-cloud::before { width: 28px; height: 28px; left: 10px; top: -14px; }
.gt-cloud::after  { width: 22px; height: 22px; left: 32px; top: -9px; }

.gt-c1 { top: 34px; left: 0; animation-delay: -40s; }
.gt-c2 { top: 92px; left: 0; width: 48px; animation-duration: 160s; animation-delay: -95s; }
.gt-c3 { top: 16px; left: 0; width: 56px; animation-duration: 200s; animation-delay: -150s; }
.gt-c4 { top: 64px; left: 0; width: 52px; animation-duration: 140s; animation-delay: -15s; }
@keyframes gt-drift {
  from { transform: translateX(-140px); }
  to   { transform: translateX(1900px); }
}

.gt-birds {
  position: absolute;
  inset: 0;
  opacity: var(--birds);
  transition: opacity 1.2s ease;
  pointer-events: none;
}
.gt-bird {
  position: absolute;
  left: 0;
  animation: gt-fly 28s linear infinite;
}
.gt-bird.gt-b2 { animation-duration: 38s; animation-delay: -14s; }
@keyframes gt-fly {
  from { transform: translateX(-40px); }
  to   { transform: translateX(1900px); }
}
.gt-bird path {
  animation: gt-flap .7s ease-in-out infinite alternate;
  transform-box: fill-box;
  transform-origin: center;
}
@keyframes gt-flap {
  from { transform: scaleY(1); }
  to   { transform: scaleY(.45); }
}

/* ============================================================
   SCRIM, GEDUNG RS & BUKIT
   ============================================================ */
.gt-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg,
    rgba(2,38,28,.62) 0%,
    rgba(2,38,28,.46) 46%,
    rgba(2,38,28,.14) 78%,
    rgba(2,38,28,0) 100%);
}

.gt-bld {
  position: absolute;
  right: 26px; bottom: 42px;
  width: 36px; height: 32px;
  transform-origin: 100% 100%;
  transform: scale(var(--k));
}
.gt-bld-body  { fill: var(--bld);   transition: fill 1.4s ease; }
.gt-bld-cross { fill: var(--cross); transition: fill 1.4s ease; }
.gt-bld-win   { fill: var(--win);   opacity: var(--win-op); transition: opacity 1.4s ease; }

.gt-hills {
  position: absolute;
  left: 0; bottom: 0;
  width: 100%; height: 84px;
  display: block;
}
.gt-hb { fill: var(--hb); transition: fill 1.4s ease; }
.gt-hf { fill: var(--hf); transition: fill 1.4s ease; }

/* ============================================================
   KONTEN & TOMBOL CTA (DESKTOP)
   ============================================================ */
.gt-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 28px 46px 52px;
  min-height: 224px;
  box-sizing: border-box;
}

.gt-text {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.gt-chip {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 15px 8px 12px;
  border-radius: 999px;
  background: rgba(255,255,255,.16);
  border: 1px solid rgba(255,255,255,.26);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

.gt-dot {
  width: 9px; height: 9px;
  border-radius: 50%;
  background: var(--dot);
  box-shadow: 0 0 0 3px rgba(255,255,255,.14), 0 0 10px var(--dot);
  transition: background 1.2s ease;
}

.gt-t {
  font-weight: 500;
  opacity: .82;
  font-variant-numeric: tabular-nums;
}

.gt-title {
  margin: 0;
  font-size: 30px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -.01em;
  text-shadow: 0 1px 10px rgba(0,30,20,.35);
}

.gt-desc {
  margin: 0;
  max-width: 680px;
  font-size: 16px;
  line-height: 1.55;
  color: rgba(255,255,255,.95);
  text-shadow: 0 1px 6px rgba(0,30,20,.4);
}

.gt-cta {
  box-sizing: border-box;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 52px;
  padding: 0 28px;
  border: 0;
  cursor: pointer;
  border-radius: 16px;
  background: #fff;
  color: #0B5A45;
  text-decoration: none;
  font: 700 16px/1 'Inter', system-ui, sans-serif;
  box-shadow: 0 8px 22px rgba(2,38,28,.28);
  transition: background 0.2s ease, transform 0.15s ease;
}
.gt-cta:hover {
  background: #ECFDF5;
}
.gt-cta:active {
  transform: scale(0.97);
}
.gt-cta:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

/* ============================================================
   DESKTOP SEDANG / TABLET (721px - 1280px) - jaga tinggi <= 260px
   ============================================================ */
@media (min-width: 721px) and (max-width: 1280px) {
  .gt-content {
    padding: 22px 32px 48px;
    gap: 20px;
  }
  .gt-text {
    gap: 8px;
  }
  .gt-title {
    font-size: 22px;
    line-height: 1.2;
  }
  .gt-desc {
    font-size: 13.5px;
    line-height: 1.45;
  }
  .gt-cta {
    height: 46px;
    padding: 0 22px;
    font-size: 15px;
  }
}

/* ============================================================
   BENTUK HP (MAX-WIDTH 720px)
   ============================================================ */
@media (max-width: 720px) {
  .gt-card {
    --k: 1;
    width: calc(100% + 8px);
    margin-inline: -4px;
    border-radius: 20px;
    min-height: 224px;
    box-shadow: 0 10px 22px rgba(6, 70, 52, 0.26);
  }
  .gt-content {
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 18px 18px 19px;
    min-height: 224px;
  }
  .gt-text {
    flex: none;
    gap: 10px;
  }
  .gt-chip {
    padding: 5px 10px 5px 8px;
    font-size: 11px;
    gap: 6px;
  }
  .gt-dot {
    width: 7px; height: 7px;
    box-shadow: 0 0 0 2px rgba(255,255,255,.14), 0 0 8px var(--dot);
  }
  .gt-scrim {
    background: linear-gradient(100deg,
      rgba(2,38,28,.6) 0%,
      rgba(2,38,28,.45) 70%,
      rgba(2,38,28,.22) 100%);
  }
  .gt-title {
    font-size: 17px;
    line-height: 1.28;
  }
  .gt-desc {
    max-width: none;
    font-size: 11px;
    line-height: 1.45;
  }
  .gt-cta {
    width: auto;
    height: 34px;
    padding: 0 14px;
    gap: 6px;
    font-size: 12px;
    border-radius: 12px;
    box-shadow: 0 6px 16px rgba(2,38,28,.3);
  }
  .gt-cta svg {
    width: 14px; height: 14px;
  }
  .gt-hills {
    height: 64px;
  }
  .gt-bld {
    right: 16px;
    bottom: 32px;
  }
  .gt-c4,
  .gt-bird.gt-b2 {
    display: none;
  }
}

/* ============================================================
   PREFERS-REDUCED-MOTION
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  .gt-card,
  .gt-card *,
  .gt-card *::before,
  .gt-card *::after {
    animation: none !important;
    transition: none !important;
  }
  .gt-c1 { left: 6%; }
  .gt-c2 { left: 44%; }
  .gt-c3 { left: 26%; }
  .gt-c4 { left: 62%; }
}
</style>
