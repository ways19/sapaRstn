<template>
  <div class="flex flex-col min-h-screen bg-gray-50/60" style="animation: fade-in 0.4s ease-out;">
    <!-- Header -->
    <div class="sticky top-0 z-10 bg-white border-b border-gray-100 shadow-sm">
      <div class="max-w-2xl mx-auto px-4 py-4 flex items-start justify-between gap-3">
        <div>
          <h1 class="text-base sm:text-lg font-extrabold text-gray-800 leading-tight">
            Kustomisasi Menu Beranda
          </h1>
          <p class="text-[11px] sm:text-xs text-gray-400 mt-0.5">
            SAPA RSTN &middot; RSUD R.A.A. Tjokronegoro
          </p>
        </div>
        <button
          @click="resetDefault"
          class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-gray-600 text-xs font-semibold hover:bg-gray-50 hover:border-gray-300 active:scale-95 transition-all duration-150 shadow-sm"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          Reset Default
        </button>
      </div>
    </div>

    <!-- Menu Grid -->
    <div class="flex-1 max-w-2xl mx-auto w-full px-4 py-5">
      <!-- Toast / Alert Batas Menu -->
      <transition name="slide-down">
        <div
          v-if="alertText"
          class="mb-4 flex items-start gap-3 p-3.5 rounded-2xl bg-orange-50 border border-orange-200 text-orange-800 text-xs font-medium shadow-sm"
        >
          <svg class="w-4 h-4 shrink-0 mt-0.5 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span>{{ alertText }}</span>
        </div>
      </transition>

      <div class="grid grid-cols-4 gap-y-5 gap-x-2 sm:gap-4 py-1">
        <button
          v-for="menu in semuaMenu"
          :key="menu.id"
          @click="toggleMenu(menu.id)"
          class="group flex flex-col items-center text-center justify-start gap-2 py-2 px-1 rounded-2xl active:scale-95 transition-all duration-150 hover:bg-gray-100/60 relative focus:outline-none"
          :aria-pressed="isAktif(menu.id)"
        >
          <!-- Wrapper Ikon + Badge -->
          <div class="relative">
            <!-- Badge Status -->
            <div
              class="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center shadow-md border-2 border-white z-10 transition-all duration-200"
              :class="isAktif(menu.id)
                ? 'bg-emerald-500 scale-100'
                : 'bg-gray-300 scale-95'"
            >
              <!-- Centang hijau jika aktif -->
              <svg v-if="isAktif(menu.id)" class="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <!-- Plus abu-abu jika tidak aktif -->
              <svg v-else class="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </div>

            <!-- Icon Tile: 3D PNG sama seperti Dashboard -->
            <div
              class="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center transition-all duration-200"
              :class="[
                getMenuIconSrc(menu.slug) && !menu.iconGagal
                  ? ''
                  : [menu.bgClass, 'rounded-2xl border border-black/5'],
                isAktif(menu.id)
                  ? 'opacity-100'
                  : 'opacity-40 grayscale'
              ]"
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
          </div>

          <!-- Label -->
          <span
            class="text-[11px] sm:text-xs font-semibold leading-tight text-center max-w-[80px] transition-colors duration-150"
            :class="isAktif(menu.id) ? 'text-gray-800' : 'text-gray-400'"
          >
            {{ menu.label }}
          </span>
        </button>
      </div>

      <!-- Teks Bantuan -->
      <p class="text-center text-[11px] sm:text-xs text-gray-400 mt-6 leading-relaxed px-2">
        Tekan ikon untuk menambah atau menghapus menu dari Beranda utama SAPA RSTN.
      </p>
    </div>

    <!-- Bottom Bar Sticky -->
    <div class="sticky bottom-0 bg-white border-t border-gray-100 shadow-[0_-4px_16px_0_rgba(0,0,0,0.06)]">
      <div class="max-w-2xl mx-auto px-4 py-3 flex gap-3">
        <button
          @click="batal"
          class="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-gray-700 font-bold text-sm hover:bg-gray-50 active:scale-95 transition-all duration-150"
        >
          Batal
        </button>
        <button
          @click="simpanSusunan"
          class="flex-[2] py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm shadow-emerald-200 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
            <polyline points="17 21 17 13 7 13 7 21"/>
            <polyline points="7 3 7 8 15 8"/>
          </svg>
          Simpan Susunan ({{ menuAktifDraft.length }}/{{ MAX_MENU_AKTIF }})
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, h, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const MAX_MENU_AKTIF = 11

