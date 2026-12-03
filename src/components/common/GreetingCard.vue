<template>
  <section
    :class="['gc-card', 'gc-p-' + period, { 'gc-boot': booting }]"
    :aria-label="'Kartu sapaan pasien, suasana ' + period"
  >
    <!-- Lapisan langit – 4 gradien saling overlap, hanya yang aktif opacity 1 -->
    <div class="gc-sky gc-sky-pagi" aria-hidden="true"></div>
    <div class="gc-sky gc-sky-siang" aria-hidden="true"></div>
    <div class="gc-sky gc-sky-sore" aria-hidden="true"></div>
    <div class="gc-sky gc-sky-malam" aria-hidden="true"></div>

    <!-- Bintang-bintang -->
    <div class="gc-starfield" aria-hidden="true">
      <i class="gc-stars gc-a"></i>
      <i class="gc-stars gc-b"></i>
    </div>

    <!-- Bintang jatuh -->
    <div class="gc-shootwrap" aria-hidden="true">
      <i class="gc-shoot"></i>
    </div>

    <!-- Cahaya cakrawala (pagi / sore) -->
    <div class="gc-hz gc-hzg" aria-hidden="true"></div>
    <div class="gc-hz gc-hzo" aria-hidden="true"></div>

    <!-- Matahari & Bulan -->
    <div class="gc-sun" aria-hidden="true"></div>
    <div class="gc-moon" aria-hidden="true"></div>

    <!-- Awan -->
    <div class="gc-cloud gc-c1" aria-hidden="true"></div>
    <div class="gc-cloud gc-c2" aria-hidden="true"></div>
    <div class="gc-cloud gc-c3" aria-hidden="true"></div>

    <!-- Burung (hanya pagi & siang) -->
    <svg class="gc-birds" viewBox="0 0 358 110" aria-hidden="true">
      <g transform="translate(0 34)">
        <g class="gc-bird">
          <path d="M0 0q4-5 8 0q4-5 8 0" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.4" stroke-linecap="round"></path>
        </g>
      </g>
      <g transform="translate(0 54)">
        <g class="gc-bird gc-b2">
          <path d="M0 0q3-4 6 0q3-4 6 0" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1.2" stroke-linecap="round"></path>
        </g>
      </g>
    </svg>

    <!-- Kunang-kunang (malam) -->
    <div class="gc-ffs" aria-hidden="true">
      <i></i><i></i><i></i><i></i>
    </div>

    <!-- Scrim gelap kiri supaya teks terbaca -->
    <div class="gc-scrim" aria-hidden="true"></div>

    <!-- Gedung RS (diletakkan sebelum bukit agar bagian bawahnya tertutup bukit belakang) -->
    <svg class="gc-hospital" viewBox="0 0 36 32" aria-hidden="true">
      <rect class="gc-bld-body" x="0" y="0" width="36" height="32" rx="3"></rect>
      <path class="gc-bld-cross" d="M15.5 5h5v4.5h4.5v5h-4.5v4.5h-5v-4.5h-4.5v-5h4.5z"></path>
      <rect class="gc-bld-win" x="4" y="23" width="4" height="5" rx="1"></rect>
      <rect class="gc-bld-win" x="16" y="23" width="4" height="5" rx="1"></rect>
      <rect class="gc-bld-win" x="28" y="23" width="4" height="5" rx="1"></rect>
    </svg>

    <!-- Bukit penuh selebar kartu -->
    <svg class="gc-hills" viewBox="0 0 358 76" preserveAspectRatio="none" aria-hidden="true">
      <path class="gc-hb" d="M0 40C36 26 78 40 128 34C186 27 236 18 290 34C318 42 340 40 358 34L358 76L0 76Z"></path>
      <path class="gc-hf" d="M0 56C46 46 96 60 156 54C216 48 268 46 358 56L358 76L0 76Z"></path>
    </svg>

    <!-- Konten teks -->
    <div class="gc-content">
      <div class="gc-chip">
        <span class="gc-dot"></span>
        <span>{{ greeting }}</span>
        <span class="gc-t">{{ timeText }}</span>
      </div>
      <h2 class="gc-name">{{ name }}</h2>
      <p class="gc-desc">
        Selamat datang di Portal Pasien RSUD R.A.A. Tjokronegoro. Akses seluruh layanan
        kesehatan dan informasi medis Anda dengan cepat.
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTimeOfDay } from '../../composables/useTimeOfDay'

// Props
const props = defineProps({
  name: {
    type: String,
    required: true
  }
})

// Composable waktu
const { period, greeting, timeText } = useTimeOfDay()

