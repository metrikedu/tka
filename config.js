(function (global) {
  'use strict';

  const CHECKOUT_URLS = {
    smp: 'https://lynk.id/metrik',
    sd: 'https://lynk.id/metrik'
  };

  const JENJANG_META = {
    smp: {
      code: 'SMP',
      param: 'smp',
      label: 'SMP/MTs',
      appTitle: 'Metrik — TKA Offline Suite (SMP/MTs)',
      eyebrow: 'Simulasi TKA SMP/MTs · 100% Offline',
      heroTitle: 'Try-Out TKA SMP/MTs Resmi (4 Opsi A–D & 3 Variasi Soal)',
      heroDesc:
        'Selaras kerangka asesmen Pusmendik Kemendikdasmen untuk Matematika & Bahasa Indonesia SMP/MTs. Jawaban tersimpan otomatis tiap 5 detik, dilengkapi timer, CBT split-pane, profil elemen resmi, pembahasan lengkap, dan rekap hasil belajar.',
      ctaTitle: 'Siap Latihan Paket Penuh 30 Soal SMP/MTs?',
      ctaDesc:
        'Coba 2 paket Demo gratis di atas, lalu buka akses penuh paket lengkap (30 soal per mapel, rumus KaTeX tajam, diagram SVG, dan pembahasan detail) untuk diimpor langsung ke aplikasi offline ini.',
      ctaButton: 'Buka Akses Penuh',
      kelasPlaceholder: 'Contoh: IX A',
      kelasSuggestions: ['VII A', 'VII B', 'VIII A', 'VIII B', 'IX A', 'IX B', 'IX C'],
      demoPackages: [
        { url: './data/demo-mtk-smp.json?v=5.6', package_id: 'DEMO-MTK-SMP' },
        { url: './data/demo-bind-smp.json?v=5.6', package_id: 'DEMO-BIND-SMP' }
      ]
    },
    sd: {
      code: 'SD',
      param: 'sd',
      label: 'SD/MI',
      appTitle: 'Metrik — TKA Offline Suite (SD/MI)',
      eyebrow: 'Simulasi TKA SD/MI · 100% Offline',
      heroTitle: 'Try-Out TKA SD/MI Resmi (4 Opsi A–D & 3 Variasi Soal)',
      heroDesc:
        'Selaras kerangka asesmen Pusmendik Kemendikdasmen untuk Matematika & Bahasa Indonesia SD/MI. Jawaban tersimpan otomatis tiap 5 detik, dilengkapi timer, CBT split-pane, profil elemen resmi, pembahasan lengkap, dan rekap hasil belajar.',
      ctaTitle: 'Siap Latihan Paket Penuh 30 Soal SD/MI?',
      ctaDesc:
        'Coba 2 paket Demo gratis di atas, lalu buka akses penuh paket lengkap (30 soal per mapel, ilustrasi SVG jernih, rumus tajam, dan pembahasan ramah anak) untuk diimpor langsung ke aplikasi offline ini.',
      ctaButton: 'Buka Akses Penuh',
      kelasPlaceholder: 'Contoh: VI A',
      kelasSuggestions: ['V A', 'V B', 'VI A', 'VI B', 'VI C'],
      demoPackages: [
        { url: './data/demo-mtk-sd.json?v=5.6', package_id: 'DEMO-MTK-SD' },
        { url: './data/demo-bind-sd.json?v=5.6', package_id: 'DEMO-BIND-SD' }
      ]
    }
  };

  function normalizeJenjang(raw) {
    const s = String(raw || '').trim().toLowerCase();
    if (s === 'sd' || s === 'sd/mi' || s === 'mi') return 'sd';
    return 'smp';
  }

  function detectActiveJenjang() {
    try {
      const params = new URLSearchParams(global.location.search || '');
      if (params.has('jenjang')) {
        return normalizeJenjang(params.get('jenjang'));
      }
    } catch (_) {
      // ignore
    }
    return 'smp';
  }

  const activeJenjang = detectActiveJenjang();

  function getJenjangMeta(key) {
    const k = normalizeJenjang(key || activeJenjang);
    return JENJANG_META[k] || JENJANG_META.smp;
  }

  function getCheckoutUrl(key) {
    const k = normalizeJenjang(key || activeJenjang);
    return CHECKOUT_URLS[k] || CHECKOUT_URLS.smp;
  }

  function getAllDemoPackageUrls() {
    return [
      ...JENJANG_META.smp.demoPackages.map((d) => d.url),
      ...JENJANG_META.sd.demoPackages.map((d) => d.url)
    ];
  }

  function buildJenjangSwitchUrl(targetKey) {
    const k = normalizeJenjang(targetKey);
    try {
      const url = new URL(global.location.href);
      url.searchParams.set('jenjang', k);
      return url.pathname + url.search + url.hash;
    } catch (_) {
      return '?jenjang=' + k;
    }
  }

  global.TKAConfig = {
    BRAND_NAME: 'Metrik',
    PRODUCT_NAME: 'TKA Offline Suite',
    FULL_BRAND: 'Metrik — TKA Offline Suite',
    APP_VERSION: '5.8.1',
    SHOW_DEV_TOOLS: false,
    CHECKOUT_URLS,
    JENJANG_META,
    activeJenjang,
    normalizeJenjang,
    getJenjangMeta,
    getCheckoutUrl,
    getAllDemoPackageUrls,
    buildJenjangSwitchUrl
  };
})(window);