// ─── Import ikon final 3D via glob (aman: hanya file yang ada yang di-import) ──
const menuIcons = import.meta.glob('../assets/menu-icons/*.png', { eager: true })

function getMenuIconSrc(slug) {
  if (!slug) return null
  const match = Object.entries(menuIcons).find(([path]) => path.endsWith(`/${slug}.png`))
  return match ? match[1].default : null
}

// ─── Helper: buat ikon SVG inline (sama persis dengan DashboardView) ─────────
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

// ─── Daftar semua menu (sumber kebenaran: identik dengan allMenus di DashboardView)
// Tambahkan field `id` berdasarkan `to` (route path) sebagai key unik
const semuaMenu = ref([
  {
    id: '/daftar-online',
    to: '/daftar-online',
    slug: 'daftar-online',
    iconGagal: false,
    label: 'Daftar Online',
    description: 'Poli Rawat Jalan',
    bgClass: 'bg-emerald-50 text-emerald-600',
    iconClass: 'text-emerald-600',
    iconComponent: createIcon(['M12 5v14', 'M5 12h14'])
  },
  {
    id: '/jadwal-dokter',
    to: '/jadwal-dokter',
    slug: 'jadwal-dokter',
    iconGagal: false,
    label: 'Jadwal Dokter',
    description: 'Praktik Dokter',
    bgClass: 'bg-cyan-50 text-cyan-600',
    iconClass: 'text-cyan-600',
    iconComponent: createIcon(['M3 4h18v18H3z', 'M16 2v4', 'M8 2v4', 'M3 10h18'])
  },
  {
    id: '/riwayat-reservasi',
    to: '/riwayat-reservasi',
    slug: 'reservasi',
    iconGagal: false,
    label: 'Reservasi',
    description: 'Histori & Tiket',
    bgClass: 'bg-teal-50 text-teal-600',
    iconClass: 'text-teal-600',
    iconComponent: createIcon(['M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2', 'M12 11h4', 'M12 16h4', 'M8 11h.01', 'M8 16h.01'])
  },
  {
    id: '/e-consent',
    to: '/e-consent',
    slug: 'e-consent',
    iconGagal: false,
    label: 'e-Consent',
    description: 'Persetujuan Medis',
    bgClass: 'bg-emerald-50 text-emerald-600',
    iconClass: 'text-emerald-600',
    iconComponent: createIcon(['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'])
  },
  {
    id: '/antrian-farmasi',
    to: '/antrian-farmasi',
    slug: 'farmasi',
    iconGagal: false,
    label: 'Antrean Apotek',
    description: 'Antrean Apotek & Resep',
    bgClass: 'bg-blue-50 text-blue-600',
    iconClass: 'text-blue-600',
    iconComponent: createIcon(['M19.5 12.572l-7.5 7.428l-7.5-7.428A5 5 0 1 1 12 6.006a5 5 0 1 1 7.5 6.572'])
  },
  {
    id: '/hasil-radiologi',
    to: '/hasil-radiologi',
    slug: 'radiologi',
    iconGagal: false,
    label: 'Radiologi',
    description: 'Hasil Rontgen & USG',
    bgClass: 'bg-violet-50 text-violet-600',
    iconClass: 'text-violet-600',
    iconComponent: createIcon(['M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', 'M2 12h3', 'M19 12h3', 'M12 2v3', 'M12 19v3'])
  },
  {
    id: '/hasil-laboratorium',
    to: '/hasil-laboratorium',
    slug: 'laboratorium',
    iconGagal: false,
    label: 'Laboratorium',
    description: 'Hasil Tes & Darah',
    bgClass: 'bg-teal-50 text-teal-600',
    iconClass: 'text-teal-600',
    iconComponent: createIcon(['M10 2v7.31L4.68 18.2A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.72-2.8L14 9.31V2', 'M8.5 2h7', 'M7 16h10'])
  },
  {
    id: '/resume-medis',
    to: '/resume-medis',
    slug: 'resume-medis',
    iconGagal: false,
    label: 'Resume Medis',
    description: 'Rawat Inap',
    bgClass: 'bg-sky-50 text-sky-600',
    iconClass: 'text-sky-600',
    iconComponent: createIcon(['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8'])
  },
  {
    id: '/tagihan-umum',
    to: '/tagihan-umum',
    slug: 'tagihan',
    iconGagal: false,
    label: 'Tagihan',
    description: 'Tagihan Pasien',
    bgClass: 'bg-orange-50 text-orange-600',
    iconClass: 'text-orange-600',
    iconComponent: createIcon(['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M9 15h6', 'M12 12v6'])
  },
  {
    id: '/info-tempat-tidur',
    to: '/info-tempat-tidur',
    slug: 'info-kamar',
    iconGagal: false,
    label: 'Info Kamar',
    description: 'Tempat Tidur',
    bgClass: 'bg-amber-50 text-amber-600',
    iconClass: 'text-amber-600',
    iconComponent: createIcon(['M2 4v16', 'M22 4v16', 'M2 8h20', 'M2 16h20'])
  },
  {
    id: '/edukasi',
    to: '/edukasi',
    slug: 'edukasi',
    iconGagal: false,
    label: 'Edukasi',
    description: 'Info Kesehatan',
    bgClass: 'bg-indigo-50 text-indigo-600',
    iconClass: 'text-indigo-600',
    iconComponent: createIcon(['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z', 'M6 6h10', 'M6 10h10'])
  },
  {
    id: '/profil',
    to: '/profil',
    slug: 'profil-saya',
    iconGagal: false,
    label: 'Profil Saya',
    description: 'Data Pasien & Akun',
    bgClass: 'bg-rose-50 text-rose-600',
    iconClass: 'text-rose-600',
    iconComponent: createIcon(['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'])
  }
])

