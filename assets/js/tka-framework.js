(function (global) {
  'use strict';

  const OPTION_KEYS_STANDARD = ['A', 'B', 'C', 'D'];
  const BUILTIN_SEED_VERSION = '2026.5-v5.6-multijenjang-demo';

  const CATEGORY_PRESETS = [
    { value: 'Benar|Salah', labels: ['Benar', 'Salah'] },
    { value: 'Setuju|Tidak Setuju', labels: ['Setuju', 'Tidak Setuju'] },
    { value: 'Sesuai|Tidak Sesuai', labels: ['Sesuai', 'Tidak Sesuai'] },
    { value: 'Ya|Tidak', labels: ['Ya', 'Tidak'] }
  ];

  const LEVEL_KOGNITIF = [
    { code: 'L1', label: 'L1 - Pengetahuan & Pemahaman' },
    { code: 'L2', label: 'L2 - Aplikasi' },
    { code: 'L3', label: 'L3 - Penalaran' }
  ];

  const FRAMEWORKS = {
    SMP: {
      code: 'SMP',
      label: 'SMP/MTs',
      Matematika: {
        jenjang: 'SMP/MTs',
        elemen: [
          'Bilangan',
          'Aljabar',
          'Geometri dan Pengukuran',
          'Data dan Peluang'
        ],
        sub_elemen: {
          'Bilangan': ['Bilangan Real'],
          'Aljabar': [
            'Persamaan dan Pertidaksamaan Linier',
            'Bentuk Aljabar',
            'Fungsi',
            'Barisan dan Deret'
          ],
          'Geometri dan Pengukuran': [
            'Objek Geometri',
            'Transformasi Geometri',
            'Pengukuran'
          ],
          'Data dan Peluang': [
            'Data',
            'Peluang'
          ]
        },
        all_sub_elemen: [
          'Bilangan Real',
          'Persamaan dan Pertidaksamaan Linier',
          'Bentuk Aljabar',
          'Fungsi',
          'Barisan dan Deret',
          'Objek Geometri',
          'Transformasi Geometri',
          'Pengukuran',
          'Data',
          'Peluang'
        ],
        level_kognitif: LEVEL_KOGNITIF,
        jenis_teks: []
      },
      'Bahasa Indonesia': {
        jenjang: 'SMP/MTs',
        elemen: [
          'Pemahaman Tekstual',
          'Pemahaman Inferensial',
          'Evaluasi dan Apresiasi'
        ],
        sub_elemen: {
          'Pemahaman Tekstual': [
            'Mengidentifikasi penggunaan istilah dalam berbagai bidang',
            'Mengidentifikasi objek dan/atau latar berdasarkan kosakata yang digunakan dalam teks fiksi atau nonfiksi',
            'Mengidentifikasi informasi penting yang tersurat dalam teks',
            'Menyusun kerangka atau bagan berdasarkan bagian-bagian penting dalam teks'
          ],
          'Pemahaman Inferensial': [
            'Menyimpulkan ide pokok, gagasan pendukung, tokoh, peristiwa, latar, dan/atau nilai-nilai dalam dan/atau antarteks',
            'Menjelaskan kelogisan hubungan antarperistiwa, antargagasan, dan/atau antarinformasi dalam dan/atau antarteks',
            'Memprediksi peristiwa dalam teks',
            'Menjelaskan bahasa kias dan citraan yang digunakan dalam teks fiksi'
          ],
          'Evaluasi dan Apresiasi': [
            'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari',
            'Menilai kesesuaian dan/atau keakuratan unsur, kebahasaan, atau isi berdasarkan perbandingan informasi dalam dan/atau antarteks',
            'Menyimpulkan respons emosional terhadap unsur teks fiksi'
          ]
        },
        all_sub_elemen: [
          'Mengidentifikasi penggunaan istilah dalam berbagai bidang',
          'Mengidentifikasi objek dan/atau latar berdasarkan kosakata yang digunakan dalam teks fiksi atau nonfiksi',
          'Mengidentifikasi informasi penting yang tersurat dalam teks',
          'Menyusun kerangka atau bagan berdasarkan bagian-bagian penting dalam teks',
          'Menyimpulkan ide pokok, gagasan pendukung, tokoh, peristiwa, latar, dan/atau nilai-nilai dalam dan/atau antarteks',
          'Menjelaskan kelogisan hubungan antarperistiwa, antargagasan, dan/atau antarinformasi dalam dan/atau antarteks',
          'Memprediksi peristiwa dalam teks',
          'Menjelaskan bahasa kias dan citraan yang digunakan dalam teks fiksi',
          'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari',
          'Menilai kesesuaian dan/atau keakuratan unsur, kebahasaan, atau isi berdasarkan perbandingan informasi dalam dan/atau antarteks',
          'Menyimpulkan respons emosional terhadap unsur teks fiksi'
        ],
        level_kognitif: LEVEL_KOGNITIF,
        jenis_teks: [
          'Teks Informasi',
          'Teks Fiksi'
        ]
      }
    },
    SD: {
      code: 'SD',
      label: 'SD/MI',
      Matematika: {
        jenjang: 'SD/MI',
        elemen: [
          'Bilangan',
          'Geometri dan Pengukuran',
          'Data'
        ],
        sub_elemen: {
          'Bilangan': ['Bilangan Rasional'],
          'Geometri dan Pengukuran': [
            'Objek Geometri',
            'Pengukuran'
          ],
          'Data': ['Penyajian dan Penggunaan Data']
        },
        all_sub_elemen: [
          'Bilangan Rasional',
          'Objek Geometri',
          'Pengukuran',
          'Penyajian dan Penggunaan Data'
        ],
        level_kognitif: LEVEL_KOGNITIF,
        jenis_teks: []
      },
      'Bahasa Indonesia': {
        jenjang: 'SD/MI',
        elemen: [
          'Pemahaman Tekstual',
          'Pemahaman Inferensial',
          'Evaluasi dan Apresiasi'
        ],
        sub_elemen: {
          'Pemahaman Tekstual': [
            'Mengidentifikasi penggunaan kosakata umum dan khusus dalam berbagai bidang',
            'Mengidentifikasi objek berdasarkan kosakata yang digunakan dalam teks fiksi atau nonfiksi',
            'Menyusun kembali informasi dari teks dalam bentuk ikhtisar/bagan',
            'Mengidentifikasi informasi tersurat dalam teks'
          ],
          'Pemahaman Inferensial': [
            'Menyimpulkan ide pokok, gagasan pendukung, amanat, tokoh, peristiwa, dan/atau nilai-nilai dalam teks',
            'Menyimpulkan perubahan sederhana pada objek, karakter, dan/atau latar dalam teks fiksi atau nonfiksi',
            'Menjelaskan makna ungkapan yang digunakan dalam teks'
          ],
          'Evaluasi dan Apresiasi': [
            'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari berdasarkan pengalaman atau pengetahuan pribadi',
            'Menilai kesesuaian antarunsur dan/atau antarinformasi dalam teks',
            'Menyimpulkan respons emosional terhadap unsur teks fiksi'
          ]
        },
        all_sub_elemen: [
          'Mengidentifikasi penggunaan kosakata umum dan khusus dalam berbagai bidang',
          'Mengidentifikasi objek berdasarkan kosakata yang digunakan dalam teks fiksi atau nonfiksi',
          'Menyusun kembali informasi dari teks dalam bentuk ikhtisar/bagan',
          'Mengidentifikasi informasi tersurat dalam teks',
          'Menyimpulkan ide pokok, gagasan pendukung, amanat, tokoh, peristiwa, dan/atau nilai-nilai dalam teks',
          'Menyimpulkan perubahan sederhana pada objek, karakter, dan/atau latar dalam teks fiksi atau nonfiksi',
          'Menjelaskan makna ungkapan yang digunakan dalam teks',
          'Menilai relevansi peristiwa dalam teks dengan kehidupan sehari-hari berdasarkan pengalaman atau pengetahuan pribadi',
          'Menilai kesesuaian antarunsur dan/atau antarinformasi dalam teks',
          'Menyimpulkan respons emosional terhadap unsur teks fiksi'
        ],
        level_kognitif: LEVEL_KOGNITIF,
        jenis_teks: [
          'Teks Informasi',
          'Teks Fiksi'
        ]
      }
    }
  };

  function normalizeJenjangCode(raw) {
    const s = String(raw || '').trim().toUpperCase();
    if (s === 'SD' || s === 'SD/MI' || s === 'MI') return 'SD';
    return 'SMP';
  }

  function getFrameworkByJenjang(jenjang) {
    const code = normalizeJenjangCode(jenjang);
    return FRAMEWORKS[code] || FRAMEWORKS.SMP;
  }

  function getTaxonomyByMapel(mapel, jenjang) {
    const m = String(mapel || '').toLowerCase();
    const fw = getFrameworkByJenjang(jenjang);
    if (m.includes('indonesia')) {
      return { key: 'Bahasa Indonesia', jenjang: fw.code, data: fw['Bahasa Indonesia'] };
    }
    if (m.includes('matematika') || m.includes('mtk')) {
      return { key: 'Matematika', jenjang: fw.code, data: fw.Matematika };
    }
    return null;
  }

  function normalizeLevelCode(val) {
    const s = String(val || '').trim().toUpperCase();
    if (s.startsWith('L1')) return 'L1';
    if (s.startsWith('L2')) return 'L2';
    if (s.startsWith('L3')) return 'L3';
    return s || 'L2';
  }

  function getLevelLabel(code) {
    const norm = normalizeLevelCode(code);
    const match = LEVEL_KOGNITIF.find((l) => l.code === norm);
    return match ? match.label : norm;
  }

  global.TKAFramework = {
    OPTION_KEYS_SMP: OPTION_KEYS_STANDARD,
    OPTION_KEYS_STANDARD,
    BUILTIN_SEED_VERSION,
    CATEGORY_PRESETS,
    FRAMEWORKS,
    TAXONOMY: FRAMEWORKS.SMP,
    normalizeJenjangCode,
    getFrameworkByJenjang,
    getTaxonomyByMapel,
    normalizeLevelCode,
    getLevelLabel
  };
})(window);
