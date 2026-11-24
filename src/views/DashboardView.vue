<template>
  <div class="flex flex-col gap-6 md:gap-8 max-w-7xl mx-auto" style="animation: fade-in 0.4s ease-out;">
    <!-- Welcome Card for Logged In User -->
    <div
      v-if="authStore.isAuthenticated"
      class="rounded-3xl overflow-hidden relative shadow-lg shadow-emerald-950/10 border border-emerald-800/30"
      style="background: linear-gradient(135deg, #064e3b 0%, #059669 50%, #0d9488 100%);"
    >
      <div class="absolute -top-12 -right-12 w-56 h-56 bg-white/10 rounded-full blur-sm pointer-events-none"></div>
      <div class="absolute -bottom-8 right-24 w-36 h-36 bg-white/5 rounded-full blur-sm pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/3 w-20 h-20 bg-white/5 rounded-full pointer-events-none"></div>
      
      <div class="relative p-5 sm:p-7 md:p-9 flex items-center justify-between gap-6">
        <div class="space-y-2.5">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-50 text-xs font-semibold backdrop-blur-md border border-white/20 shadow-sm">
            <span>{{ greeting }}</span>
          </div>
          <h2 class="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            {{ authStore.namaPasien || ('Pasien RM ' + authStore.userNorm) }}
          </h2>
          <p class="text-emerald-100/90 text-xs sm:text-sm leading-relaxed max-w-2xl">
            Selamat datang di Portal Pasien RSUD R.A.A. Tjokronegoro. Akses seluruh layanan kesehatan dan informasi medis Anda dengan cepat.
          </p>
        </div>

        <div class="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/25 shrink-0 shadow-inner hidden sm:flex">
          <svg class="w-9 h-9 md:w-11 md:h-11 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- Welcome Card for Guest / Unauthenticated User -->
    <div
      v-else
      class="rounded-3xl overflow-hidden relative shadow-lg shadow-emerald-950/10 border border-emerald-800/30"
      style="background: linear-gradient(135deg, #064e3b 0%, #059669 50%, #0d9488 100%);"
    >
      <div class="absolute -top-12 -right-12 w-56 h-56 bg-white/10 rounded-full blur-sm pointer-events-none"></div>
      <div class="absolute -bottom-8 right-24 w-36 h-36 bg-white/5 rounded-full blur-sm pointer-events-none"></div>
      
      <div class="relative p-5 sm:p-7 md:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div class="space-y-2.5">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-50 text-xs font-semibold backdrop-blur-md border border-white/20 shadow-sm">
            <span>🏥 RSUD R.A.A. Tjokronegoro</span>
          </div>
          <h2 class="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Portal Pasien RSUD R.A.A. Tjokronegoro (SAPA RSTN)
          </h2>
          <p class="text-emerald-100/90 text-xs sm:text-sm leading-relaxed max-w-xl">
            Akses informasi jadwal dokter, ketersediaan tempat tidur, dan edukasi kesehatan. Masuk dengan No. Rekam Medis untuk pendaftaran dan rekam medis pasien umum.
          </p>
        </div>

        <router-link
          to="/login"
          class="self-start sm:self-center inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-emerald-800 font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-50 transition-all duration-200 shrink-0 active:scale-95"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
          <span>Masuk Pasien</span>
        </router-link>
      </div>
    </div>

    <!-- Main Menu & Services Grid -->
    <div class="flex flex-col gap-3">
      <div class="flex items-center justify-between px-0.5">
        <div>
          <h3 class="text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider">
            {{ authStore.isAuthenticated ? 'Menu Layanan Pasien' : 'Layanan Publik' }}
          </h3>
          <p class="text-[11px] sm:text-xs text-gray-400">
            {{ authStore.isAuthenticated ? 'Pilih menu layanan yang Anda butuhkan' : 'Menu informasi yang dapat diakses secara langsung' }}
          </p>
        </div>
      </div>

      <!-- Menu Grid: Frameless modern icon-first layout -->
      <div
        class="grid gap-y-4 gap-x-2 sm:gap-4 md:gap-5 py-1"
        :class="authStore.isAuthenticated ? 'grid-cols-4 sm:grid-cols-4 md:grid-cols-8' : 'grid-cols-4 sm:grid-cols-4'"
      >
        <router-link
          v-for="menu in displayedMenus"
          :key="menu.to"
          :to="menu.to"
          class="group flex flex-col items-center text-center justify-start gap-2 py-1 px-1 active:scale-95 transition-all duration-150"
        >
          <!-- Icon: gambar final 3D atau fallback ke SVG lama dengan badge -->
          <div
            class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center transition-all duration-150"
            :class="getMenuIconSrc(menu.slug) && !menu.iconGagal
              ? ''
              : [menu.bgClass, menu.tileClass, 'rounded-2xl overflow-hidden border border-black/5']"
          >
            <img
              v-if="getMenuIconSrc(menu.slug) && !menu.iconGagal"
              :src="getMenuIconSrc(menu.slug)"
              :alt="menu.label"
              class="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-150"
              @error="menu.iconGagal = true"
            />
            <component
              v-else
              :is="menu.iconComponent"
              class="w-6 h-6 sm:w-7 sm:h-7"
              :class="menu.iconClass"
            />
          </div>

          <!-- Menu Label -->
          <span
            class="text-[11px] sm:text-xs font-semibold text-gray-700 group-hover:text-emerald-700 transition-colors leading-tight text-center max-w-[80px] sm:max-w-[100px]"
          >
            {{ menu.label }}
          </span>
        </router-link>

        <!-- Item Lainnya (Kustomisasi Menu) — hanya saat login -->
        <router-link
          v-if="authStore.isAuthenticated"
          to="/kustomisasi-menu-beranda"
          class="group flex flex-col items-center text-center justify-start gap-2 py-1 px-1 active:scale-95 transition-all duration-150"
        >
          <!-- Icon: gambar final atau fallback SVG dots -->
          <div
            class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center transition-all duration-150"
            :class="lainnyaSrc && !lainnyaIconGagal
              ? ''
              : 'rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-200 border border-black/5 shadow-[0_4px_10px_-2px_rgba(107,114,128,0.35),inset_0_1px_1px_rgba(255,255,255,0.8)]'"
          >
            <img
              v-if="lainnyaSrc && !lainnyaIconGagal"
              :src="lainnyaSrc"
              alt="Lainnya"
              class="w-full h-full object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-150"
              @error="lainnyaIconGagal = true"
            />
            <svg
              v-else
              class="w-6 h-6 sm:w-7 sm:h-7 text-gray-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <circle cx="8" cy="8" r="2.5"/>
              <circle cx="16" cy="8" r="2.5"/>
              <circle cx="8" cy="16" r="2.5"/>
              <circle cx="16" cy="16" r="2.5"/>
            </svg>
          </div>

          <!-- Label -->
          <span
            class="text-[11px] sm:text-xs font-semibold text-gray-700 group-hover:text-emerald-700 transition-colors leading-tight text-center max-w-[80px] sm:max-w-[100px]"
          >
            Lainnya
          </span>
        </router-link>
      </div>
    </div>

    <!-- Login Invitation Card (If Guest) -->
    <div v-if="!authStore.isAuthenticated" class="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-5 sm:p-7 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="space-y-1.5">
        <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[11px] font-bold">
          🔒 Fitur Khusus Pasien Terdaftar
        </div>
        <h3 class="text-base sm:text-lg font-bold">Ingin Melakukan Pendaftaran Online & Cek Antrian?</h3>
        <p class="text-xs text-gray-300 max-w-lg leading-relaxed">
          Masuk dengan Nomor Rekam Medis & Tanggal Lahir untuk mengakses Pendaftaran Poli, Riwayat Reservasi, Antrian Farmasi, dan Hasil Radiologi.
        </p>
      </div>
      <router-link
        to="/login"
        class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 shadow-sm active:scale-95"
      >
        <span>Masuk Sekarang</span>
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </router-link>
    </div>

    <!-- Info Cards Section (Only for Logged In User) -->
    <div v-if="authStore.isAuthenticated" class="grid md:grid-cols-2 gap-5 sm:gap-6">
      <!-- Status Card -->
      <div class="p-5 sm:p-7 border border-gray-100/90 rounded-2xl shadow-sm bg-white flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-800 text-sm sm:text-base">Status Antrian Hari Ini</h3>
              <p class="text-[11px] text-gray-400">Informasi antrian poliklinik & farmasi</p>
            </div>
          </div>
          <router-link to="/antrian-farmasi" class="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
            Cek Antrian &rarr;
          </router-link>
        </div>
        <div class="bg-gray-50/80 border border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2">
          <div class="w-10 h-10 rounded-full bg-gray-200/60 flex items-center justify-center text-gray-400">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/>
            </svg>
          </div>
          <p class="text-gray-600 font-semibold text-xs sm:text-sm">Tidak ada antrian aktif saat ini</p>
          <p class="text-gray-400 text-[11px]">Daftar pemeriksaan untuk mendapatkan nomor antrian</p>
        </div>
      </div>

      <!-- Jadwal Card -->
      <div class="p-5 sm:p-7 border border-gray-100/90 rounded-2xl shadow-sm bg-white flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div>
              <h3 class="font-bold text-gray-800 text-sm sm:text-base">Jadwal Reservasi</h3>
              <p class="text-[11px] text-gray-400">Kunjungan atau kontrol dokter berikutnya</p>
            </div>
          </div>
          <router-link to="/riwayat-reservasi" class="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
            Lihat Semua &rarr;
          </router-link>
        </div>
        <div class="bg-gray-50/80 border border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2">
          <div class="w-10 h-10 rounded-full bg-gray-200/60 flex items-center justify-center text-gray-400">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            </svg>
          </div>
          <p class="text-gray-600 font-semibold text-xs sm:text-sm">Belum ada jadwal terdaftar</p>
          <p class="text-gray-400 text-[11px]">Jadwal kontrol dokter Anda akan ditampilkan di sini</p>
        </div>
      </div>
    </div>

    <!-- Contact & Info Banner -->
    <div class="p-5 sm:p-6 bg-emerald-50/70 border border-emerald-200/70 rounded-2xl">
      <div class="flex items-start gap-3.5">
        <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        </div>
        <div class="space-y-1">
          <p class="text-emerald-900 font-bold text-xs sm:text-sm">Pusat Layanan & Bantuan RSUD</p>
          <p class="text-emerald-700 text-xs sm:text-sm leading-relaxed">
            Informasi layanan rawat jalan, jadwal dokter, maupun bantuan teknis dapat menghubungi Customer Care RSUD R.A.A. Tjokronegoro Purworejo.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, h, onMounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