// Default: 11 menu aktif (maksimal 11 menu)
const DEFAULT_MENU_AKTIF = semuaMenu.value.slice(0, MAX_MENU_AKTIF).map(m => m.id)

// State draf menu aktif
const menuAktifDraft = ref([...DEFAULT_MENU_AKTIF])

// Alert batas minimum/maksimum
const alertText = ref('')
let alertTimer = null

function tampilkanAlert(pesan) {
  alertText.value = pesan
  if (alertTimer) clearTimeout(alertTimer)
  alertTimer = setTimeout(() => {
    alertText.value = ''
  }, 3000)
}

onUnmounted(() => {
  if (alertTimer) {
    clearTimeout(alertTimer)
    alertTimer = null
  }
})

// Load dari localStorage saat mount
onMounted(() => {
  try {
    const saved = localStorage.getItem('sapa_menu_beranda')
    if (saved) {
      const parsed = JSON.parse(saved)
      const validIds = semuaMenu.value.map(m => m.id)
      // Filter: hanya simpan id yang masih ada di daftar master, maksimal MAX_MENU_AKTIF
      const valid = Array.isArray(parsed)
        ? parsed.filter(id => validIds.includes(id))
        : []
      if (valid.length > 0) {
        menuAktifDraft.value = valid.slice(0, MAX_MENU_AKTIF)
      } else {
        menuAktifDraft.value = [...DEFAULT_MENU_AKTIF]
      }
    } else {
      menuAktifDraft.value = [...DEFAULT_MENU_AKTIF]
    }
  } catch {
    menuAktifDraft.value = [...DEFAULT_MENU_AKTIF]
  }
})

function isAktif(menuId) {
  return menuAktifDraft.value.includes(menuId)
}

function toggleMenu(menuId) {
  if (isAktif(menuId)) {
    menuAktifDraft.value = menuAktifDraft.value.filter(id => id !== menuId)
  } else {
    if (menuAktifDraft.value.length >= MAX_MENU_AKTIF) {
      tampilkanAlert(`Maksimal ${MAX_MENU_AKTIF} menu dapat ditampilkan di Beranda. Nonaktifkan menu lain terlebih dahulu.`)
      return
    }
    menuAktifDraft.value = [...menuAktifDraft.value, menuId]
  }
}

function resetDefault() {
  alertText.value = ''
  menuAktifDraft.value = [...DEFAULT_MENU_AKTIF]
}

function simpanSusunan() {
  if (menuAktifDraft.value.length === 0) {
    tampilkanAlert('Pilih minimal 1 menu untuk ditampilkan di Beranda.')
    return
  }
  localStorage.setItem('sapa_menu_beranda', JSON.stringify(menuAktifDraft.value))
  router.push('/')
}

function batal() {
  router.back()
}
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.25s ease;
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
