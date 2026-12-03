<template>
  <div class="max-w-md sm:max-w-2xl mx-auto space-y-4 pb-12" style="animation: fade-in 0.25s ease-out;">
    <!-- ========================================== -->
    <!-- 1. BANNER HEADER UTAMA (e-Consent)         -->
    <!-- ========================================== -->
    <div class="bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 rounded-3xl p-4 sm:p-5 text-white shadow-md shadow-emerald-950/15 relative overflow-hidden flex items-center justify-between gap-3">
      <!-- Icon Dokumen & Judul Header -->
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 shadow-inner">
          <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <line x1="10" y1="9" x2="8" y2="9" />
          </svg>
        </div>
        <div class="min-w-0">
          <h1 class="text-base sm:text-lg font-black text-white tracking-tight leading-tight">
            e-Consent
          </h1>
          <p class="text-xs text-white/85 font-medium truncate">
            (Persetujuan Medis Elektronik)
          </p>
        </div>
      </div>

      <!-- Tombol Refresh / Back -->
      <div class="flex items-center gap-2 shrink-0">
        <button
          v-if="viewMode === 'form'"
          type="button"
          @click="backToList"
          class="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 active:scale-95 text-white font-bold text-xs backdrop-blur-md border border-white/25 transition-all flex items-center gap-1 cursor-pointer"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Kembali</span>
        </button>

        <button
          type="button"
          @click="refreshCurrentView"
          :disabled="loadingList || loadingDetail"
          class="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
          title="Muat ulang data"
        >
          <svg class="w-4 h-4" :class="(loadingList || loadingDetail) ? 'animate-spin' : ''" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M1 4v6h6" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Alert Notifikasi Global -->
    <div
      v-if="alertMessage"
      :class="[
        'rounded-2xl p-3.5 flex items-start gap-2.5 shadow-sm text-xs font-semibold animate-fade-in',
        alertType === 'success'
          ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
          : 'bg-rose-50 border border-rose-200 text-rose-800'
      ]"
    >
      <svg v-if="alertType === 'success'" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <svg v-else class="w-4 h-4 text-rose-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <div class="flex-1 leading-relaxed text-xs">
        {{ alertMessage }}
      </div>
      <button type="button" @click="alertMessage = ''" class="text-gray-400 hover:text-gray-600 text-sm leading-none px-1">
        &times;
      </button>
    </div>

    <!-- ======================================================== -->
    <!-- 2. MODE LIST: TAMPILAN SESUAI DESAIN MOBILE USER        -->
    <!-- ======================================================== -->
    <div v-if="viewMode === 'list'" class="space-y-3.5">
      <!-- 2.1 Tiga Kotak Status: DRAFT, ANTRI, VALID -->
      <div class="grid grid-cols-3 gap-2 sm:gap-3">
        <!-- DRAFT -->
        <button
          type="button"
          @click="toggleStatusFilter('draft')"
          class="p-3 rounded-2xl bg-white border text-center shadow-xs transition-all cursor-pointer active:scale-95"
          :class="selectedStatusFilter === 'draft' ? 'border-amber-400 ring-2 ring-amber-100 bg-amber-50/20' : 'border-gray-100 hover:border-gray-200'"
        >
          <p class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">DRAFT</p>
          <p class="text-2xl font-black text-gray-800 mt-0.5">{{ countPerluTtd }}</p>
        </button>

        <!-- ANTRI -->
        <button
          type="button"
          @click="toggleStatusFilter('antri')"
          class="p-3 rounded-2xl bg-white border text-center shadow-xs transition-all cursor-pointer active:scale-95"
          :class="selectedStatusFilter === 'antri' ? 'border-blue-400 ring-2 ring-blue-100 bg-blue-50/20' : 'border-gray-100 hover:border-gray-200'"
        >
          <p class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">ANTRI</p>
          <p class="text-2xl font-black text-gray-800 mt-0.5">{{ countMenungguVerifikasi }}</p>
        </button>

        <!-- VALID -->
        <button
          type="button"
          @click="toggleStatusFilter('valid')"
          class="p-3 rounded-2xl bg-white border text-center shadow-xs transition-all cursor-pointer active:scale-95"
          :class="selectedStatusFilter === 'valid' ? 'border-emerald-400 ring-2 ring-emerald-100 bg-emerald-50/20' : 'border-gray-100 hover:border-gray-200'"
        >
          <p class="text-[11px] font-bold text-emerald-600 uppercase tracking-wider flex items-center justify-center gap-1.5">
            <span>VALID</span>
            <span class="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
          </p>
          <p class="text-2xl font-black text-emerald-600 mt-0.5">{{ countSelesai }}</p>
        </button>
      </div>

      <!-- 2.2 Search Bar dengan Icon Pencarian & Filter -->
      <div class="rounded-2xl border border-gray-200/90 bg-white px-3.5 py-2.5 flex items-center gap-2.5 shadow-2xs">
        <svg class="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" stroke-width="2"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke-width="2"/>
        </svg>
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Cari no. registrasi atau dokumen..."
          class="flex-1 text-xs text-gray-700 placeholder-gray-400 bg-transparent focus:outline-none"
        />
        <button
          v-if="searchQuery"
          type="button"
          @click="searchQuery = ''"
          class="text-gray-400 hover:text-gray-600 text-xs px-1"
        >
          &times;
        </button>
        <button
          type="button"
          @click="showFilterDropdown = !showFilterDropdown"
          class="text-gray-400 hover:text-emerald-600 transition-colors shrink-0"
          :class="selectedStatusFilter !== 'all' ? 'text-emerald-600' : ''"
          title="Filter jenis dokumen"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
        </button>
      </div>

      <!-- 2.3 Loading State List Awal -->
      <div v-if="loadingList" class="py-14 text-center flex flex-col items-center justify-center gap-3 text-gray-400 bg-white rounded-3xl border border-gray-100">
        <svg class="w-8 h-8 animate-spin text-emerald-600" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
          <path d="M4 12a8 8 0 018-8" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="opacity-75" />
        </svg>
        <span class="text-xs font-semibold">Memuat berkas e-Consent...</span>
      </div>

      <!-- 2.4 State Kosong: Belum ada Dokumen -->
      <div
        v-else-if="filteredConsentList.length === 0"
        class="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm text-center max-w-sm mx-auto space-y-3"
      >
        <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
          <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <div class="space-y-1">
          <h3 class="text-sm font-bold text-gray-800">Tidak Ada Dokumen</h3>
          <p class="text-xs text-gray-400 leading-relaxed">
            {{ searchQuery ? 'Tidak ada dokumen yang cocok dengan kata kunci.' : 'Belum ada formulir e-Consent yang memerlukan tindakan Anda.' }}
          </p>
        </div>
        <div v-if="searchQuery || selectedStatusFilter !== 'all'" class="pt-1">
          <button
            type="button"
            @click="resetFilters"
            class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition active:scale-95 cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      </div>

      <!-- 2.5 Daftar Dokumen Consent (Kartu Sesuai Mockup) -->
      <div v-else class="space-y-3.5">
        <div
          v-for="item in filteredConsentList"
          :key="(item.KODE_FORM || 'GC') + '_' + (item.DOC_UUID || item.ID || item.NOPEN)"
          class="bg-white rounded-3xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5 hover:shadow-md transition-shadow"
        >
          <!-- Baris 1: Status Badge & Jenis Layanan -->
          <div class="flex items-center gap-2 flex-wrap">
            <!-- Status Badge -->
            <span
              v-if="item.STATUS === 1"
              class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"
            >
              <svg class="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              <span>Dokumen Sah &amp; Final</span>
            </span>
            <span
              v-else-if="item.STATUS === 2 && (item.HAS_PATIENT_SIGNATURE || item.HAS_PATIENT_SIG || item.TTD_PASIEN_BASE64)"
              class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200"
            >
              <svg class="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"/><polyline points="12 6 12 12 14 14" stroke-width="2"/></svg>
              <span>Menunggu Verifikasi Petugas</span>
            </span>
            <span
              v-else
              class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 animate-pulse"
            >
              <svg class="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
              <span>Perlu Tanda Tangan Pasien / Wali</span>
            </span>

            <!-- Format Layanan Badge -->
            <span
              v-if="item.KODE_FORM === 'S04.1'"
              class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-amber-100 text-amber-900 border border-amber-300"
            >
              FORM S04.1 • SELISIH BIAYA
            </span>
            <span
              v-else
              class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide"
              :class="item.JENIS_PELAYANAN === 2 ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-cyan-50 text-cyan-700 border border-cyan-200'"
            >
              {{ item.JENIS_PELAYANAN === 2 ? 'RAWAT INAP' : 'RAWAT JALAN / IGD' }}
            </span>
          </div>

          <!-- Baris 2: Icon Kotak & Nama Dokumen yang di TTD -->
          <div class="flex items-start gap-3">
            <div
              class="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 border"
              :class="item.KODE_FORM === 'S04.1' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-100'"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <line x1="10" y1="9" x2="8" y2="9" />
              </svg>
            </div>
            <div class="min-w-0">
              <h3 class="text-sm sm:text-base font-bold text-gray-900 leading-snug">
                {{ getDocumentName(item) }}
              </h3>
              <p class="text-[11px] text-gray-400 font-medium mt-0.5">
                {{ getDocumentSubtitle(item) }}
              </p>
            </div>
          </div>

          <!-- Baris 3: Kotak Rincian (Abu-abu / Slate Modern) -->
          <div class="rounded-2xl bg-slate-50/80 border border-slate-100 p-3.5 sm:p-4 space-y-2.5 text-xs">
            <!-- Row 1: UNIT / RUANGAN & PENJAMIN -->
            <div class="grid grid-cols-2 gap-3 pb-2.5 border-b border-slate-200/70">
              <div>
                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">UNIT / RUANGAN</p>
                <p class="font-bold text-gray-800 flex items-center gap-1.5 truncate">
                  <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 21h18"/>
                    <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/>
                    <path d="M9 7h1"/>
                    <path d="M14 7h1"/>
                    <path d="M9 11h1"/>
                    <path d="M14 11h1"/>
                    <path d="M9 15h1"/>
                    <path d="M14 15h1"/>
                  </svg>
                  <span class="truncate">{{ item.RUANGAN_NAMA || 'Rawat Inap' }}</span>
                </p>
              </div>

              <div>
                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">PENJAMIN</p>
                <p class="font-bold text-gray-800 flex items-center gap-1.5 truncate">
                  <span class="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                  <span class="truncate">{{ formatPenjamin(item.CARA_PEMBIAYAAN) }}</span>
                </p>
              </div>
            </div>

            <!-- Row 2: NO. REGISTRASI -->
            <div>
              <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">NO. REGISTRASI</p>
              <p class="font-mono font-bold text-gray-800 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
                <span>#{{ item.NOPEN }}</span>
              </p>
            </div>

            <!-- Row 3: TANGGAL & WAKTU -->
            <div>
              <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">TANGGAL &amp; WAKTU</p>
              <p class="font-medium text-gray-700 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <span>{{ formatTanggalWaktu(item.TANGGAL || item.TANGGAL_PELAYANAN) }}</span>
              </p>
            </div>

            <!-- Row 4: PETUGAS VERIFIKATOR -->
            <div>
              <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">PETUGAS VERIFIKATOR</p>
              <p class="font-medium text-gray-700 flex items-center gap-1.5 truncate">
                <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <span class="truncate">{{ item.PETUGAS_NAMA || 'Petugas Loket / TPPRI' }}</span>
              </p>
            </div>
          </div>

          <!-- Baris 4: Tombol Aksi Bawah (Lihat PDF + 2 Tombol Kotak) -->
          <div class="flex items-center gap-2 pt-0.5">
            <!-- Tombol Utama: Lihat PDF Menggunakan Penampil PDF Internal -->
            <button
              v-if="item.STATUS === 1 && item.DOC_UUID"
              type="button"
              @click="openPdfViewer(item)"
              class="flex-1 py-3 px-4 rounded-2xl text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
              :class="item.KODE_FORM === 'S04.1' ? 'bg-amber-700 hover:bg-amber-800 shadow-amber-800/20' : 'bg-emerald-700 hover:bg-emerald-800 shadow-emerald-800/20'"
            >
              <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="12" y2="18" />
                <line x1="15" y1="15" x2="12" y2="18" />
              </svg>
              <span>Lihat PDF</span>
            </button>

            <!-- Tombol Utama: Formulir (Bila Masih Draft / Perlu TTD) -->
            <button
              v-else
              type="button"
              @click="openConsentForm(item)"
              class="flex-1 py-3 px-4 rounded-2xl text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
              :class="item.KODE_FORM === 'S04.1'
                ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/20'
                : (item.STATUS === 2 && !item.HAS_PATIENT_SIGNATURE && !item.HAS_PATIENT_SIG ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20' : 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/20')"
            >
              <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
              <span>{{ (item.STATUS === 2 && !item.HAS_PATIENT_SIGNATURE && !item.HAS_PATIENT_SIG && !item.TTD_PASIEN_BASE64) ? 'Buka & Tanda Tangani' : 'Lihat Formulir' }}</span>
            </button>

            <!-- Tombol Verifikasi Dokumen Resmi (Langsung Membuka Halaman Verifikasi Barcode TTE) -->
            <button
              v-if="item.DOC_UUID"
              type="button"
              @click="openVerifyPage(item)"
              class="w-11 h-11 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 text-gray-600 flex items-center justify-center shrink-0 shadow-2xs transition cursor-pointer"
              title="Verifikasi Keabsahan Dokumen (Barcode TTE)"
            >
              <svg class="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 2.6 Infinite Scroll Trigger Element & Footer Hitungan -->
        <div ref="loadMoreTrigger" class="py-3 flex flex-col items-center justify-center text-center">
          <div v-if="loadingMore" class="flex items-center gap-2 py-2 text-xs font-semibold text-emerald-600">
            <svg class="w-4 h-4 animate-spin text-emerald-600" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="opacity-75" />
            </svg>
            <span>Memuat berkas e-Consent selanjutnya...</span>
          </div>

          <!-- Teks Footer Sesuai Mockup -->
          <p v-else-if="!hasMore && filteredConsentList.length > 0" class="text-xs text-gray-400 flex items-center justify-center gap-1.5 py-1">
            <svg class="w-3.5 h-3.5 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>Menampilkan seluruh {{ filteredConsentList.length }} berkas e-Consent</span>
          </p>
        </div>
      </div>
    </div>

    <!-- ======================================================== -->
    <!-- 3. MODE FORM: KLAUSUL LENGKAP & SIMPAN CONSENT           -->
    <!-- ======================================================== -->
    <div v-else-if="viewMode === 'form'" class="space-y-4">
      <!-- Navigasi Back & Judul Sub -->
      <div class="flex items-center justify-between gap-3">
        <button
          type="button"
          @click="backToList"
          class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition cursor-pointer"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          <span>Kembali ke Daftar e-Consent</span>
        </button>

        <span
          class="px-2.5 py-1 rounded-lg text-xs font-bold"
          :class="[
            currentStatusNumber === 1
              ? 'bg-emerald-100 text-emerald-800'
              : currentStatusNumber === 2 && currentHasPatientSig
                ? 'bg-blue-100 text-blue-800'
                : 'bg-amber-100 text-amber-900'
          ]"
        >
          {{ currentStatusText }}
        </span>
      </div>

      <!-- Loading State Detail Form -->
      <div v-if="loadingDetail" class="py-16 text-center flex flex-col items-center justify-center gap-3 text-gray-400 bg-white rounded-3xl border border-gray-100">
        <svg class="w-9 h-9 animate-spin text-emerald-600" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
          <path d="M4 12a8 8 0 018-8" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="opacity-75" />
        </svg>
        <span class="text-xs font-semibold">Memuat formulir dan klausul...</span>
      </div>

      <!-- ======================================================== -->
      <!-- 3.A FORM GENERAL CONSENT BIASA (S02)                     -->
      <!-- ======================================================== -->
      <div v-else-if="!isS041Form && patientData" class="space-y-4">
        <!-- 1. Ringkasan Identitas Pasien & Berkas Kunjungan -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5">
          <div class="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 flex-wrap">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <h2 class="text-sm font-bold text-gray-800">Identitas Pasien &amp; Kunjungan</h2>
            </div>
            <div class="text-xs text-gray-500">
              Format: <span class="font-bold text-teal-800">{{ currentTemplateTitle }} ({{ form.TEMPLATE_KODE }})</span>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Nama Lengkap</p>
              <p class="font-bold text-gray-800 truncate mt-0.5">{{ patientData.NAMA || '-' }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Nomor Rekam Medis</p>
              <p class="font-mono font-bold text-emerald-700 mt-0.5">{{ patientData.NORM || '-' }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Nomor Pendaftaran</p>
              <p class="font-mono font-bold text-gray-700 mt-0.5">{{ form.NOPEN || '-' }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Poli / Ruangan</p>
              <p class="font-semibold text-gray-700 truncate mt-0.5">{{ patientData.RUANGAN_NAMA || '-' }}</p>
            </div>
          </div>
        </div>

        <!-- 2. Identitas Yang Menyatakan Persetujuan (Pasien Sendiri / Wali) -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5">
          <div class="border-b border-gray-100 pb-3 flex items-center justify-between">
            <h2 class="text-sm font-bold text-gray-800">Identitas Yang Menyatakan Persetujuan</h2>
            <span class="text-xs text-gray-400">Pemberi Persetujuan</span>
          </div>

          <div class="space-y-3">
            <div class="flex items-center gap-5 text-xs">
              <label class="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="radio"
                  :value="0"
                  v-model="form.IS_WALI"
                  :disabled="isReadOnly"
                  class="text-emerald-600 focus:ring-emerald-500"
                />
                <span class="font-bold">Pasien Sendiri</span>
              </label>

              <label class="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="radio"
                  :value="1"
                  v-model="form.IS_WALI"
                  :disabled="isReadOnly"
                  class="text-emerald-600 focus:ring-emerald-500"
                />
                <span class="font-bold">Keluarga / Wali Penanggung Jawab</span>
              </label>
            </div>

            <div v-if="form.IS_WALI === 1" class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs">
              <div>
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">Nama Lengkap Penanggung Jawab <span class="text-rose-500">*</span></label>
                <input
                  type="text"
                  v-model="form.NAMA_PENANGGUNG_JAWAB"
                  :disabled="isReadOnly"
                  placeholder="Nama sesuai KTP"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-100"
                />
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">Hubungan dengan Pasien <span class="text-rose-500">*</span></label>
                <input
                  type="text"
                  v-model="form.HUBUNGAN"
                  :disabled="isReadOnly"
                  placeholder="Contoh: Suami / Istri / Anak / Orang Tua"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-100"
                />
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">Nomor Telepon / HP</label>
                <input
                  type="text"
                  v-model="form.NO_HP_PENANGGUNG_JAWAB"
                  :disabled="isReadOnly"
                  placeholder="08xxxxxxxxxx"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-100"
                />
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">Alamat Penanggung Jawab</label>
                <input
                  type="text"
                  v-model="form.ALAMAT_PENANGGUNG_JAWAB"
                  :disabled="isReadOnly"
                  placeholder="Alamat domisili"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-100"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Point-Point Klausul Persetujuan Umum -->
        <div class="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-5 space-y-3.5">
          <div class="border-b border-gray-100 pb-3 flex items-center justify-between">
            <div>
              <h2 class="text-sm font-bold text-gray-800">Klausul Persetujuan Umum (General Consent)</h2>
              <p class="text-[11px] text-gray-400 mt-0.5">Sesuai Permenkes No. 24 Tahun 2022 dan Standar RSUD R.A.A. Tjokronegoro</p>
            </div>
            <span class="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200">
              {{ activeClauses.length }} Klausul
            </span>
          </div>

          <!-- Daftar Poin Klausul -->
          <div class="space-y-3">
            <div
              v-for="kl in activeClauses"
              :key="kl.nomor"
              class="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 transition hover:border-gray-300"
            >
              <div class="flex items-start gap-2.5 mb-1.5">
                <span class="px-2 py-0.5 rounded-md bg-teal-600 text-white text-xs font-bold shrink-0 mt-0.5">
                  {{ kl.nomor }}
                </span>
                <span class="font-bold text-xs sm:text-sm text-gray-800 tracking-wide uppercase">
                  {{ kl.judul }}
                </span>
              </div>

              <p
                v-if="kl.isi"
                class="text-xs text-gray-700 leading-relaxed whitespace-pre-line pl-6"
              >
                {{ kl.isi }}
              </p>

              <ol
                v-if="kl.butir && kl.butir.length"
                class="list-decimal pl-10 text-xs text-gray-700 space-y-1.5 mt-1.5 leading-relaxed"
              >
                <li
                  v-for="(b, bIdx) in kl.butir"
                  :key="bIdx"
                  class="whitespace-pre-line"
                >
                  {{ b }}
                </li>
              </ol>

              <!-- Input Pelepasan Informasi -->
              <div
                v-if="isPelepasanInfoClause(kl)"
                class="mt-2.5 ml-6 pt-2.5 border-t border-gray-200 space-y-1.5"
              >
                <label class="block text-[11px] font-bold text-teal-900">
                  Nama Anggota Keluarga yang Diberikan Kuasa Menerima Informasi Medis:
                </label>
                <input
                  type="text"
                  v-model="form.KELUARGA_DIBERI_INFORMASI"
                  :disabled="isReadOnly"
                  placeholder="Contoh: 1. Siti Aminah (Istri), 2. Budi Santoso (Anak Kandung)"
                  class="w-full px-3 py-2 text-xs rounded-xl border border-teal-200 bg-white focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:bg-gray-100 font-medium"
                />
              </div>

              <!-- Input Privasi Khusus -->
              <div
                v-if="isPrivasiClause(kl)"
                class="mt-2.5 ml-6 pt-2.5 border-t border-gray-200 space-y-1.5"
              >
                <label class="block text-[11px] font-bold text-teal-900">
                  Permintaan Privasi Khusus Selama Perawatan (Opsional):
                </label>
                <input
                  type="text"
                  v-model="form.PRIVASI_KHUSUS"
                  :disabled="isReadOnly"
                  placeholder="Misal: Pasien tidak ingin dikunjungi selain keluarga inti"
                  class="w-full px-3 py-2 text-xs rounded-xl border border-teal-200 bg-white focus:outline-none focus:ring-1 focus:ring-teal-500 disabled:bg-gray-100"
                />
              </div>

              <!-- Keterangan Pembiayaan -->
              <div
                v-if="isPembiayaanClause(kl)"
                class="mt-2.5 ml-6 pt-2.5 border-t border-gray-200 space-y-1"
              >
                <label class="block text-[11px] font-bold text-amber-900">
                  Penjamin / Cara Pembiayaan:
                </label>
                <div class="p-2 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
                  <span class="font-bold text-amber-900">
                    {{ patientData?.PENJAMIN?.JENIS || patientData?.CARA_PEMBIAYAAN_DEFAULT || 'Umum' }}
                  </span>
                  <span class="text-amber-800 ml-1">
                    (Nomor pendaftaran #{{ form.NOPEN }})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 3.5 Pernyataan Persetujuan Resmi dengan Checkbox Interaktif -->
        <label
          id="pernyataan-setuju-box"
          class="flex items-start gap-3.5 cursor-pointer rounded-2xl p-4 sm:p-5 bg-emerald-500/10 border-2 border-emerald-500/30 hover:border-emerald-500 text-emerald-950 transition select-none shadow-sm"
        >
          <input
            type="checkbox"
            v-model="form.SETUJU_PERNYATAAN"
            :true-value="1"
            :false-value="0"
            :disabled="isReadOnly"
            class="mt-1 w-5 h-5 text-emerald-600 rounded-md border-emerald-400 focus:ring-emerald-500 shrink-0 cursor-pointer accent-emerald-600 disabled:opacity-60"
          />
          <div class="text-xs sm:text-sm leading-relaxed font-semibold text-emerald-950">
            SAYA TELAH MEMBACA DAN MEMAHAMI SERTA SEPENUHNYA SETUJU dengan
            setiap pernyataan yang terdapat pada seluruh isi Persetujuan Umum
            (General Consent) di atas tanpa paksaan dan dengan kesadaran penuh.
          </div>
        </label>

        <!-- 4. Signature Pad (Tanda Tangan Digital) -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <label class="text-xs font-bold text-gray-800 block">
                Tanda Tangan Elektronik {{ form.IS_WALI === 1 ? 'Wali / Penanggung Jawab' : 'Pasien' }}
              </label>
              <p class="text-[11px] text-gray-400">Bubuhkan tanda tangan pada kotak kanvas di bawah</p>
            </div>
            <span v-if="isReadOnly" class="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Dokumen Telah Sah
            </span>
          </div>

          <SignaturePad
            ref="signaturePadRef"
            :read-only="isReadOnly"
            @change="onSignatureChange"
            @update:signature="onSignatureChange"
          />
        </div>

        <!-- 4.B Tanda Tangan Saksi Pihak Keluarga (Khusus Rawat Inap - Sifat Opsional) -->
        <div
          v-if="form.JENIS_PELAYANAN === 2"
          class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5"
        >
          <div class="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <div>
              <div class="flex items-center gap-2">
                <label class="text-xs font-bold text-gray-800 block">
                  Tanda Tangan Saksi (Pihak Keluarga)
                </label>
                <span class="text-[10px] font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                  Opsional
                </span>
              </div>
              <p class="text-[11px] text-gray-400 mt-0.5">
                Dapat diisi oleh anggota keluarga/kerabat yang mendampingi pasien rawat inap
              </p>
            </div>
            <span v-if="isReadOnly" class="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Dokumen Telah Sah
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-semibold text-gray-600 mb-1">
                Nama Saksi (Keluarga)
              </label>
              <input
                type="text"
                v-model="form.SAKSI_NAMA"
                :disabled="isReadOnly"
                placeholder="Nama lengkap saksi keluarga"
                class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-100 text-xs font-medium"
              />
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-gray-600 mb-1">
                Hubungan dengan Pasien
              </label>
              <input
                type="text"
                v-model="form.SAKSI_HUBUNGAN"
                :disabled="isReadOnly"
                placeholder="Contoh: Suami / Istri / Anak / Saudara"
                class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-100 text-xs font-medium"
              />
            </div>
          </div>

          <div class="space-y-1.5 pt-1">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-semibold text-gray-600">Goresan Tanda Tangan Saksi:</span>
              <button
                v-if="!isReadOnly && (form.TTD_SAKSI_BASE64 || form.SAKSI_NAMA)"
                type="button"
                @click="clearSaksiSignature"
                class="text-[11px] text-rose-600 hover:text-rose-700 font-medium cursor-pointer"
              >
                Hapus TTD Saksi
              </button>
            </div>
            <SignaturePad
              ref="signaturePadSaksiRef"
              :read-only="isReadOnly"
              @change="onSignatureSaksiChange"
              @update:signature="onSignatureSaksiChange"
            />
          </div>
        </div>

        <!-- 5. Tombol Aksi Simpan Consent -->
        <div class="rounded-2xl bg-white p-4 sm:p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-[10px] text-gray-400 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Tersimpan dengan enkripsi kriptografi SHA-256</span>
          </div>

          <div class="flex flex-col sm:flex-row items-end sm:items-center gap-2.5 justify-end">
            <!-- Petunjuk visual bila syarat simpan belum terpenuhi -->
            <span
              v-if="currentConsentStatus !== 1 && (!form.SETUJU_PERNYATAAN || !form.TTD_PASIEN_BASE64)"
              class="text-[11px] text-amber-600 font-medium text-right"
            >
              {{ !form.SETUJU_PERNYATAAN && !form.TTD_PASIEN_BASE64
                ? 'Centang persetujuan & bubuhkan tanda tangan untuk menyimpan'
                : !form.SETUJU_PERNYATAAN
                ? 'Harap centang pernyataan persetujuan di atas'
                : 'Harap bubuhkan tanda tangan pada kotak kanvas' }}
            </span>

            <!-- Jika Dokumen sudah Sah -->
            <button
              v-if="consentRecord?.DOC_UUID && currentConsentStatus === 1"
              type="button"
              @click="openPdfViewer(consentRecord)"
              class="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-95 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span>Lihat Dokumen PDF Sah</span>
            </button>

            <!-- Tombol Simpan Consent Pasien -->
            <button
              v-if="currentConsentStatus !== 1"
              type="button"
              @click="submitConsent"
              :disabled="saving || !form.SETUJU_PERNYATAAN || !form.TTD_PASIEN_BASE64"
              class="px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
              :class="[
                saving || !form.SETUJU_PERNYATAAN || !form.TTD_PASIEN_BASE64
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                  : 'bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-md shadow-emerald-600/20 cursor-pointer'
              ]"
            >
              <svg v-if="saving" class="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="opacity-75" />
              </svg>
              <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              <span>{{ saving ? 'Menyimpan...' : 'Simpan Consent' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- ======================================================== -->
      <!-- 3.B FORM PERSETUJUAN SELISIH BIAYA (S04.1 NAIK KELAS)    -->
      <!-- ======================================================== -->
      <div v-else-if="isS041Form && s041InfoData" class="space-y-4">
        <!-- 1. Header Banner Khusus S04.1 -->
        <div class="bg-gradient-to-r from-amber-700 via-orange-800 to-amber-900 rounded-3xl p-4 sm:p-5 text-white shadow-md shadow-amber-950/20 relative overflow-hidden space-y-1.5">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full bg-white/20 text-white font-black text-[10px] tracking-wider uppercase border border-white/30 backdrop-blur-sm">
              FORM S04.1
            </span>
            <span class="text-xs text-amber-200 font-bold flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-amber-400"></span>
              <span>Pasien Peserta JKN Naik Kelas</span>
            </span>
          </div>
          <h2 class="text-sm sm:text-base font-extrabold leading-tight">
            Persetujuan Membayar Selisih Biaya Rawat Inap
          </h2>
          <p class="text-[11px] text-amber-100/90 leading-relaxed">
            Dasar Hukum: Peraturan Menteri Kesehatan RI Nomor 3 Tahun 2023 Pasal 48 Ayat 3
          </p>
        </div>

        <!-- 2. Ringkasan Pasien & Kunjungan -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5">
          <div class="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 flex-wrap">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <h3 class="text-sm font-bold text-gray-800">Identitas Pasien</h3>
            </div>
            <span class="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
              {{ s041InfoData.CARA_PEMBIAYAAN || 'BPJS Kesehatan (JKN)' }}
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Nama Pasien</p>
              <p class="font-bold text-gray-800 truncate mt-0.5">{{ s041InfoData.NAMA_PASIEN || '-' }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Nomor Rekam Medis</p>
              <p class="font-mono font-bold text-emerald-700 mt-0.5">{{ s041InfoData.NORM || '-' }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Nomor Pendaftaran</p>
              <p class="font-mono font-bold text-gray-700 mt-0.5">{{ formS041.NOPEN || '-' }}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] text-gray-400 font-semibold uppercase">Ruang Rawat Inap</p>
              <p class="font-semibold text-gray-700 truncate mt-0.5">{{ s041InfoData.RUANGAN_NAMA || '-' }}</p>
            </div>
          </div>
        </div>

        <!-- 3. Ketentuan Kenaikan Kelas Perawatan -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-sm space-y-3.5 bg-gradient-to-br from-amber-50/20 to-white">
          <div class="border-b border-amber-100 pb-2.5 flex items-center justify-between">
            <h3 class="text-sm font-bold text-amber-950 flex items-center gap-2">
              <svg class="w-4 h-4 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>
              <span>Ketentuan Kenaikan Kelas Perawatan</span>
            </h3>
            <span class="text-[10px] font-bold text-amber-800 uppercase px-2 py-0.5 rounded-md bg-amber-100">
              Rawat Inap
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label class="block text-[11px] font-bold text-gray-700 mb-1">
                Hak Kelas Perawatan Pasien <span class="text-rose-500">*</span>
              </label>
              <select
                v-model="formS041.HAK_KELAS"
                :disabled="isS041ReadOnly"
                class="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white font-bold text-gray-800 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-100 cursor-pointer"
              >
                <option value="Kelas 1">Kelas 1</option>
                <option value="Kelas 2">Kelas 2</option>
                <option value="Kelas 3">Kelas 3</option>
              </select>
            </div>

            <div>
              <label class="block text-[11px] font-bold text-gray-700 mb-1">
                Menginginkan Naik Ke Kelas <span class="text-rose-500">*</span>
              </label>
              <select
                v-model="formS041.NAIK_KE_KELAS"
                :disabled="isS041ReadOnly"
                class="w-full px-3 py-2.5 rounded-xl border border-amber-300 bg-white font-bold text-amber-900 focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-100 cursor-pointer"
              >
                <option value="Kelas 1">Kelas 1</option>
                <option value="VIP">VIP</option>
                <option value="VVIP">VVIP</option>
              </select>
            </div>
          </div>

          <div class="p-3 rounded-xl bg-amber-100/70 border border-amber-200/90 text-xs text-amber-950 leading-relaxed">
            Menginginkan dan menyetujui agar pasien tersebut di atas untuk <strong>naik kelas perawatan</strong> dari hak rawat <strong>{{ formS041.HAK_KELAS }}</strong> ke kelas perawatan <strong>{{ formS041.NAIK_KE_KELAS }}</strong>.
          </div>
        </div>

        <!-- 4. Identitas Yang Bertanda Tangan (Penandatangan Pasien / Penanggung Jawab) -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5">
          <div class="border-b border-gray-100 pb-3 flex items-center justify-between">
            <div>
              <h3 class="text-sm font-bold text-gray-800">Identitas Yang Bertanda Tangan</h3>
              <p class="text-[11px] text-gray-400 mt-0.5">Penandatangan surat persetujuan selisih biaya</p>
            </div>
            <span class="text-xs text-gray-400">Pemberi Persetujuan</span>
          </div>

          <div class="space-y-3">
            <div class="flex items-center gap-5 text-xs">
              <label class="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="radio"
                  :value="1"
                  v-model="formS041.PEMBERI_PERSETUJUAN"
                  @change="onS041PemberiChange(1)"
                  :disabled="isS041ReadOnly"
                  class="text-amber-600 focus:ring-amber-500 accent-amber-600"
                />
                <span class="font-bold">Pasien Sendiri</span>
              </label>

              <label class="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="radio"
                  :value="2"
                  v-model="formS041.PEMBERI_PERSETUJUAN"
                  @change="onS041PemberiChange(2)"
                  :disabled="isS041ReadOnly"
                  class="text-amber-600 focus:ring-amber-500 accent-amber-600"
                />
                <span class="font-bold">Keluarga / Penanggung Jawab</span>
              </label>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-xs">
              <div>
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">
                  Nama Penandatangan <span class="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  v-model="formS041.NAMA_PENANDATANGAN"
                  :disabled="isS041ReadOnly || formS041.PEMBERI_PERSETUJUAN === 1"
                  placeholder="Nama penandatangan"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-100 font-medium"
                />
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">
                  Hubungan dengan Pasien <span class="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  v-model="formS041.HUBUNGAN_PENANDATANGAN"
                  :disabled="isS041ReadOnly || formS041.PEMBERI_PERSETUJUAN === 1"
                  placeholder="Contoh: Suami / Istri / Anak / Orang Tua"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-100 font-medium"
                />
              </div>

              <div class="sm:col-span-2">
                <label class="block text-[11px] font-semibold text-gray-600 mb-1">
                  Alamat Penandatangan
                </label>
                <input
                  type="text"
                  v-model="formS041.ALAMAT_PENANDATANGAN"
                  :disabled="isS041ReadOnly"
                  placeholder="Alamat domisili"
                  class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-100 font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- 5. Ketentuan Sesuai PMK 3/2023 Pasal 48 Ayat 3 (KLAUSUL DITAMPILKAN LENGKAP) -->
        <div class="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-5 space-y-3.5">
          <div class="border-b border-gray-100 pb-3">
            <h3 class="text-sm font-bold text-gray-800">Ketentuan PMK RI Nomor 3 Tahun 2023 Pasal 48 Ayat 3</h3>
            <p class="text-[11px] text-gray-600 mt-1 leading-relaxed">
              Sesuai dengan Peraturan Menteri Kesehatan Republik Indonesia Nomor 3 Tahun 2023 Tentang Standar Tarif Pelayanan Kesehatan Dalam Penyelenggaraan Program Jaminan Kesehatan pasal 48 ayat 3, bahwa <strong>peserta yang menginginkan pelayanan rawat jalan eksekutif atau rawat inap yang lebih tinggi dari haknya harus membayar selisih biaya setiap episode rawat jalan eksekutif atau rawat inap</strong> dengan ketentuan ketentuan sebagai berikut:
            </p>
          </div>

          <div class="space-y-2.5">
            <div class="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3 space-y-1">
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">1</span>
                <span class="font-bold text-xs text-gray-900">Hak rawat kelas 2 naik ke kelas 1</span>
              </div>
              <p class="text-xs text-gray-700 leading-relaxed pl-7">
                Akan dikenakan pembayaran selisih biaya tarif INA-CBG rawat inap pada kelas 1 dengan tarif INA-CBG rawat inap kelas 2.
              </p>
            </div>

            <div class="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3 space-y-1">
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">2</span>
                <span class="font-bold text-xs text-gray-900">Hak rawat kelas 1, naik ke kelas di atas kelas 1 (VIP dan VVIP)</span>
              </div>
              <p class="text-xs text-gray-700 leading-relaxed pl-7">
                Akan di kenakan pembayaran selisih biaya tarif INA-CBG kelas 1 dengan tarif kelas di atas kelas 1 (VIP dan VVIP) yaitu paling banyak sebesar 75% (Tujuh Puluh Lima Persen) dari tarif INA-CBG kelas 1.
              </p>
            </div>

            <div class="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3 space-y-1">
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">3</span>
                <span class="font-bold text-xs text-gray-900">Hak rawat kelas 2 naik ke kelas diatas kelas 1 (VIP dan VVIP)</span>
              </div>
              <p class="text-xs text-gray-700 leading-relaxed pl-7">
                Ketentuan selisih biaya yang ditagihkan adalah ketentuan pada point 1 ditambah ketentuan pada point 2.
              </p>
            </div>

            <div class="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3 space-y-1">
              <div class="flex items-center gap-2">
                <span class="w-5 h-5 rounded-full bg-amber-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">4</span>
                <span class="font-bold text-xs text-gray-900">Indikasi Medis &amp; Waktu Penetapan Selisih Biaya</span>
              </div>
              <p class="text-xs text-gray-700 leading-relaxed pl-7">
                Ketentuan naik kelas hanya berlaku untuk pasien yang memenuhi indikasi medis. Adapun besarnya selisih biaya akan ditetapkan oleh RSUD R.A.A Tjokronegoro, pada saat diagnosa pasien telah ditegakkan atau saat pasien akan pulang/meninggalkan RSUD R.A.A Tjokronegoro.
              </p>
            </div>
          </div>
        </div>

        <!-- 6. Tiga Butir Kesediaan & Tanggung Jawab Membayar -->
        <div class="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-5 space-y-3">
          <div class="border-b border-gray-100 pb-2">
            <h3 class="text-sm font-bold text-gray-800">Kesediaan Menanggung &amp; Membayar</h3>
            <p class="text-[11px] text-gray-600 mt-1">
              Selanjutnya sebagai akibat kenaikan kelas perawatan tersebut, Saya selaku <em>Pasien/Keluarga/Penanggungjawab pasien</em> selama dirawat di RSUD R.A.A Tjokronegoro menyetujui dan bersedia untuk menanggung dan membayar:
            </p>
          </div>

          <ol class="list-decimal pl-6 text-xs text-gray-700 space-y-2.5 leading-relaxed font-medium">
            <li>
              <strong>Selisih biaya perawatan</strong>, sesuai dengan ketentuan yang disepakati dibayarkan sebelum pasien menyelesaikan episode rawat inap di RSUD R.A.A Tjokronegoro.
            </li>
            <li>
              Apabila pasien naik ke kelas perawatan tidak sesuai ketentuan, maka saya bersedia <strong>membayar seluruh biaya perawatan secara mandiri</strong> sesuai dengan tarif yang berlaku di RSUD R.A.A Tjokronegoro, dan <strong>hak sebagai peserta JKN-KIS tidak dapat digunakan</strong> selama perawatan tersebut.
            </li>
            <li>
              Apabila pasien <strong>memiliki asuransi lain</strong> yang akan digunakan untuk penjaminan selisih biaya naik kelas, maka saya bersedia membayar selisih biaya perawatan secara mandiri terlebih dahulu dan akan mengurus penjaminan asuransi lain setelah periode rawat inap selesai.
            </li>
          </ol>
        </div>

        <!-- 7. Pernyataan Persetujuan Resmi Checkbox -->
        <label
          id="pernyataan-setuju-s041-box"
          class="flex items-start gap-3.5 cursor-pointer rounded-2xl p-4 sm:p-5 bg-amber-500/10 border-2 border-amber-500/30 hover:border-amber-500 text-amber-950 transition select-none shadow-sm"
        >
          <input
            type="checkbox"
            v-model="formS041.SETUJU_PERNYATAAN"
            :true-value="1"
            :false-value="0"
            :disabled="isS041ReadOnly"
            class="mt-1 w-5 h-5 text-amber-600 rounded-md border-amber-400 focus:ring-amber-500 shrink-0 cursor-pointer accent-amber-600 disabled:opacity-60"
          />
          <div class="text-xs sm:text-sm leading-relaxed font-semibold text-amber-950">
            SAYA TELAH MEMBACA DAN MEMAHAMI SERTA SEPENUHNYA SETUJU dengan ketentuan selisih biaya rawat inap peserta JKN di atas dan bersedia menanggung pembayaran sesuai ketentuan yang berlaku.
          </div>
        </label>

        <!-- 8. Signature Pad Pasien / Penanggung Jawab S04.1 -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <label class="text-xs font-bold text-gray-800 block">
                Tanda Tangan Elektronik {{ formS041.PEMBERI_PERSETUJUAN === 2 ? 'Keluarga / Penanggung Jawab' : 'Pasien' }}
              </label>
              <p class="text-[11px] text-gray-400">Bubuhkan tanda tangan pada kotak kanvas di bawah</p>
            </div>
            <span v-if="isS041ReadOnly" class="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Dokumen Telah Sah
            </span>
          </div>

          <SignaturePad
            ref="signaturePadS041Ref"
            :read-only="isS041ReadOnly"
            @change="onS041SignatureChange"
            @update:signature="onS041SignatureChange"
          />
        </div>

        <!-- 8.B Signature Pad Saksi Pihak Keluarga S04.1 (Opsional) -->
        <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm space-y-3.5">
          <div class="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <div>
              <div class="flex items-center gap-2">
                <label class="text-xs font-bold text-gray-800 block">
                  Tanda Tangan Saksi (Pihak Keluarga)
                </label>
                <span class="text-[10px] font-semibold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                  Opsional
                </span>
              </div>
              <p class="text-[11px] text-gray-400 mt-0.5">
                Dapat diisi oleh anggota keluarga/kerabat yang mendampingi pasien
              </p>
            </div>
            <span v-if="isS041ReadOnly" class="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Dokumen Telah Sah
            </span>
          </div>

          <div>
            <label class="block text-[11px] font-semibold text-gray-600 mb-1">
              Nama Saksi (Keluarga)
            </label>
            <input
              type="text"
              v-model="formS041.SAKSI_NAMA"
              :disabled="isS041ReadOnly"
              placeholder="Nama lengkap saksi keluarga"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:bg-gray-100 text-xs font-medium"
            />
          </div>

          <div class="space-y-1.5 pt-1">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-semibold text-gray-600">Goresan Tanda Tangan Saksi:</span>
              <button
                v-if="!isS041ReadOnly && (formS041.TTD_SAKSI_BASE64 || formS041.SAKSI_NAMA)"
                type="button"
                @click="clearS041SaksiSignature"
                class="text-[11px] text-rose-600 hover:text-rose-700 font-medium cursor-pointer"
              >
                Hapus TTD Saksi
              </button>
            </div>
            <SignaturePad
              ref="signaturePadS041SaksiRef"
              :read-only="isS041ReadOnly"
              @change="onS041SignatureSaksiChange"
              @update:signature="onS041SignatureSaksiChange"
            />
          </div>
        </div>

        <!-- 9. Tombol Simpan Form S04.1 -->
        <div class="rounded-2xl bg-white p-4 sm:p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-[10px] text-gray-400 flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Formulir S04.1 Sah &amp; Terverifikasi Kriptografi</span>
          </div>

          <div class="flex flex-col sm:flex-row items-end sm:items-center gap-2.5 justify-end">
            <!-- Petunjuk visual bila syarat simpan belum terpenuhi -->
            <span
              v-if="currentS041Status !== 1 && (!formS041.SETUJU_PERNYATAAN || !formS041.TTD_PASIEN_BASE64)"
              class="text-[11px] text-amber-700 font-medium text-right"
            >
              {{ !formS041.SETUJU_PERNYATAAN && !formS041.TTD_PASIEN_BASE64
                ? 'Centang persetujuan & bubuhkan tanda tangan untuk menyimpan'
                : !formS041.SETUJU_PERNYATAAN
                ? 'Harap centang pernyataan persetujuan di atas'
                : 'Harap bubuhkan tanda tangan pada kotak kanvas' }}
            </span>

            <!-- Jika Dokumen sudah Sah -->
            <button
              v-if="s041Record?.DOC_UUID && currentS041Status === 1"
              type="button"
              @click="openPdfViewer(s041Record)"
              class="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 active:scale-95 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span>Lihat Dokumen PDF Sah (S04.1)</span>
            </button>

            <!-- Tombol Simpan Form S04.1 Pasien -->
            <button
              v-if="currentS041Status !== 1"
              type="button"
              @click="submitSelisihBiaya"
              :disabled="saving || !formS041.SETUJU_PERNYATAAN || !formS041.TTD_PASIEN_BASE64"
              class="px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
              :class="[
                saving || !formS041.SETUJU_PERNYATAAN || !formS041.TTD_PASIEN_BASE64
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                  : 'bg-amber-600 hover:bg-amber-700 active:scale-95 text-white shadow-md shadow-amber-600/20 cursor-pointer'
              ]"
            >
              <svg v-if="saving" class="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-25" />
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="opacity-75" />
              </svg>
              <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              <span>{{ saving ? 'Menyimpan...' : 'Simpan Persetujuan Selisih Biaya' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import consentService from '../services/consent'
import SignaturePad from '../components/SignaturePad.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// State View Mode: 'list' (Daftar berkas) vs 'form' (Halaman klausul & simpan consent)
const viewMode = ref('list')
const isS041Form = ref(false)

const loadingList = ref(false)
const loadingDetail = ref(false)
const saving = ref(false)
const alertMessage = ref('')
const alertType = ref('success')

// Filter & Search State
const searchQuery = ref('')
const selectedStatusFilter = ref('all') // 'all' | 'draft' | 'antri' | 'valid'
const showFilterDropdown = ref(false)

// Infinite Scroll Pagination State
const page = ref(1)
const pageSize = 10
const hasMore = ref(true)
const loadingMore = ref(false)
const loadMoreTrigger = ref(null)
let observer = null

const consentList = ref([])

// General Consent State (S02)
const patientData = ref(null)
const consentRecord = ref(null)
const activeTemplate = ref(null)
const signaturePadRef = ref(null)
const signaturePadSaksiRef = ref(null)

const form = reactive({
  NOPEN: '',
  NORM: '',
  JENIS_PELAYANAN: 1,
  TEMPLATE_KODE: 'S02_1_RAJAL_IGD',
  IS_WALI: 0,
  NAMA_PENANGGUNG_JAWAB: '',
  HUBUNGAN: '',
  NO_HP_PENANGGUNG_JAWAB: '',
  ALAMAT_PENANGGUNG_JAWAB: '',
  KELUARGA_DIBERI_INFORMASI: '',
  PRIVASI_KHUSUS: '',
  SETUJU_PERNYATAAN: 0,
  TTD_PASIEN_BASE64: '',
  SAKSI_NAMA: '',
  SAKSI_HUBUNGAN: '',
  TTD_SAKSI_BASE64: '',
  LOKASI_KOORDINAT: '-7.740337, 109.995818'
})

// Selisih Biaya State (S04.1)
const s041InfoData = ref(null)
const s041Record = ref(null)
const signaturePadS041Ref = ref(null)
const signaturePadS041SaksiRef = ref(null)

const formS041 = reactive({
  NOPEN: '',
  NORM: '',
  PEMBERI_PERSETUJUAN: 1, // 1: Pasien Sendiri, 2: Penanggung Jawab
  PENANGGUNG_JAWAB_ID: null,
  NAMA_PENANDATANGAN: '',
  UMUR_PENANDATANGAN: null,
  ALAMAT_PENANDATANGAN: '',
  HUBUNGAN_PENANDATANGAN: 'Pasien Sendiri',
  HAK_KELAS: 'Kelas 2',
  NAIK_KE_KELAS: 'Kelas 1',
  SETUJU_SELISIH_BIAYA: 1,
  SETUJU_TARIF_MANDIRI: 1,
  SETUJU_ASURANSI_LAIN: 1,
  SETUJU_PERNYATAAN: 0,
  TTD_PASIEN_BASE64: '',
  SAKSI_NAMA: '',
  TTD_SAKSI_BASE64: '',
  LOKASI_KOORDINAT: '-7.740337, 109.995818'
})

// Hitungan status untuk ringkasan 3 kotak di atas list (menggabungkan GC & S04.1)
const countPerluTtd = computed(() => {
  return consentList.value.filter(item => {
    return item.STATUS === 2 && !item.HAS_PATIENT_SIGNATURE && !item.HAS_PATIENT_SIG && !item.TTD_PASIEN_BASE64
  }).length
})

const countMenungguVerifikasi = computed(() => {
  return consentList.value.filter(item => {
    return item.STATUS === 2 && (item.HAS_PATIENT_SIGNATURE || item.HAS_PATIENT_SIG || item.TTD_PASIEN_BASE64)
  }).length
})

const countSelesai = computed(() => {
  return consentList.value.filter(item => item.STATUS === 1).length
})

// Filter data daftar berkas berdasarkan pencarian & tab status
const filteredConsentList = computed(() => {
  let list = consentList.value

  // Filter Status (Draft / Antri / Valid)
  if (selectedStatusFilter.value === 'draft') {
    list = list.filter(item => item.STATUS === 2 && !item.HAS_PATIENT_SIGNATURE && !item.HAS_PATIENT_SIG && !item.TTD_PASIEN_BASE64)
  } else if (selectedStatusFilter.value === 'antri') {
    list = list.filter(item => item.STATUS === 2 && (item.HAS_PATIENT_SIGNATURE || item.HAS_PATIENT_SIG || item.TTD_PASIEN_BASE64))
  } else if (selectedStatusFilter.value === 'valid') {
    list = list.filter(item => item.STATUS === 1)
  }

  // Filter Search
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase().trim()
    list = list.filter(item => {
      const nopen = (item.NOPEN || '').toLowerCase()
      const docName = getDocumentName(item).toLowerCase()
      const ruangan = (item.RUANGAN_NAMA || '').toLowerCase()
      const penjamin = (item.CARA_PEMBIAYAAN || '').toLowerCase()
      const petugas = (item.PETUGAS_NAMA || '').toLowerCase()
      return nopen.includes(q) || docName.includes(q) || ruangan.includes(q) || penjamin.includes(q) || petugas.includes(q)
    })
  }

  return list
})

const toggleStatusFilter = (status) => {
  if (selectedStatusFilter.value === status) {
    selectedStatusFilter.value = 'all'
  } else {
    selectedStatusFilter.value = status
  }
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedStatusFilter.value = 'all'
}

// Current Status Helpers
const currentConsentStatus = computed(() => {
  if (!consentRecord.value) return 0
  return Number(consentRecord.value.STATUS || 0)
})

const currentS041Status = computed(() => {
  if (!s041Record.value) return 0
  return Number(s041Record.value.STATUS || 0)
})

const currentStatusNumber = computed(() => {
  return isS041Form.value ? currentS041Status.value : currentConsentStatus.value
})

const currentHasPatientSig = computed(() => {
  return isS041Form.value ? !!formS041.TTD_PASIEN_BASE64 : !!form.TTD_PASIEN_BASE64
})

const isReadOnly = computed(() => {
  return currentConsentStatus.value === 1
})

const isS041ReadOnly = computed(() => {
  return currentS041Status.value === 1
})

const currentStatusText = computed(() => {
  if (isS041Form.value) {
    if (currentS041Status.value === 1) return 'Dokumen Sah / Selesai'
    if (currentS041Status.value === 2 && formS041.TTD_PASIEN_BASE64) return 'Menunggu Verifikasi Petugas TPPRI'
    return 'Perlu Tanda Tangan Pasien / Wali'
  }
  if (currentConsentStatus.value === 1) return 'Dokumen Sah / Selesai'
  if (currentConsentStatus.value === 2 && form.TTD_PASIEN_BASE64) return 'Menunggu Verifikasi Petugas Loket'
  return 'Perlu Tanda Tangan Pasien'
})

const currentTemplateTitle = computed(() => {
  if (form.JENIS_PELAYANAN === 2) return 'General Consent Rawat Inap'
  return 'General Consent Rawat Jalan / IGD'
})

const getDocumentName = (item) => {
  if (item?.KODE_FORM === 'S04.1' || item?.TEMPLATE_KODE === 'S04.1') {
    return 'Persetujuan Membayar Selisih Biaya'
  }
  if (item?.DOKUMEN_NAMA) return item.DOKUMEN_NAMA
  if (item?.JENIS_PELAYANAN === 2 || item?.TEMPLATE_KODE === 'S02_RANAP') {
    return 'Persetujuan Umum Rawat Inap'
  }
  return 'Persetujuan Umum Rawat Jalan/IGD'
}

const getDocumentSubtitle = (item) => {
  if (item?.KODE_FORM === 'S04.1' || item?.TEMPLATE_KODE === 'S04.1') {
    return 'Form S04.1 - Selisih Biaya Rawat Inap Peserta JKN'
  }
  if (item?.JENIS_PELAYANAN === 2 || item?.TEMPLATE_KODE === 'S02_RANAP') {
    return 'Surat persetujuan rawat inap & tata tertib RS'
  }
  return 'Surat pernyataan otorisasi tindakan medis awal'
}

const formatPenjamin = (penjaminStr) => {
  if (!penjaminStr) return 'Umum (Mandiri)'
  const upper = penjaminStr.toUpperCase()
  if (upper === 'UMUM') return 'Umum (Mandiri)'
  if (upper.includes('BPJS')) return 'BPJS (JKN)'
  return penjaminStr
}

const formatTanggalWaktu = (tglStr) => {
  if (!tglStr) return '-'
  try {
    const parts = tglStr.trim().split(' ')
    const datePart = parts[0]
    const timePart = parts[1] || '00:00'

    const dParts = datePart.split('-')
    if (dParts.length === 3) {
      const year = dParts[0]
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
      const mIdx = parseInt(dParts[1], 10) - 1
      const monthStr = monthNames[mIdx] || dParts[1]
      const day = dParts[2]
      return `${day} ${monthStr} ${year}, ${timePart} WIB`
    }
    return `${tglStr} WIB`
  } catch {
    return `${tglStr} WIB`
  }
}

// Buka Halaman Verifikasi Dokumen Resmi (Barcode TTE)
const openVerifyPage = (item) => {
  if (!item?.DOC_UUID) {
    alertMessage.value = 'Dokumen belum memiliki kode verifikasi resmi.'
    alertType.value = 'error'
    return
  }
  router.push({ name: 'VerifyDocument', params: { uuid: item.DOC_UUID } })
}

// Hitung Umur dari String Tanggal Lahir (YYYY-MM-DD)
const hitungUmur = (tglLahirStr) => {
  if (!tglLahirStr) return 0
  try {
    const today = new Date()
    const birthDate = new Date(tglLahirStr)
    let age = today.getFullYear() - birthDate.getFullYear()
    const m = today.getMonth() - birthDate.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age > 0 ? age : 0
  } catch {
    return 0
  }
}

// Fallback klausul General Consent jika backend template belum termuat
const fallbackRajalClauses = [
  {
    nomor: 'I',
    judul: 'PERSETUJUAN UNTUK PERAWATAN DAN PENGOBATAN',
    isi: 'Saya menyetujui perawatan di RSUD R.A.A Tjokronegoro sebagai pasien rawat Jalan/IGD tergantung kepada kebutuhan medis. Pengobatan dapat meliputi pemeriksaan X-Ray/Radiologi, pemberian dan atau tindakan medis serta penyuntikan (intramuskuler, intravena), pemeriksaan darah, perawatan rutin, dan prosedur pemberian cairan infuse.\nPersetujuan yang saya berikan tidak termasuk persetujuan untuk prosedur/tindakan invasive (operasi) atau tindakan yang mempunyai resiko tinggi.\nJika saya memutuskan untuk menghentikan perawatan medis untuk diri saya sendiri. Saya memahami dan menyadari bahwa RSUD R.A.A Tjokronegoro atau dokter tidak bertanggung jawab atas hasil yang merugikan saya.'
  },
  {
    nomor: 'II',
    judul: 'PERSETUJUAN PELEPASAN INFORMASI',
    isi: 'Saya memahami informasi yang ada di dalam diri saya, termasuk diagnosis, hasil laboratorium dan hasil tes Diagnostik yang akan digunakan untuk perawatan dan pengobatan, RSUD R.A.A Tjokronegoro akan menjamin kerahasiaannya.\nSaya memberi wewenang kepada RSUD R.A.A Tjokronegoro untuk memberikan sebagian informasi tentang diagnosis, hasil pelayanan dan pengobatan bila diperlukan untuk memproses klaim asuransi/perusahaan (pihak ketiga) dan atau lembaga pemerintah.'
  },
  {
    nomor: 'III',
    judul: 'HAK DAN TANGGUNG JAWAB PASIEN',
    isi: 'Saya memiliki hak untuk mengambil bagian dalam keputusan mengenai penyakit saya dan dalam hal perawatan medis dan rencana pengobatan.\nSaya telah mendapat informasi tentang hak dan tanggungjawab pasien di RSUD R.A.A Tjokronegoro melalui Leaflet dan Banner yang disediakan oleh petugas.'
  },
  {
    nomor: 'IV',
    judul: 'BARANG BERHARGA',
    isi: 'Saya memahami tidak boleh membawa barang berharga yang tidak diperlukan (perhiasan, elektronik, dll) di RSUD R.A.A Tjokronegoro dan jika saya membawanya maka RSUD R.A.A Tjokronegoro tidak bertanggungjawab atas kehilangan, kerusakan atau pencurian atas barang-barang pribadi dan barang berharga yang dibawa ke rumah sakit.'
  },
  {
    nomor: 'V',
    judul: 'PRIVASI',
    isi: 'Saya memberikan kuasa kepada RSUD R.A.A Tjokronegoro untuk menjaga Privasi dan kerahasiaan penyakit saya selama dalam perawatan.'
  },
  {
    nomor: 'VI',
    judul: 'INFORMASI BIAYA',
    isi: 'Saya memahami tentang informasi biaya pengobatan atau biaya tindakan yang dijelaskan oleh petugas rumah sakit, maka saya dan atau keluarga saya wajib untuk membayar biaya tindakan dengan Jaminan Kesehatan Nasional atau membayar secara pribadi sesuai dengan ketentuan yang berlaku di RSUD R.A.A Tjokronegoro.'
  },
  {
    nomor: 'VII',
    judul: 'INFORMASI PELAYANAN (RS PENDIDIKAN)',
    butir: [
      'Saya menyetujui perawatan di RSUD R.A.A Tjokronegoro sebagai pasien rawat inap oleh Dokter, Dokter Gigi, Dokter Spesialis/Dokter Spesialis Gigi, dan tenaga kesehatan lainnya yang akan memberikan perawatan serta tindakan medis yang diperlukan untuk membantu kesembuhan.',
      'Saya memahami bahwa RSUD R.A.A Tjokronegoro adalah Rumah Sakit Pendidikan, sehingga Saya bersedia menerima pelayanan kesehatan yang dilakukan oleh Dokter, Dokter Gigi, Dokter Spesialis/Dokter Spesialis Gigi, dan tenaga kesehatan lainnya yang masih mengikuti pendidikan sesuai dengan kompetensinya.'
    ]
  }
]

const fallbackRanapClauses = [
  {
    nomor: 'I',
    judul: 'HAK DAN KEWAJIBAN SEBAGAI PASIEN',
    isi: 'Saya sudah mendapatkan informasi dan telah memahami tentang peraturan/tata tertib dan persyaratan kelengkapan administrasi pasien rawat inap di RSUD R.A.A Tjokronegoro, juga hak dan kewajiban serta bersedia mematuhi semua peraturan yang telah ditetapkan oleh RSUD R.A.A Tjokronegoro.'
  },
  {
    nomor: 'II',
    judul: 'PERAWATAN DAN PENGOBATAN',
    butir: [
      'Saya menyetujui pasien dirawat di RSUD R.A.A Tjokronegoro Kabupaten Purworejo sebagai pasien rawat inap oleh Dokter, Dokter Gigi, Dokter Spesialis/Dokter Spesialis Gigi, dan tenaga kesehatan lainnya yang akan memberikan perawatan serta tindakan medis yang diperlukan untuk membantu kesembuhan.',
      'Apabila dalam pemeriksaan dan pengobatan ternyata memerlukan tindakan kedokteran dan anestesi maka akan dilakukan pemberian persetujuan/penolakan dengan menggunakan formulir khusus (informed consent).'
    ]
  },
  {
    nomor: 'III',
    judul: 'PELEPASAN INFORMASI',
    isi: 'Saya memberikan kewenangan kepada RSUD R.A.A Tjokronegoro untuk menyampaikan informasi kesehatan pasien kepada anggota keluarga yang ditunjuk.'
  },
  {
    nomor: 'IV',
    judul: 'HAK DAN TANGGUNG JAWAB PASIEN',
    butir: [
      'Pasien berhak untuk mengambil bagian dalam memberikan keputusan mengenai penyakitnya dan dalam hal perawatan medis serta rencana pengobatan.',
      'Pasien bersedia memberikan data dengan benar dan menerima pendidikan kesehatan untuk pasien dan keluarga.',
      'Pasien setuju RSUD R.A.A. Tjokronegoro Kabupaten Purworejo wajib menjamin kerahasiaan informasi medis pasien baik untuk kepentingan keperawatan, pengobatan, pendidikan, maupun pelatihan.'
    ]
  },
  {
    nomor: 'V',
    judul: 'BARANG BERHARGA',
    isi: 'Saya bertanggung jawab terhadap keamanan barang – barang berharga, baik milik saya, pasien, maupun keluarga. Dan apabila dalam kondisi tidak sadar, maka barang berharga pasien dititipkan di rumah sakit.'
  },
  {
    nomor: 'VI',
    judul: 'PRIVASI',
    isi: 'Saya menginginkan/tidak menginginkan*) privasi khusus terhadap pasien selama dirawat.'
  },
  {
    nomor: 'VII',
    judul: 'PERSETUJUAN KEHADIRAN PESERTA DIDIK',
    isi: 'Saya menyadari bahwa RSUD R.A.A. Tjokronegoro Kabupaten Purworejo adalah Rumah Sakit Pendidikan sehingga pelayanan dapat mengikutsertakan peserta didik. Saya mengerti bahwa kemungkinan peserta didik akan berpartisipasi dalam mengembangkan ilmu pengetahuan demi keselamatan pasien.'
  },
  {
    nomor: 'VIII',
    judul: 'KEWAJIBAN PEMBIAYAAN',
    butir: [
      'Saya memahami tentang informasi biaya pengobatan atau tindakan yang dijelaskan oleh petugas rumah sakit.',
      'Pada perawatan ini, saya menggunakan cara pembiayaan Umum / Umum Keringanan / BPJS / Jasa Raharja / Asuransi lain*).',
      'Saya memahami tentang persyaratan pembiayaan pengobatan atau tindakan yang dijelaskan oleh petugas rumah sakit.'
    ]
  },
  {
    nomor: 'IX',
    judul: 'TAMBAHAN KHUSUS PASIEN BPJS',
    butir: [
      'Saya menyetujui penggunaan obat Generik/Formularium Nasional atau obat – obat yang ada dalam Formularium RSUD R.A.A Tjokronegoro.',
      'Apabila pasien dalam perawatan periode ini menolak penggunaan obat Generik atau menginginkan obat yang tidak ada dalam Fornas atau tidak ada dalam formularium RSUD R.A.A Tjokronegoro, maka saya bersedia merubah cara pembiayaan saya menjadi pembiayaan umum (bayar sendiri) dan tidak menggunakan jaminan BPJS.',
      'Saya akan mengikuti peraturan yang berlaku tentang ketentuan pindah kelas rawat inap, yaitu hanya diperkenankan untuk satu kali perubahan kelas dalam satu periode perawatan dan mematuhi ketentuan iuran biaya sesuai ketetapan pemerintah. Jika saya tidak mengikuti peraturan tersebut, maka saya akan kehilangan hak saya sebagai peserta BPJS dan harus membiayai sendiri seluruh biaya perawatan saya.'
    ]
  },
  {
    nomor: 'X',
    judul: 'PENEGASAN PERAWATAN RAWAT INAP',
    isi: 'Melalui dokumen ini saya menegaskan kembali bahwa saya mempercayakan kepada semua tenaga kesehatan rumah sakit untuk memberikan perawatan, diagnostik dan terapi kepada pasien sebagai pasien rawat inap termasuk seluruh penunjang yang dibutuhkan untuk pengobatan dan tindakan yang aman.'
  }
]

// Poin klausul aktif yang di-render
const activeClauses = computed(() => {
  if (activeTemplate.value?.klausul && Array.isArray(activeTemplate.value.klausul) && activeTemplate.value.klausul.length > 0) {
    return activeTemplate.value.klausul
  }
  return form.JENIS_PELAYANAN === 2 ? fallbackRanapClauses : fallbackRajalClauses
})

// Helper pencocokan klausul khusus General Consent
const isPelepasanInfoClause = (kl) => {
  const judul = (kl?.judul || '').toUpperCase()
  return judul.includes('PELEPASAN INFORMASI') || kl?.nomor === 'II' || (form.JENIS_PELAYANAN === 2 && kl?.nomor === 'III')
}

const isPrivasiClause = (kl) => {
  const judul = (kl?.judul || '').toUpperCase()
  return (judul.includes('PRIVASI') && !judul.includes('PELEPASAN')) || kl?.nomor === 'V' || (form.JENIS_PELAYANAN === 2 && kl?.nomor === 'VI')
}

const isPembiayaanClause = (kl) => {
  const judul = (kl?.judul || '').toUpperCase()
  return judul.includes('BIAYA') || judul.includes('PEMBIAYAAN') || kl?.nomor === 'VI' || (form.JENIS_PELAYANAN === 2 && kl?.nomor === 'VIII')
}

const onSignatureChange = (dataUrl) => {
  form.TTD_PASIEN_BASE64 = dataUrl
}

const onSignatureSaksiChange = (dataUrl) => {
  form.TTD_SAKSI_BASE64 = dataUrl
}

const clearSaksiSignature = () => {
  form.TTD_SAKSI_BASE64 = ''
  if (signaturePadSaksiRef.value) {
    signaturePadSaksiRef.value.clear()
  }
}

const onS041SignatureChange = (dataUrl) => {
  formS041.TTD_PASIEN_BASE64 = dataUrl
}

const onS041SignatureSaksiChange = (dataUrl) => {
  formS041.TTD_SAKSI_BASE64 = dataUrl
}

const clearS041SaksiSignature = () => {
  formS041.TTD_SAKSI_BASE64 = ''
  if (signaturePadS041SaksiRef.value) {
    signaturePadS041SaksiRef.value.clear()
  }
}

const onS041PemberiChange = (val) => {
  formS041.PEMBERI_PERSETUJUAN = val
  if (val === 1) {
    // Pasien Sendiri
    formS041.NAMA_PENANDATANGAN = s041InfoData.value?.NAMA_PASIEN || ''
    formS041.UMUR_PENANDATANGAN = hitungUmur(s041InfoData.value?.TGL_LAHIR_PASIEN)
    formS041.ALAMAT_PENANDATANGAN = s041InfoData.value?.ALAMAT_PASIEN || ''
    formS041.HUBUNGAN_PENANDATANGAN = 'Pasien Sendiri'
  } else {
    // Wali / Penanggung Jawab Pasien dari tabel pendaftaran.penanggung_jawab_pasien
    const pj = s041InfoData.value?.PENANGGUNG_JAWAB
    if (pj) {
      formS041.PENANGGUNG_JAWAB_ID = pj.ID || null
      formS041.NAMA_PENANDATANGAN = pj.NAMA || ''
      formS041.HUBUNGAN_PENANDATANGAN = pj.HUBUNGAN || 'Keluarga'
      formS041.ALAMAT_PENANDATANGAN = pj.ALAMAT || ''
      if (!formS041.UMUR_PENANDATANGAN) {
        formS041.UMUR_PENANDATANGAN = null
      }
    } else {
      formS041.NAMA_PENANDATANGAN = ''
      formS041.HUBUNGAN_PENANDATANGAN = 'Keluarga'
      formS041.ALAMAT_PENANDATANGAN = ''
    }
  }
}

// Setup Infinite Scroll Observer
const setupObserver = () => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (!loadMoreTrigger.value) return

  observer = new IntersectionObserver((entries) => {
    const target = entries[0]
    if (
      target.isIntersecting &&
      hasMore.value &&
      !loadingList.value &&
      !loadingMore.value &&
      consentList.value.length > 0
    ) {
      page.value++
      loadConsentList(false)
    }
  }, { threshold: 0.1, rootMargin: '100px' })

  observer.observe(loadMoreTrigger.value)
}

// 1. Ambil daftar persetujuan milik pasien (NORM) dengan Pagination & Deduplikasi
const loadConsentList = async (reset = true) => {
  if (reset) {
    loadingList.value = true
    page.value = 1
    hasMore.value = true
    alertMessage.value = ''
  } else {
    loadingMore.value = true
  }

  try {
    const norm = String(authStore.userNorm || authStore.userName || '').trim()
    
    // Ambil list General Consent
    const res = await consentService.getList(norm, page.value, pageSize)
    let gcItems = []
    if (res && res.success && Array.isArray(res.data)) {
      gcItems = res.data.map(item => ({
        ...item,
        KODE_FORM: item.KODE_FORM || 'S02',
        HAS_PATIENT_SIGNATURE: !!(item.HAS_PATIENT_SIGNATURE || item.TTD_PASIEN_BASE64)
      }))
    }

    // Jika halaman pertama, ambil juga daftar formulir Selisih Biaya (S04.1)
    let s041Items = []
    if (reset) {
      try {
        const resS041 = await consentService.getSelisihBiayaList(norm)
        if (resS041 && resS041.success && Array.isArray(resS041.data)) {
          s041Items = resS041.data.map(item => ({
            ...item,
            KODE_FORM: 'S04.1',
            JENIS_PELAYANAN: 2,
            HAS_PATIENT_SIGNATURE: !!(item.TTD_PASIEN_BASE64 || item.HAS_PATIENT_SIG)
          }))
        }
      } catch {
        // Jika modul selisih biaya belum ada entri, lanjutkan tanpa error
        s041Items = []
      }
    }

    const items = [...s041Items, ...gcItems]

    if (reset) {
      // Deduplikasi NOPEN dan Form di sisi frontend
      const seenKey = new Set()
      consentList.value = items.filter(c => {
        const key = (c.KODE_FORM || 'GC') + '_' + (c.DOC_UUID || c.NOPEN)
        if (seenKey.has(key)) return false
        seenKey.add(key)
        return true
      })
    } else {
      const existingKeys = new Set(consentList.value.map(c => (c.KODE_FORM || 'GC') + '_' + (c.DOC_UUID || c.NOPEN)))
      const newItems = items.filter(c => {
        const key = (c.KODE_FORM || 'GC') + '_' + (c.DOC_UUID || c.NOPEN)
        return !existingKeys.has(key)
      })
      consentList.value = [...consentList.value, ...newItems]
    }

    if (res && res.pagination && typeof res.pagination.has_more === 'boolean') {
      hasMore.value = res.pagination.has_more
    } else {
      hasMore.value = gcItems.length >= pageSize
    }
  } catch (err) {
    if (reset) consentList.value = []
    hasMore.value = false
    const msg = err.response?.data?.message || err.message || 'Gagal memuat daftar e-Consent.'
    alertMessage.value = msg
    alertType.value = 'error'
  } finally {
    loadingList.value = false
    loadingMore.value = false
    await nextTick()
    setupObserver()
  }
}

// 1.5 Buka Penampil PDF Internal (Sama seperti Hasil Laboratorium & Radiologi)
const openPdfViewer = (item) => {
  const isS041 = (item?.KODE_FORM === 'S04.1') || isS041Form.value
  const uuid = item?.DOC_UUID || (isS041 ? s041Record.value?.DOC_UUID : consentRecord.value?.DOC_UUID)
  if (!uuid) return

  router.push({
    name: 'PreviewDokumen',
    params: { type: isS041 ? 'selisih-biaya' : 'consent', id: uuid },
    query: {
      title: (item ? getDocumentName(item) : (isS041 ? 'Persetujuan Membayar Selisih Biaya (S04.1)' : 'Persetujuan Umum (General Consent)')),
      tgl: item?.TANGGAL || item?.TANGGAL_PELAYANAN || '',
      nopen: item?.NOPEN || form.NOPEN || formS041.NOPEN,
      norm: item?.NORM || form.NORM || formS041.NORM
    }
  })
}

// 2. Buka Form e-Consent untuk pendaftaran tertentu
const openConsentForm = async (target) => {
  let nopen = ''
  let isS041 = false

  if (typeof target === 'object' && target !== null) {
    nopen = String(target.NOPEN || '').trim()
    isS041 = (target.KODE_FORM === 'S04.1')
  } else {
    nopen = String(target || '').trim()
  }

  viewMode.value = 'form'
  if (isS041) {
    await loadDetailS041(nopen)
  } else {
    isS041Form.value = false
    await loadDetailConsent(nopen)
  }
}

// 3. Kembali ke Daftar e-Consent
const backToList = async () => {
  viewMode.value = 'list'
  isS041Form.value = false
  router.replace({ path: '/e-consent' })
  await loadConsentList(true)
}

// 4. Muat detail General Consent (S02)
const loadDetailConsent = async (nopen) => {
  loadingDetail.value = true
  alertMessage.value = ''
  isS041Form.value = false

  try {
    const res = await consentService.getInfo(nopen)
    if (res && res.success && res.data) {
      patientData.value = res.data.pasien || res.data.Pasien
      consentRecord.value = res.data.consent || res.data.Consent

      form.NOPEN = String(nopen)
      form.NORM = String(patientData.value?.NORM || authStore.userNorm || '')

      // Tentukan format pelayanan (Rajal vs Ranap)
      if (consentRecord.value?.JENIS_PELAYANAN) {
        form.JENIS_PELAYANAN = Number(consentRecord.value.JENIS_PELAYANAN)
      } else if (consentRecord.value?.TEMPLATE_KODE === 'S02_RANAP') {
        form.JENIS_PELAYANAN = 2
      } else {
        form.JENIS_PELAYANAN = 1
      }

      form.TEMPLATE_KODE = form.JENIS_PELAYANAN === 2 ? 'S02_RANAP' : 'S02_1_RAJAL_IGD'

      // Isi form jika sudah ada riwayat
      if (consentRecord.value) {
        form.IS_WALI = consentRecord.value.PEMBERI_PERSETUJUAN === 2 ? 1 : 0
        form.NAMA_PENANGGUNG_JAWAB = consentRecord.value.NAMA_PENANGGUNG_JAWAB || ''
        form.HUBUNGAN = consentRecord.value.HUBUNGAN || ''
        form.NO_HP_PENANGGUNG_JAWAB = consentRecord.value.NO_HP_PENANGGUNG_JAWAB || ''
        form.ALAMAT_PENANGGUNG_JAWAB = consentRecord.value.ALAMAT_PENANGGUNG_JAWAB || ''
        form.KELUARGA_DIBERI_INFORMASI = consentRecord.value.KELUARGA_DIBERI_INFORMASI || ''
        form.PRIVASI_KHUSUS = consentRecord.value.PRIVASI_KHUSUS || ''
        form.TTD_PASIEN_BASE64 = consentRecord.value.TTD_PASIEN_BASE64 || ''
        form.SETUJU_PERNYATAAN = (consentRecord.value.STATUS === 1 || consentRecord.value.TTD_PASIEN_BASE64) ? 1 : 0
        form.SAKSI_NAMA = consentRecord.value.SAKSI_NAMA || ''
        form.SAKSI_HUBUNGAN = consentRecord.value.SAKSI_HUBUNGAN || ''
        form.TTD_SAKSI_BASE64 = consentRecord.value.TTD_SAKSI_BASE64 || ''
      } else {
        form.IS_WALI = 0
        form.NAMA_PENANGGUNG_JAWAB = patientData.value?.NAMA || ''
        form.HUBUNGAN = 'Diri Sendiri'
        form.TTD_PASIEN_BASE64 = ''
        form.SETUJU_PERNYATAAN = 0
        form.SAKSI_NAMA = ''
        form.SAKSI_HUBUNGAN = ''
        form.TTD_SAKSI_BASE64 = ''
      }

      // Muat template klausul dari database
      await loadTemplateData(form.TEMPLATE_KODE)

      // Pasang gambar TTD jika sudah ada
      await nextTick()
      if (signaturePadRef.value && form.TTD_PASIEN_BASE64) {
        signaturePadRef.value.loadFromDataURL(
          form.TTD_PASIEN_BASE64,
          isReadOnly.value
        )
      }
      if (signaturePadSaksiRef.value && form.TTD_SAKSI_BASE64) {
        signaturePadSaksiRef.value.loadFromDataURL(
          form.TTD_SAKSI_BASE64,
          isReadOnly.value
        )
      }
    } else {
      alertMessage.value = res?.message || 'Gagal memuat informasi e-Consent.'
      alertType.value = 'error'
    }
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Terjadi kesalahan saat memuat berkas e-Consent.'
    alertMessage.value = msg
    alertType.value = 'error'
  } finally {
    loadingDetail.value = false
  }
}

// 4.B Muat detail Formulir Persetujuan Selisih Biaya (S04.1)
const loadDetailS041 = async (nopen) => {
  loadingDetail.value = true
  alertMessage.value = ''
  isS041Form.value = true

  try {
    const res = await consentService.getSelisihBiayaInfo(nopen)
    if (res && res.success && res.data) {
      s041InfoData.value = res.data
      const rec = res.data.EXISTING_RECORD
      s041Record.value = rec

      formS041.NOPEN = String(nopen)
      formS041.NORM = String(res.data.NORM || authStore.userNorm || '')

      if (rec) {
        formS041.PEMBERI_PERSETUJUAN = rec.PEMBERI_PERSETUJUAN || 1
        formS041.PENANGGUNG_JAWAB_ID = rec.PENANGGUNG_JAWAB_ID || null
        formS041.NAMA_PENANDATANGAN = rec.NAMA_PENANDATANGAN || res.data.NAMA_PASIEN || ''
        formS041.UMUR_PENANDATANGAN = rec.UMUR_PENANDATANGAN || hitungUmur(res.data.TGL_LAHIR_PASIEN)
        formS041.ALAMAT_PENANDATANGAN = rec.ALAMAT_PENANDATANGAN || res.data.ALAMAT_PASIEN || ''
        formS041.HUBUNGAN_PENANDATANGAN = rec.HUBUNGAN_PENANDATANGAN || 'Pasien Sendiri'
        formS041.HAK_KELAS = rec.HAK_KELAS || res.data.HAK_KELAS_DEFAULT || 'Kelas 2'
        formS041.NAIK_KE_KELAS = rec.NAIK_KE_KELAS || 'Kelas 1'
        formS041.SETUJU_SELISIH_BIAYA = rec.SETUJU_SELISIH_BIAYA ?? 1
        formS041.SETUJU_TARIF_MANDIRI = rec.SETUJU_TARIF_MANDIRI ?? 1
        formS041.SETUJU_ASURANSI_LAIN = rec.SETUJU_ASURANSI_LAIN ?? 1
        formS041.TTD_PASIEN_BASE64 = rec.TTD_PASIEN_BASE64 || ''
        formS041.SETUJU_PERNYATAAN = (rec.STATUS === 1 || rec.TTD_PASIEN_BASE64) ? 1 : 0
        formS041.SAKSI_NAMA = rec.SAKSI_NAMA || ''
        formS041.TTD_SAKSI_BASE64 = rec.TTD_SAKSI_BASE64 || ''
      } else {
        formS041.PEMBERI_PERSETUJUAN = 1
        formS041.PENANGGUNG_JAWAB_ID = null
        formS041.NAMA_PENANDATANGAN = res.data.NAMA_PASIEN || ''
        formS041.UMUR_PENANDATANGAN = hitungUmur(res.data.TGL_LAHIR_PASIEN)
        formS041.ALAMAT_PENANDATANGAN = res.data.ALAMAT_PASIEN || ''
        formS041.HUBUNGAN_PENANDATANGAN = 'Pasien Sendiri'
        formS041.HAK_KELAS = res.data.HAK_KELAS_DEFAULT || 'Kelas 2'
        formS041.NAIK_KE_KELAS = 'Kelas 1'
        formS041.TTD_PASIEN_BASE64 = ''
        formS041.SETUJU_PERNYATAAN = 0
        formS041.SAKSI_NAMA = ''
        formS041.TTD_SAKSI_BASE64 = ''
      }

      await nextTick()
      if (signaturePadS041Ref.value && formS041.TTD_PASIEN_BASE64) {
        signaturePadS041Ref.value.loadFromDataURL(
          formS041.TTD_PASIEN_BASE64,
          isS041ReadOnly.value
        )
      }
      if (signaturePadS041SaksiRef.value && formS041.TTD_SAKSI_BASE64) {
        signaturePadS041SaksiRef.value.loadFromDataURL(
          formS041.TTD_SAKSI_BASE64,
          isS041ReadOnly.value
        )
      }
    } else {
      alertMessage.value = res?.message || 'Gagal memuat formulir selisih biaya.'
      alertType.value = 'error'
    }
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Terjadi kesalahan saat memuat formulir selisih biaya.'
    alertMessage.value = msg
    alertType.value = 'error'
  } finally {
    loadingDetail.value = false
  }
}

// 5. Muat template klausul dari backend
const loadTemplateData = async (kode) => {
  try {
    const res = await consentService.getTemplate(kode)
    if (res && res.success && res.data) {
      if (typeof res.data.content_json === 'string') {
        try {
          activeTemplate.value = JSON.parse(res.data.content_json)
        } catch {
          activeTemplate.value = null
        }
      } else if (res.data.content_json && typeof res.data.content_json === 'object') {
        activeTemplate.value = res.data.content_json
      }
    }
  } catch {
    activeTemplate.value = null
  }
}

// 6. Simpan General Consent (S02)
const submitConsent = async () => {
  if (!form.TTD_PASIEN_BASE64 && signaturePadRef.value) {
    form.TTD_PASIEN_BASE64 = signaturePadRef.value.toDataURL()
  }

  if (!form.TTD_SAKSI_BASE64 && signaturePadSaksiRef.value) {
    form.TTD_SAKSI_BASE64 = signaturePadSaksiRef.value.toDataURL() || ''
  }

  if (!form.SETUJU_PERNYATAAN) {
    alertMessage.value = 'Harap centang pernyataan bahwa Anda telah membaca dan memahami seluruh isi persetujuan umum di atas.'
    alertType.value = 'error'
    document.getElementById('pernyataan-setuju-box')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }

  if (!form.TTD_PASIEN_BASE64) {
    alertMessage.value = 'Silakan bubuhkan tanda tangan pada kotak kanvas tanda tangan elektronik.'
    alertType.value = 'error'
    return
  }

  if (form.IS_WALI === 1 && (!form.NAMA_PENANGGUNG_JAWAB.trim() || !form.HUBUNGAN.trim())) {
    alertMessage.value = 'Nama lengkap penanggung jawab dan hubungan wajib diisi jika persetujuan diwakilkan.'
    alertType.value = 'error'
    return
  }

  saving.value = true
  alertMessage.value = ''

  try {
    const payload = {
      NOPEN: String(form.NOPEN),
      NORM: String(form.NORM || patientData.value?.NORM || authStore.userNorm || ''),
      JENIS_PELAYANAN: form.JENIS_PELAYANAN,
      TEMPLATE_KODE: form.TEMPLATE_KODE,
      PEMBERI_PERSETUJUAN: form.IS_WALI === 1 ? 2 : 1,
      NAMA_PENANGGUNG_JAWAB: form.IS_WALI === 1 ? form.NAMA_PENANGGUNG_JAWAB : (patientData.value?.NAMA || ''),
      HUBUNGAN: form.IS_WALI === 1 ? form.HUBUNGAN : 'Diri Sendiri',
      NO_HP_PENANGGUNG_JAWAB: form.NO_HP_PENANGGUNG_JAWAB || '',
      ALAMAT_PENANGGUNG_JAWAB: form.ALAMAT_PENANGGUNG_JAWAB || '',
      KELUARGA_DIBERI_INFORMASI: form.KELUARGA_DIBERI_INFORMASI || '',
      SETUJU_PERNYATAAN: form.SETUJU_PERNYATAAN,
      SETUJU_PELEPASAN_INFORMASI: 1,
      SETUJU_HAK_KEWAJIBAN: 1,
      SETUJU_RAWAT_INAP_UMUM: 1,
      SETUJU_ATURAN_RS: 1,
      PRIVASI_KHUSUS: form.PRIVASI_KHUSUS || '',
      TTD_PASIEN_BASE64: form.TTD_PASIEN_BASE64,
      SAKSI_NAMA: form.SAKSI_NAMA || '',
      SAKSI_HUBUNGAN: form.SAKSI_HUBUNGAN || '',
      TTD_SAKSI_BASE64: form.TTD_SAKSI_BASE64 || '',
      LOKASI_KOORDINAT: form.LOKASI_KOORDINAT || '-7.740337, 109.995818'
    }

    const res = await consentService.saveDraft(payload)
    if (res && res.success) {
      alertMessage.value = 'Persetujuan (e-Consent) berhasil disimpan dan dikirimkan ke petugas loket untuk diverifikasi.'
      alertType.value = 'success'
      await loadDetailConsent(form.NOPEN)
    } else {
      alertMessage.value = res?.message || 'Gagal menyimpan persetujuan.'
      alertType.value = 'error'
    }
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Terjadi kesalahan jaringan.'
    alertMessage.value = 'Gagal menyimpan: ' + msg
    alertType.value = 'error'
  } finally {
    saving.value = false
  }
}

// 7. Simpan Formulir Persetujuan Selisih Biaya (S04.1)
const submitSelisihBiaya = async () => {
  if (!formS041.TTD_PASIEN_BASE64 && signaturePadS041Ref.value) {
    formS041.TTD_PASIEN_BASE64 = signaturePadS041Ref.value.toDataURL()
  }

  if (!formS041.TTD_SAKSI_BASE64 && signaturePadS041SaksiRef.value) {
    formS041.TTD_SAKSI_BASE64 = signaturePadS041SaksiRef.value.toDataURL() || ''
  }

  if (!formS041.SETUJU_PERNYATAAN) {
    alertMessage.value = 'Harap centang pernyataan persetujuan selisih biaya terlebih dahulu.'
    alertType.value = 'error'
    document.getElementById('pernyataan-setuju-s041-box')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }

  if (!formS041.TTD_PASIEN_BASE64) {
    alertMessage.value = 'Silakan bubuhkan tanda tangan pada kotak kanvas tanda tangan elektronik.'
    alertType.value = 'error'
    return
  }

  if (!formS041.NAMA_PENANDATANGAN.trim()) {
    alertMessage.value = 'Nama penandatangan wajib diisi.'
    alertType.value = 'error'
    return
  }

  saving.value = true
  alertMessage.value = ''

  try {
    const payload = {
      NOPEN: String(formS041.NOPEN),
      NORM: String(formS041.NORM),
      PEMBERI_PERSETUJUAN: Number(formS041.PEMBERI_PERSETUJUAN),
      PENANGGUNG_JAWAB_ID: formS041.PENANGGUNG_JAWAB_ID,
      NAMA_PENANDATANGAN: formS041.NAMA_PENANDATANGAN.trim(),
      UMUR_PENANDATANGAN: Number(formS041.UMUR_PENANDATANGAN) || 0,
      ALAMAT_PENANDATANGAN: formS041.ALAMAT_PENANDATANGAN.trim(),
      HUBUNGAN_PENANDATANGAN: formS041.HUBUNGAN_PENANDATANGAN.trim(),
      HAK_KELAS: formS041.HAK_KELAS,
      NAIK_KE_KELAS: formS041.NAIK_KE_KELAS,
      SETUJU_SELISIH_BIAYA: 1,
      SETUJU_TARIF_MANDIRI: 1,
      SETUJU_ASURANSI_LAIN: 1,
      TTD_PASIEN_BASE64: formS041.TTD_PASIEN_BASE64,
      SAKSI_NAMA: formS041.SAKSI_NAMA || '',
      TTD_SAKSI_BASE64: formS041.TTD_SAKSI_BASE64 || '',
      STATUS: 2, // Simpan Draft Pasien
      LOKASI_KOORDINAT: formS041.LOKASI_KOORDINAT || form.LOKASI_KOORDINAT || '-7.740337, 109.995818'
    }

    const res = await consentService.saveSelisihBiayaDraft(payload)
    if (res && res.success) {
      alertMessage.value = 'Formulir Selisih Biaya (S04.1) berhasil disimpan dan dikirimkan ke petugas TPPRI untuk diverifikasi.'
      alertType.value = 'success'
      await loadDetailS041(formS041.NOPEN)
    } else {
      alertMessage.value = res?.message || 'Gagal menyimpan formulir selisih biaya.'
      alertType.value = 'error'
    }
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Terjadi kesalahan jaringan.'
    alertMessage.value = 'Gagal menyimpan: ' + msg
    alertType.value = 'error'
  } finally {
    saving.value = false
  }
}

const refreshCurrentView = async () => {
  if (viewMode.value === 'form') {
    if (isS041Form.value && formS041.NOPEN) {
      await loadDetailS041(formS041.NOPEN)
    } else if (form.NOPEN) {
      await loadDetailConsent(form.NOPEN)
    }
  } else {
    await loadConsentList(true)
  }
}

// Inisialisasi Deteksi GPS Geolocation
const detectLocation = () => {
  if (typeof window !== 'undefined' && navigator?.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6)
        const lng = pos.coords.longitude.toFixed(6)
        const acc = Math.round(pos.coords.accuracy)
        const loc = `${lat}, ${lng} (±${acc}m)`
        form.LOKASI_KOORDINAT = loc
        formS041.LOKASI_KOORDINAT = loc
      },
      () => {
        // Fallback default RSUD R.A.A. Tjokronegoro
        form.LOKASI_KOORDINAT = '-7.740337, 109.995818'
        formS041.LOKASI_KOORDINAT = '-7.740337, 109.995818'
      },
      { timeout: 7000 }
    )
  }
}

onMounted(async () => {
  detectLocation()

  // Cek apakah ada query param ?nopen=... di URL
  const queryNopen = route.query.nopen ? String(route.query.nopen).trim() : ''
  const queryType = String(route.query.type || route.query.form || '').toLowerCase()

  if (queryNopen) {
    if (queryType === 'selisih-biaya' || queryType === 's041') {
      await openConsentForm({ NOPEN: queryNopen, KODE_FORM: 'S04.1' })
    } else {
      await openConsentForm(queryNopen)
    }
  } else {
    viewMode.value = 'list'
    await loadConsentList(true)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.25s ease-out forwards;
}
</style>
