import { ref, onMounted, onUnmounted } from 'vue'

/** Pemetaan periode ke label sapaan */
const PERIOD_LABEL = { pagi: 'Pagi', siang: 'Siang', sore: 'Sore', malam: 'Malam' }

/** Jam contoh untuk mode pratinjau (?waktu=…) */
const SAMPLE_TIMES = { pagi: '07.30', siang: '12.30', sore: '16.45', malam: '20.15' }

/**
 * Hitung periode berdasarkan jam (0–23).
 * - pagi  : 04.00 – 11.59
 * - siang : 12.00 – 14.59
 * - sore  : 15.00 – 17.59
 * - malam : 18.00 – 03.59
 */
export function computePeriod(h) {
  if (h >= 4 && h < 12) return 'pagi'
  if (h >= 12 && h < 15) return 'siang'
  if (h >= 15 && h < 18) return 'sore'
  return 'malam'
}

/**
 * Kembalikan label zona waktu dari offset menit perangkat.
 * -new Date().getTimezoneOffset() → 420 = WIB, 480 = WITA, 540 = WIT
 */
export function getZoneLabel(offsetMinutes) {
  if (offsetMinutes === 420) return ' WIB'
  if (offsetMinutes === 480) return ' WITA'
  if (offsetMinutes === 540) return ' WIT'
  return ''
}

function pad(n) {
  return String(n).padStart(2, '0')
}

/**
 * Composable useTimeOfDay
 *
 * Mengembalikan:
 *   period   – 'pagi' | 'siang' | 'sore' | 'malam'
 *   greeting – 'Selamat Pagi' | … dst.
 *   timeText – 'HH.MM WIB' | 'HH.MM WITA' | 'HH.MM WIT' | 'HH.MM'
 *
 * Mode DEV: parameter URL ?waktu=pagi|siang|sore|malam memaksa suasana
 * dan menampilkan jam contoh. Hanya aktif di import.meta.env.DEV.
 */
export function useTimeOfDay() {
  // Baca forced period dari URL hanya di mode development
  let forcedPeriod = null
  if (import.meta.env.DEV) {
    const p = new URLSearchParams(window.location.search).get('waktu')
    if (Object.keys(PERIOD_LABEL).includes(p)) {
      forcedPeriod = p
    }
  }

  const period = ref('pagi')
  const greeting = ref('Selamat Pagi')
  const timeText = ref('')

  function update() {
    const now = new Date()
    const h = now.getHours()
    const p = forcedPeriod ?? computePeriod(h)

    period.value = p
    greeting.value = 'Selamat ' + PERIOD_LABEL[p]

    if (forcedPeriod) {
      // Mode pratinjau: tampilkan jam contoh selalu WIB
      timeText.value = SAMPLE_TIMES[p] + ' WIB'
    } else {
      const offset = -now.getTimezoneOffset()
      timeText.value = pad(h) + '.' + pad(now.getMinutes()) + getZoneLabel(offset)
    }
  }

  let timer = null

  function onVisibilityChange() {
    if (document.visibilityState === 'visible') {
      update()
    }
  }

  onMounted(() => {
    update()
    timer = setInterval(update, 30000)
    document.addEventListener('visibilitychange', onVisibilityChange)
  })

  onUnmounted(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', onVisibilityChange)
  })

  return { period, greeting, timeText }
}