// Key localStorage untuk kustomisasi menu (konsisten dengan KustomisasiMenuBerandaView)
const STORAGE_KEY_MENU = 'sapa_menu_beranda'

// State menu aktif tersimpan (array of id/route path)
const menuAktifTersimpan = ref(null)

// ─── Import ikon final 3D via glob (aman: hanya file yang ada yang di-import) ──
const menuIcons = import.meta.glob('../assets/menu-icons/*.png', { eager: true })

function getMenuIconSrc(slug) {
  if (!slug) return null
  const match = Object.entries(menuIcons).find(([path]) => path.endsWith(`/${slug}.png`))
  return match ? match[1].default : null
}

// Src & fallback state untuk item "Lainnya" (hardcoded slug)
const lainnyaSrc = getMenuIconSrc('lainnya')
const lainnyaIconGagal = ref(false)

onMounted(() => {
  if (authStore.isAuthenticated) {
    authStore.fetchProfile()
    loadMenuTersimpan()
  }
})

function loadMenuTersimpan() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_MENU)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length > 0) {
        menuAktifTersimpan.value = parsed
      }
    }
  } catch {
    menuAktifTersimpan.value = null
  }
}

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return '🌅 Selamat Pagi'
  if (hour < 15) return '☀️ Selamat Siang'
  if (hour < 18) return '🌇 Selamat Sore'
  return '🌙 Selamat Malam'
})