// gc-boot: matikan semua transisi pada render pertama agar tidak ada kilatan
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
   BASE CARD
   ============================================================ */
.gc-card {
  position: relative;
  width: 100%;
  min-height: 176px;
  container-type: inline-size;
  border-radius: 24px;
  overflow: hidden;
  isolation: isolate;
  box-shadow: 0 10px 24px rgba(6, 70, 52, 0.28);
  font-family: 'Inter', system-ui, sans-serif;
  color: #fff;

  /* ── Variabel default (pagi) — sun/moon diukur dari kanan-bawah ── */
  --sun-x: -56px; --sun-y: -44px; --sun-s: .9; --sun-op: 1;
  --sun: #FFD98A; --glow: rgba(255,190,100,.55); --rays: 0;
  --moon-x: -46px; --moon-y: 4px; --moon-op: 0;
  --cloud: rgba(255,240,224,.5); --stars: 0; --birds: 1;
  --ff: 0; --hzg: .85; --hzo: 0;
  --hb: #0F6B52; --hf: #0B5A45;
  --bld: #EAF7F1; --cross: #19A974;
  --win: #FFD98A; --win-op: 0; --dot: #FFD98A;
}

/* ── Suasana siang ── */
.gc-p-siang {
  --sun-x: -60px; --sun-y: -120px; --sun-s: 1;
  --sun: #FFF6C8; --glow: rgba(255,244,190,.5); --rays: 1;
  --cloud: rgba(255,255,255,.78); --birds: 0;
  --hzg: 0; --hb: #12805F; --hf: #0D6B4E; --dot: #FFF3A8;
}

/* ── Suasana sore ── */
.gc-p-sore {
  --sun-x: -50px; --sun-y: -38px; --sun-s: 1.25;
  --sun: #FFB05E; --glow: rgba(255,140,60,.6);
  --cloud: rgba(255,206,170,.55); --hzg: 0; --hzo: .9;
  --hb: #1B5E48; --hf: #134936; --bld: #F3E4D3; --win-op: .55; --dot: #FFA95A;
}

/* ── Suasana malam ── */
.gc-p-malam {
  --sun-x: -50px; --sun-y: 64px; --sun-op: 0;
  --moon-y: -126px; --moon-op: 1;
  --cloud: rgba(160,215,200,.16); --stars: 1; --birds: 0; --ff: 1;
  --hzg: 0; --hb: #08342D; --hf: #052A24;
  --bld: #1D4A45; --cross: #5EE0AE; --win-op: 1; --dot: #CDEBFF;
}

/* ── gc-boot: matikan semua transisi pada render pertama ── */
.gc-boot,
.gc-boot * {
  transition: none !important;
  animation-play-state: paused !important;
}

/* ============================================================
   LANGIT (4 layer, hanya yang aktif opacity 1)
   ============================================================ */