function createIcon(paths) {
  return {
    render() {
      return h('svg', {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }, paths.map(d => h('path', { d })))
    }
  }
}

// Public Menus (Accessible without login)
const publicMenus = [
  {
    to: '/jadwal-dokter',
    slug: 'jadwal-dokter',
    iconGagal: false,
    label: 'Jadwal Dokter',
    description: 'Praktik Dokter Spesialis & Kuota',
    bgClass: 'bg-gradient-to-br from-cyan-50 to-cyan-100',
    iconClass: 'text-cyan-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(6,182,212,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(6,182,212,0.15)] active:shadow-[0_1px_3px_-1px_rgba(6,182,212,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M3 4h18v18H3z', 'M16 2v4', 'M8 2v4', 'M3 10h18'])
  },
  {
    to: '/info-tempat-tidur',
    slug: 'info-kamar',
    iconGagal: false,
    label: 'Tempat Tidur',
    description: 'Ketersediaan Kamar Inap',
    bgClass: 'bg-gradient-to-br from-amber-50 to-amber-100',
    iconClass: 'text-amber-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(245,158,11,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(245,158,11,0.15)] active:shadow-[0_1px_3px_-1px_rgba(245,158,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M2 4v16', 'M22 4v16', 'M2 8h20', 'M2 16h20'])
  },
  {
    to: '/antrian-farmasi',
    slug: 'farmasi',
    iconGagal: false,
    label: 'Antrian Farmasi',
    description: 'Cek Antrian Obat',
    bgClass: 'bg-gradient-to-br from-teal-50 to-teal-100',
    iconClass: 'text-teal-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(13,148,136,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(13,148,136,0.15)] active:shadow-[0_1px_3px_-1px_rgba(13,148,136,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M19.5 12.572l-7.5 7.428l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572'])
  },
  {
    to: '/edukasi',
    slug: 'edukasi',
    iconGagal: false,
    label: 'Edukasi',
    description: 'Informasi & Tips Kesehatan',
    bgClass: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
    iconClass: 'text-indigo-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(99,102,241,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(99,102,241,0.15)] active:shadow-[0_1px_3px_-1px_rgba(99,102,241,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z', 'M6 6h10', 'M6 10h10'])
  }
]