.gc-sky {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1.4s ease;
}
.gc-sky-pagi   { background: linear-gradient(180deg, #0A6A58 0%, #138F72 55%, #3FB58E 100%); }
.gc-sky-siang  { background: linear-gradient(180deg, #08725F 0%, #10947A 55%, #22B88F 100%); }
.gc-sky-sore   { background: linear-gradient(180deg, #0B5A4D 0%, #1F7F66 42%, #C7824A 100%); }
.gc-sky-malam  { background: linear-gradient(180deg, #031C19 0%, #07302B 55%, #0C463F 100%); }

.gc-p-pagi  .gc-sky-pagi,
.gc-p-siang .gc-sky-siang,
.gc-p-sore  .gc-sky-sore,
.gc-p-malam .gc-sky-malam { opacity: 1; }

/* ============================================================
   CAKRAWALA CAHAYA
   ============================================================ */
.gc-hz {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 130px;
  transition: opacity 1.4s ease;
}
.gc-hzg {
  background: radial-gradient(ellipse 70% 90% at 78% 100%, rgba(255,206,120,.7), rgba(255,206,120,0) 70%);
  opacity: var(--hzg);
}
.gc-hzo {
  background: radial-gradient(ellipse 80% 100% at 80% 100%, rgba(255,138,60,.85), rgba(255,138,60,0) 72%);
  opacity: var(--hzo);
}

/* ============================================================
   MATAHARI
   ============================================================ */
.gc-sun {
  position: absolute;
  right: 0; bottom: 0;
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
.gc-sun::before {
  content: "";
  position: absolute;
  inset: -26px;
  border-radius: 50%;
  background: repeating-conic-gradient(rgba(255,255,255,.5) 0 5deg, transparent 5deg 22.5deg);
  -webkit-mask-image: radial-gradient(circle, transparent 42%, #000 46%, rgba(0,0,0,0) 72%);
  mask-image: radial-gradient(circle, transparent 42%, #000 46%, rgba(0,0,0,0) 72%);
  opacity: var(--rays);
  transition: opacity 1.2s ease;
  animation: gc-spin 48s linear infinite;
}
@keyframes gc-spin { to { transform: rotate(360deg); } }

/* ============================================================
   BULAN
   ============================================================ */
.gc-moon {
  position: absolute;
  right: 0; bottom: 0;
  width: 30px; height: 30px;
  border-radius: 50%;
  box-shadow: -9px 5px 0 0 #EAF6F0;
  opacity: var(--moon-op);
  transform: translate(var(--moon-x), var(--moon-y));
  transition: transform 1.8s cubic-bezier(.4,0,.2,1), opacity 1.2s ease;
  filter: drop-shadow(0 0 8px rgba(220,245,235,.55));
}

/* ============================================================
   BINTANG & BINTANG JATUH
   ============================================================ */
.gc-starfield,
.gc-shootwrap,
.gc-ffs {
  position: absolute;
  inset: 0;
  opacity: var(--stars);
  transition: opacity 1.4s ease;
}
.gc-ffs { opacity: var(--ff); }
.gc-shootwrap { overflow: hidden; }

.gc-stars {
  position: absolute;
  left: 0; top: 0;
  display: block;
  width: 1.5px; height: 1.5px;
  border-radius: 50%;
}
.gc-a {
  box-shadow:
    24px 18px rgba(255,255,255,.9),  70px 52px rgba(255,255,255,.9),
    120px 14px rgba(255,255,255,.9), 168px 40px rgba(255,255,255,.9),
    205px 12px rgba(255,255,255,.9), 236px 60px rgba(255,255,255,.9),
    300px 30px rgba(255,255,255,.9), 334px 70px rgba(255,255,255,.9),
    48px 86px rgba(255,255,255,.9);
  animation: gc-twinkle 3.2s ease-in-out infinite;
}
.gc-b {
  left: auto;
  right: min(358px, 100%);
  box-shadow:
    92px 30px rgba(255,255,255,.9),  140px 66px rgba(255,255,255,.9),
    188px 24px rgba(255,255,255,.9), 252px 20px rgba(255,255,255,.9),
    318px 12px rgba(255,255,255,.9),  12px 60px rgba(255,255,255,.9),
    110px 84px rgba(255,255,255,.9), 282px 64px rgba(255,255,255,.9);
  animation: gc-twinkle 4.4s ease-in-out -1.6s infinite;
}
@keyframes gc-twinkle {
  0%, 100% { opacity: .3; }
  50%       { opacity: 1; }
}

.gc-shoot {
  position: absolute;
  right: 64px; top: 14px;
  width: 64px; height: 1.5px;
  background: linear-gradient(90deg, rgba(255,255,255,0), #fff);
  transform: rotate(152deg);
  opacity: 0;
  animation: gc-shoot 8s ease-in infinite 2s;
}
@keyframes gc-shoot {
  0%, 86% { opacity: 0; transform: translate(0, 0) rotate(152deg); }
  88%      { opacity: 1; }
  100%     { opacity: 0; transform: translate(-110px, 58px) rotate(152deg); }
}

/* ============================================================
   KUNANG-KUNANG
   ============================================================ */
.gc-ffs i {
  position: absolute;
  width: 3px; height: 3px;
  border-radius: 50%;
  background: #FFE9A0;
  box-shadow: 0 0 6px 2px rgba(255,233,160,.7);
  animation: gc-float 6s ease-in-out infinite;
}
.gc-ffs i:nth-child(1) { right: 119px; top: 104px; }
.gc-ffs i:nth-child(2) { right: 159px; top: 118px; animation-duration: 7.5s; animation-delay: -2s; }
.gc-ffs i:nth-child(3) { right: 37px;  top: 96px;  animation-duration: 5.5s; animation-delay: -3.4s; }
.gc-ffs i:nth-child(4) { right: 205px; top: 126px; animation-duration: 8s;   animation-delay: -1s; }
@keyframes gc-float {
  0%, 100% { transform: translate(0, 0);         opacity: .2; }
  25%       {                                      opacity: 1; }
  50%       { transform: translate(10px, -12px);  opacity: .4; }
  75%       {                                      opacity: .9; }
}

/* ============================================================
   AWAN
   ============================================================ */
.gc-cloud {
  position: absolute;
  height: 12px; width: 56px;
  border-radius: 12px;
  background: var(--cloud);
  transition: background 1.4s ease;
  animation: gc-drift 90s linear infinite;
}
.gc-cloud::before,
.gc-cloud::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  background: inherit;
  transition: background 1.4s ease;
}
.gc-cloud::before { width: 24px; height: 24px; left: 9px;  top: -12px; }
.gc-cloud::after  { width: 19px; height: 19px; left: 28px; top: -8px; }

.gc-c1 { top: 26px; left: -80px; animation-delay: -30s; }
.gc-c2 { top: 60px; left: -80px; width: 42px; animation-duration: 120s; animation-delay: -72s; }
.gc-c3 { top: 12px; left: -80px; width: 48px; animation-duration: 150s; animation-delay: -118s; }
@keyframes gc-drift {
  from { transform: translateX(0); }
  to   { transform: translateX(calc(100cqw + 160px)); }
}

/* ============================================================
   BURUNG
   ============================================================ */
.gc-birds {
  position: absolute;
  right: 0; top: 0;
  width: 358px; height: 110px;
  opacity: var(--birds);
  transition: opacity 1.2s ease;
}
.gc-bird {
  animation: gc-fly 22s linear infinite;
  transform-box: fill-box;
}
.gc-b2 { animation-duration: 30s; animation-delay: -12s; }
@keyframes gc-fly {
  from { transform: translateX(-30px); }
  to   { transform: translateX(400px); }
}
.gc-bird path {
  animation: gc-flap .7s ease-in-out infinite alternate;
  transform-box: fill-box;
  transform-origin: center;
}
@keyframes gc-flap {
  from { transform: scaleY(1); }
  to   { transform: scaleY(.45); }
}

/* ============================================================
   SCRIM
   ============================================================ */
.gc-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg,
    rgba(2,38,28,.62) 0%,
    rgba(2,38,28,.4) 52%,
    rgba(2,38,28,0) 78%);
}

/* ============================================================
   BUKIT & GEDUNG RS
   ============================================================ */
.gc-hospital {
  position: absolute;
  right: 18px;
  bottom: 35px;
  width: 36px;
  height: 32px;
  display: block;
}
.gc-hills {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  width: 100%; height: 76px;
  display: block;
}
.gc-hb       { fill: var(--hb);    transition: fill 1.4s ease; }
.gc-hf       { fill: var(--hf);    transition: fill 1.4s ease; }
.gc-bld-body { fill: var(--bld);   transition: fill 1.4s ease; }
.gc-bld-cross{ fill: var(--cross); transition: fill 1.4s ease; }
.gc-bld-win  { fill: var(--win);   opacity: var(--win-op); transition: opacity 1.4s ease; }

/* ============================================================
   KONTEN TEKS
   ============================================================ */
.gc-content {
  position: relative;
  z-index: 2;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 176px;
  box-sizing: border-box;
}

.gc-chip {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 10px;
  border-radius: 999px;
  background: rgba(255,255,255,.16);
  border: 1px solid rgba(255,255,255,.24);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
}

.gc-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--dot);
  box-shadow: 0 0 0 3px rgba(255,255,255,.14), 0 0 10px var(--dot);
  transition: background 1.2s ease;
}

.gc-t {
  font-weight: 500;
  opacity: .8;
  font-variant-numeric: tabular-nums;
}

.gc-name {
  margin: 0;
  font-size: 23px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: .01em;
  text-shadow: 0 1px 8px rgba(0,30,20,.35);
}

.gc-desc {
  margin: 0;
  max-width: calc(100% - 64px);
  font-size: 12.5px;
  line-height: 1.5;
  color: rgba(255,255,255,.93);
  text-shadow: 0 1px 6px rgba(0,30,20,.35);
}

/* ============================================================
   PREFERS-REDUCED-MOTION
   ============================================================ */
@media (prefers-reduced-motion: reduce) {
  .gc-sun,
  .gc-moon,
  .gc-sky,
  .gc-hz,
  .gc-sun::before,
  .gc-starfield,
  .gc-stars,
  .gc-shootwrap,
  .gc-shoot,
  .gc-ffs,
  .gc-ffs i,
  .gc-bird,
  .gc-bird path,
  .gc-birds,
  .gc-cloud,
  .gc-hb,
  .gc-hf,
  .gc-bld-body,
  .gc-bld-cross,
  .gc-bld-win,
  .gc-dot {
    animation: none !important;
    transition: none !important;
  }
  /* Posisi statis untuk awan agar tetap terlihat */
  .gc-c1 { left: 12%; }
  .gc-c2 { left: 64%; }
  .gc-c3 { left: 42%; }
}
</style>