// All Menus (Shown when logged in)
const allMenus = [
  {
    to: '/daftar-online',
    slug: 'daftar-online',
    iconGagal: false,
    label: 'Daftar Online',
    description: 'Poli Rawat Jalan',
    bgClass: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
    iconClass: 'text-emerald-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(16,185,129,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(16,185,129,0.15)] active:shadow-[0_1px_3px_-1px_rgba(16,185,129,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M12 5v14', 'M5 12h14'])
  },
  {
    to: '/jadwal-dokter',
    slug: 'jadwal-dokter',
    iconGagal: false,
    label: 'Jadwal Dokter',
    description: 'Praktik Dokter',
    bgClass: 'bg-gradient-to-br from-cyan-50 to-cyan-100',
    iconClass: 'text-cyan-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(6,182,212,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(6,182,212,0.15)] active:shadow-[0_1px_3px_-1px_rgba(6,182,212,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M3 4h18v18H3z', 'M16 2v4', 'M8 2v4', 'M3 10h18'])
  },
  {
    to: '/riwayat-reservasi',
    slug: 'reservasi',
    iconGagal: false,
    label: 'Reservasi',
    description: 'Histori & Tiket',
    bgClass: 'bg-gradient-to-br from-teal-50 to-teal-100',
    iconClass: 'text-teal-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(13,148,136,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(13,148,136,0.15)] active:shadow-[0_1px_3px_-1px_rgba(13,148,136,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M12 11h4', 'M12 16h4', 'M8 11h.01', 'M8 16h.01'])
  },
  {
    to: '/antrian-farmasi',
    slug: 'farmasi',
    iconGagal: false,
    label: 'Farmasi',
    description: 'Antrian Obat',
    bgClass: 'bg-gradient-to-br from-blue-50 to-blue-100',
    iconClass: 'text-blue-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(37,99,235,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(37,99,235,0.15)] active:shadow-[0_1px_3px_-1px_rgba(37,99,235,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M19.5 12.572l-7.5 7.428l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572'])
  },
  {
    to: '/hasil-radiologi',
    slug: 'radiologi',
    iconGagal: false,
    label: 'Radiologi',
    description: 'Hasil Rontgen & USG',
    bgClass: 'bg-gradient-to-br from-violet-50 to-violet-100',
    iconClass: 'text-violet-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(124,58,237,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(124,58,237,0.15)] active:shadow-[0_1px_3px_-1px_rgba(124,58,237,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', 'M2 12h3', 'M19 12h3', 'M12 2v3', 'M12 19v3'])
  },
  {
    to: '/hasil-laboratorium',
    slug: 'laboratorium',
    iconGagal: false,
    label: 'Laboratorium',
    description: 'Hasil Tes & Darah',
    bgClass: 'bg-gradient-to-br from-teal-50 to-teal-100',
    iconClass: 'text-teal-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(13,148,136,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(13,148,136,0.15)] active:shadow-[0_1px_3px_-1px_rgba(13,148,136,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M10 2v7.31L4.68 18.2A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.72-2.8L14 9.31V2', 'M8.5 2h7', 'M7 16h10'])
  },
  {
    to: '/resume-medis',
    slug: 'resume-medis',
    iconGagal: false,
    label: 'Resume Medis',
    description: 'Rawat Inap',
    bgClass: 'bg-gradient-to-br from-sky-50 to-sky-100',
    iconClass: 'text-sky-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(2,132,199,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(2,132,199,0.15)] active:shadow-[0_1px_3px_-1px_rgba(2,132,199,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8'])
  },
  {
    to: '/tagihan-umum',
    slug: 'tagihan',
    iconGagal: false,
    label: 'Tagihan',
    description: 'Tagihan Pasien',
    bgClass: 'bg-gradient-to-br from-orange-50 to-orange-100',
    iconClass: 'text-orange-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(234,88,12,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(234,88,12,0.15)] active:shadow-[0_1px_3px_-1px_rgba(234,88,12,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M9 15h6', 'M12 12v6'])
  },
  {
    to: '/info-tempat-tidur',
    slug: 'info-kamar',
    iconGagal: false,
    label: 'Info Kamar',
    description: 'Tempat Tidur',
    bgClass: 'bg-gradient-to-br from-amber-50 to-amber-100',
    iconClass: 'text-amber-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(245,158,11,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(245,158,11,0.15)] active:shadow-[0_1px_3px_-1px_rgba(245,158,11,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M2 4v16', 'M22 4v16', 'M2 8h20', 'M2 16h20'])
  },
  {
    to: '/edukasi',
    slug: 'edukasi',
    iconGagal: false,
    label: 'Edukasi',
    description: 'Info Kesehatan',
    bgClass: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
    iconClass: 'text-indigo-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(99,102,241,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(99,102,241,0.15)] active:shadow-[0_1px_3px_-1px_rgba(99,102,241,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z', 'M6 6h10', 'M6 10h10'])
  },
  {
    to: '/profil',
    slug: 'profil-saya',
    iconGagal: false,
    label: 'Profil Saya',
    description: 'Data Pasien & Akun',
    bgClass: 'bg-gradient-to-br from-rose-50 to-rose-100',
    iconClass: 'text-rose-600 drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]',
    tileClass: 'shadow-[0_4px_10px_-2px_rgba(225,29,72,0.35),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-2px_3px_rgba(225,29,72,0.15)] active:shadow-[0_1px_3px_-1px_rgba(225,29,72,0.3),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:-translate-y-0.5',
    iconComponent: createIcon(['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'])
  }
]

const displayedMenus = computed(() => {
  if (!authStore.isAuthenticated) return publicMenus

  // Jika ada kustomisasi tersimpan yang valid, filter allMenus sesuai id aktif
  // Urutan mengikuti urutan master (allMenus), bukan urutan penyimpanan
  if (menuAktifTersimpan.value && menuAktifTersimpan.value.length > 0) {
    const validIds = allMenus.map(m => m.to)
    const aktifSet = new Set(
      menuAktifTersimpan.value.filter(id => validIds.includes(id))
    )
    if (aktifSet.size > 0) {
      return allMenus.filter(m => aktifSet.has(m.to))
    }
  }

  // Default: tampilkan semua allMenus
  return allMenus
})
</script>
