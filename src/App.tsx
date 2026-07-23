import { useState, useEffect } from 'react'

const navItems = [
  {
    label: 'Profile Desa',
    children: ['Tentang Kami', 'Visi Misi', 'Sejarah Desa', 'Geografis Desa', 'Demografi Desa'],
  },
  {
    label: 'Pemerintahan',
    children: ['Struktur Organisasi', 'Perangkat Desa', 'Lembaga Desa'],
  },
  { label: 'Layanan', children: [] },
  {
    label: 'Informasi',
    children: ['Berita', 'Pengumuman', 'Agenda Kegiatan', 'Galeri', 'APB Desa'],
  },
  { label: 'Potensi Desa', children: [] },
  { label: 'Produk Hukum', children: [] },
]

const stats = [
  { value: '4.821', label: 'Jumlah Penduduk', unit: 'jiwa', icon: '👥' },
  { value: '342', label: 'Luas Wilayah', unit: 'Ha', icon: '🗺️' },
  { value: '1.240', label: 'Kepala Keluarga', unit: 'KK', icon: '🏠' },
  { value: '12 / 6', label: 'RT / RW', unit: 'unit', icon: '📍' },
]

const services = [
  {
    title: 'Surat Keterangan',
    desc: 'Permohonan surat keterangan domisili, usaha, dan lainnya',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
  },
  {
    title: 'Administrasi KTP',
    desc: 'Pengurusan KTP, KK, dan dokumen kependudukan lainnya',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
      </svg>
    ),
  },
  {
    title: 'Bantuan Sosial',
    desc: 'Informasi dan pendaftaran program bantuan sosial desa',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
]

const newsData = [
  {
    category: 'Berita',
    date: '18 Juli 2026',
    title: 'Musyawarah Desa Pembangunan Jalan Lingkungan RT 05 Selesai Dilaksanakan',
    excerpt: 'Warga Desa Cibuniwangi mengadakan musyawarah untuk menyepakati rencana pembangunan jalan lingkungan sepanjang 500 meter di wilayah RT 05.',
    image: 'https://images.unsplash.com/photo-1542897643-cfccd88c7127?w=600&h=400&fit=crop&auto=format',
  },
  {
    category: 'Pengumuman',
    date: '15 Juli 2026',
    title: 'Jadwal Posyandu Balita dan Lansia Bulan Juli 2026',
    excerpt: 'Dinas Kesehatan bersama Puskesmas Banjarharjo mengadakan posyandu rutin untuk balita dan lansia setiap Rabu minggu pertama.',
    image: 'https://images.unsplash.com/photo-1558005530-a7958896ec60?w=600&h=400&fit=crop&auto=format',
  },
]

// Data Konten Lengkap untuk Semua Sub-Menu & Menu Utama
const modalPageContent: Record<string, { title: string; subtitle: string; content: React.ReactNode }> = {
  // --- Profile Desa ---
  'Tentang Kami': {
    title: 'Tentang Desa Cibuniwangi',
    subtitle: 'Mengenal Lebih Dekat Desa Cibuniwangi, Kecamatan Banjarharjo',
    content: (
      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <p>
          Desa Cibuniwangi merupakan salah satu desa yang terletak di wilayah Kecamatan Banjarharjo, Kabupaten Brebes, Provinsi Jawa Tengah. Desa ini dikenal memiliki bentang alam yang asri serta kearifan lokal masyarakat yang masih terjaga dengan harmonis.
        </p>
        <p>
          Pemerintah Desa Cibuniwangi berkomitmen memberikan pelayanan publik yang ramah, cepat, akuntabel, serta mendorong digitalisasi tata kelola administrasi desa menuju desa yang mandiri dan sejahtera.
        </p>
      </div>
    ),
  },
  'Visi Misi': {
    title: 'Visi & Misi Desa',
    subtitle: 'Arah dan Komitmen Pembangunan Desa Cibuniwangi',
    content: (
      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <div className="p-4 bg-blue-50 border-l-4 border-[#2666D5] rounded-r-lg">
          <h4 className="font-bold text-slate-800 text-base mb-1">VISI</h4>
          <p className="italic text-slate-700">"Terwujudnya Desa Cibuniwangi yang Mandiri, Sejahtera, Transparan, dan Berdaya Saing Berbasis Pertanian dan Kearifan Lokal."</p>
        </div>
        <div>
          <h4 className="font-bold text-slate-800 text-base mb-2">MISI</h4>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Meningkatkan kualitas tata kelola pemerintahan desa yang bersih dan transparan.</li>
            <li>Mengembangkan potensi pertanian dan UMKM masyarakat desa.</li>
            <li>Meningkatkan kualitas infrastruktur dan sarana prasarana publik.</li>
            <li>Memperkuat nilai-nilai keagamaan, sosial, dan kebudayaan lokal.</li>
          </ul>
        </div>
      </div>
    ),
  },
  'Sejarah Desa': {
    title: 'Sejarah Desa Cibuniwangi',
    subtitle: 'Asal Usul, Silsilah Kepemimpinan, dan Perkembangan Desa',
    content: (
      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <p>
          Desa Cibuniwangi berdiri sejak tahun <strong>1840</strong>. Nama <strong>Cibuniwangi</strong> berasal dari gabungan kata bahasa Sunda/Jawa lokal, di mana <em>Ci</em> berarti Air, <em>Buni</em> berarti Tersembunyi/Rindang, dan <em>Wangi</em> berarti Harum. Secara turun-temurun, nama ini melambangkan sumber air jernih yang memberikan kehidupan dan ketenteraman bagi para pemukim awal.
        </p>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2 text-[#2666D5]">
            📜 Silsilah Kepemimpinan Kuwu Desa Cibuniwangi
          </h4>
          <ol className="list-decimal pl-5 space-y-1 text-xs text-slate-700">
            <li><strong>H. Ambari</strong> <span className="text-slate-400">(Kuwu Pertama)</span></li>
            <li><strong>Samsudin</strong></li>
            <li><strong>Pa Rohman</strong></li>
            <li><strong>Rukada</strong></li>
            <li><strong>Mukson</strong></li>
            <li><strong>Tadam</strong></li>
            <li><strong>Rahoman</strong></li>
            <li><strong>Warhoni</strong> <span className="text-emerald-600 font-semibold">(Kuwu Saat Ini)</span></li>
          </ol>
        </div>

        <p>
          Sejak berdirinya hingga saat ini, Desa Cibuniwangi terus berkembang menjadi salah satu pusat pertanian produktif di Kecamatan Banjarharjo dengan nilai kebersamaan dan gotong royong masyarakat yang sangat kuat.
        </p>
      </div>
    ),
  },
  'Geografis Desa': {
    title: 'Geografis Desa Cibuniwangi',
    subtitle: 'Batas Wilayah dan Kondisi Topografi',
    content: (
      <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
        <p>Desa Cibuniwangi memiliki wilayah seluas <strong>182 Hektar</strong> dengan bentang alam didominasi oleh dataran produktif dan perbukitan hijau.</p>
        <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <div><strong>Utara:</strong> Desa Sarireja dan Desa Cimunding</div>
          <div><strong>Selatan:</strong> Desa Cihaur</div>
          <div><strong>Timur:</strong> Desa Ciawi dan Desa Cimunding</div>
          <div><strong>Barat:</strong> Kebun Jero / Kali Sero</div>
        </div>
      </div>
    ),
  },
  'Demografi Desa': {
    title: 'Demografi & Kependudukan',
    subtitle: 'Statistik Komposisi Penduduk Desa Cibuniwangi',
    content: (
      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <p>Berdasarkan pemutakhiran data kependudukan terbaru, Desa Cibuniwangi dihuni oleh:</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
            <div className="text-xl font-bold text-[#2666D5]">4.111</div>
            <div className="text-xs text-slate-500">Total Penduduk</div>
          </div>
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
            <div className="text-xl font-bold text-emerald-600">1.504</div>
            <div className="text-xs text-slate-500">Kepala Keluarga</div>
          </div>
          <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
            <div className="text-xl font-bold text-amber-600">15</div>
            <div className="text-xs text-slate-500">Jumlah RT</div>
          </div>
          <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg">
            <div className="text-xl font-bold text-purple-600">4</div>
            <div className="text-xs text-slate-500">Jumlah RW</div>
          </div>
        </div>
      </div>
    ),
  },

  // --- Pemerintahan ---
  'Struktur Organisasi': {
    title: 'Struktur Organisasi Desa',
    subtitle: 'Bagan SOTK Pemerintah Desa Cibuniwangi',
    content: (
      <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
        <p>Susunan Organisasi dan Tata Kerja (SOTK) Pemerintah Desa Cibuniwangi terdiri dari:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Kepala Desa:</strong> Pembina Utama Penyelenggaraan Pemerintahan Desa.</li>
          <li><strong>Sekretariat Desa:</strong> Dipimpin oleh Sekretaris Desa dibantu Kaur Keuangan dan Kaur Umum & Perencanaan.</li>
          <li><strong>Pelaksana Teknis:</strong> Kasi Pemerintahan, Kasi Kesejahteraan, dan Kasi Pelayanan.</li>
          <li><strong>Pelaksana Kewilayahan:</strong> Kepala Dusun / Ketua RW dan RT.</li>
        </ul>
      </div>
    ),
  },
  'Perangkat Desa': {
    title: 'Daftar Perangkat Desa',
    subtitle: 'Tim Kerja Pelayan Masyarakat Desa Cibuniwangi',
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 border border-slate-200 rounded-lg bg-slate-50">
          <div className="font-bold text-slate-800">Kepala Desa</div>
          <div className="text-slate-500">Ahmad Mubarok, S.IP</div>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg bg-slate-50">
          <div className="font-bold text-slate-800">Sekretaris Desa</div>
          <div className="text-slate-500">Siti Rahmawati, S.E.</div>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg bg-slate-50">
          <div className="font-bold text-slate-800">Kaur Keuangan</div>
          <div className="text-slate-500">Budi Santoso</div>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg bg-slate-50">
          <div className="font-bold text-slate-800">Kasi Pelayanan</div>
          <div className="text-slate-500">Dewi Lestari</div>
        </div>
      </div>
    ),
  },
  'Lembaga Desa': {
    title: 'Lembaga Kemasyarakatan Desa',
    subtitle: 'Mitra Kerja Pemerintah Desa Cibuniwangi',
    content: (
      <div className="space-y-2 text-xs text-slate-600">
        <div className="p-3 bg-blue-50 rounded-lg"><strong>BPD</strong> (Badan Permusyawaratan Desa) - Pengawasan dan aspirasi warga</div>
        <div className="p-3 bg-emerald-50 rounded-lg"><strong>LPMD</strong> (Lembaga Pemberdayaan Masyarakat Desa) - Pembangunan partisipatif</div>
        <div className="p-3 bg-pink-50 rounded-lg"><strong>PKK</strong> - Pemberdayaan Kesejahteraan Keluarga</div>
        <div className="p-3 bg-amber-50 rounded-lg"><strong>Karang Taruna</strong> - Wadah kepemudaan & kreativitas</div>
      </div>
    ),
  },

  // --- Informasi (Sesuai Gambar) ---
  'Berita': {
    title: 'Berita & Kabar Desa',
    subtitle: 'Informasi Kegiatan dan Perkembangan Seputar Desa Cibuniwangi',
    content: (
      <div className="space-y-4">
        {newsData.map((item, idx) => (
          <div key={idx} className="p-3 border border-slate-200 rounded-xl flex gap-3 items-center">
            <img src={item.image} alt={item.title} className="w-20 h-16 object-cover rounded-lg flex-shrink-0" />
            <div>
              <span className="text-[10px] font-bold text-[#2666D5] uppercase">{item.category}</span>
              <h4 className="font-bold text-slate-800 text-xs leading-snug">{item.title}</h4>
              <span className="text-[10px] text-slate-400">📅 {item.date}</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  'Pengumuman': {
    title: 'Pengumuman Resmi',
    subtitle: 'Informasi Penting dan Edaran bagi Seluruh Warga Desa',
    content: (
      <div className="space-y-3 text-xs">
        <div className="p-3 border-l-4 border-amber-500 bg-amber-50 rounded-r-lg">
          <span className="font-bold text-slate-800">📢 Pelaksanaan Musrenbangdes 2027</span>
          <p className="text-slate-600 mt-1">Musyawarah Perencanaan Pembangunan Desa akan dilaksanakan pada tanggal 28 Juli 2026 di Aula Desa.</p>
        </div>
        <div className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
          <span className="font-bold text-slate-800">📢 Pelayanan KTP & Administrasi Kependudukan</span>
          <p className="text-slate-600 mt-1">Pelayanan di Balai Desa buka setiap hari Senin-Jumat pukul 08.00–14.00 WIB.</p>
        </div>
      </div>
    ),
  },
  'Agenda Kegiatan': {
    title: 'Agenda & Jadwal Desa',
    subtitle: 'Jadwal Kegiatan Kemasyarakatan Bulan Ini',
    content: (
      <div className="space-y-3 text-xs">
        {[
          { 
            tgl: 'RUTIN', 
            title: 'Jamiyahan Subuh Keliling Berjamaah', 
            jam: '04.15 WIB – Selesai', 
            tempat: 'Masjid & Mushola se-Desa' 
          },
          { 
            tgl: 'TGL 14', 
            title: 'Santunan Anak Yatim', 
            jam: '09.00 WIB – Selesai', 
            tempat: 'Balai Desa Cibuniwangi' 
          },
          { 
            tgl: 'BULANAN', 
            title: 'Posyandu Balita & Lansia Rutin', 
            jam: '08.00 – 11.00 WIB', 
            tempat: 'Posyandu RT / RW Desa' 
          },
          { 
            tgl: 'PROSES', 
            title: 'Pembangunan & Pengaspalan Jalan Desa', 
            jam: '08.00 – 16.00 WIB', 
            tempat: 'Jalan Lingkungan & Akses Wilayah Desa Cibuniwangi' 
          },
        ].map((ag, i) => (
          <div key={i} className="flex gap-3 items-center p-3 bg-slate-50 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
            <div className="bg-[#2666D5] text-white font-bold text-[10px] p-2 rounded text-center min-w-[65px] flex-shrink-0">
              {ag.tgl}
            </div>
            <div>
              <div className="font-bold text-slate-800 text-sm">{ag.title}</div>
              <div className="text-slate-500 mt-0.5">📍 {ag.tempat} · 🕐 {ag.jam}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  'Galeri': {
    title: 'Galeri Foto Kegiatan',
    subtitle: 'Dokumentasi Momen dan Pembangunan Desa Cibuniwangi',
    content: (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {[
          'https://images.unsplash.com/photo-1542897643-cfccd88c7127?w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1558005530-a7958896ec60?w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1523539693385-e5e891eb4465?w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1520052203542-d3095f1b6cf0?w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1680239179048-f7bbf6cd19ff?w=400&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&auto=format&fit=crop'
        ].map((url, idx) => (
          <img key={idx} src={url} alt="Galeri Desa" className="w-full h-24 object-cover rounded-lg border border-slate-200 hover:opacity-90 transition-opacity" />
        ))}
      </div>
    ),
  },
  'APB Desa': {
    title: 'Transparansi APB Desa 2026',
    subtitle: 'Laporan Anggaran Pendapatan dan Belanja Desa',
    content: (
      <div className="space-y-3 text-xs">
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Total Pendapatan Desa:</span>
          <span className="font-bold text-emerald-700">Rp 1.285.000.000</span>
        </div>
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Total Belanja Desa:</span>
          <span className="font-bold text-blue-700">Rp 1.195.000.000</span>
        </div>
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex justify-between">
          <span className="font-semibold text-slate-700">Dana Desa (DD):</span>
          <span className="font-bold text-amber-700">Rp 785.000.000</span>
        </div>
      </div>
    ),
  },

  // --- Menu Utama Lainnya ---
  'Layanan': {
    title: 'Portal Layanan Publik',
    subtitle: 'Layanan Mandiri Administrasi Surat Keterangan & Kependudukan',
    content: (
      <div className="space-y-3 text-xs text-slate-600">
        <p>Pilih jenis layanan administrasi yang ingin Anda ajukan secara online:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 font-semibold text-slate-800 hover:border-blue-400 cursor-pointer">📄 Surat Keterangan Domisili</div>
          <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 font-semibold text-slate-800 hover:border-blue-400 cursor-pointer">🏪 Surat Keterangan Usaha (SKU)</div>
          <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 font-semibold text-slate-800 hover:border-blue-400 cursor-pointer">🪪 Pengurusan KTP & KK Baru</div>
          <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 font-semibold text-slate-800 hover:border-blue-400 cursor-pointer">💬 Layanan Aspirasi & Pengaduan</div>
        </div>
      </div>
    ),
  },
  'Potensi Desa': {
    title: 'Potensi & Unggulan Desa',
    subtitle: 'Sektor Utama Penggerak Ekonomi Masyarakat Desa Cibuniwangi',
    content: (
      <div className="space-y-3 text-xs text-slate-600">
        <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
          <strong className="text-emerald-800">🌾 Pertanian & Matapencaharian Utama:</strong> Sektor pertanian menjadi penopang utama ekonomi desa. Selain itu, banyak warga yang berpotensi di bidang ketenagakerjaan dan merantau (teknisi PLN/instalasi kabel, Kalimantan, Sulawesi, hingga Luar Negeri).
        </div>
        
        <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
          <strong className="text-blue-800">🏊 Wisata & Rekreasi Lokal:</strong> Terdapat wahana rekreasi kolam renang milik warga setempat/pribadi yang menjadi sarana hiburan keluarga bagi masyarakat sekitar.
        </div>

        <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
          <strong className="text-amber-800">🧺 UMKM, Kerajinan & Kuliner Olahan:</strong> Industri rumahan warga mencakup kerajinan tangan rajut, serta aneka produk olahan makanan khas lokal seperti opak, rempeyek, rengginang, tahu, tempe, dan kue-kuean.
        </div>
      </div>
    ),
  },
  'Produk Hukum': {
    title: 'Produk Hukum Desa',
    subtitle: 'Peraturan Desa & Keputusan Kepala Desa Cibuniwangi',
    content: (
      <div className="space-y-2 text-xs">
        <div className="p-3 border border-slate-200 rounded-lg flex justify-between items-center">
          <span><strong>Perdes No. 02/2026:</strong> Anggaran Pendapatan & Belanja Desa</span>
          <span className="text-[#2666D5] font-semibold cursor-pointer">Download PDF</span>
        </div>
        <div className="p-3 border border-slate-200 rounded-lg flex justify-between items-center">
          <span><strong>Perdes No. 01/2026:</strong> Rencana Kerja Pemerintah Desa (RKPDes)</span>
          <span className="text-[#2666D5] font-semibold cursor-pointer">Download PDF</span>
        </div>
      </div>
    ),
  },
}

function ChevronDown() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState('Beranda')
  
  // State untuk kontrol Modal Halaman yang Sedang Dibuka
  const [activeModalPage, setActiveModalPage] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMenuClick = (menuLabel: string) => {
    setActiveSection(menuLabel)
    setActiveModalPage(menuLabel)
    setMobileOpen(false)
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#1e293b] overflow-x-hidden font-sans">

      {/* ── Top Bar ── */}
      <div className="bg-[#2666D5] py-2 px-4 md:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs font-medium gap-1">
          <span>Kecamatan Banjarharjo · Kabupaten Brebes · Jawa Tengah</span>
          <div className="flex gap-4 items-center">
            <span>📞 (0283) 123-4567</span>
            <span>✉ pemdescibuniwangi01@gmail.com</span>
          </div>
        </div>
      </div>

      {/* ── Navbar ── */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 bg-white ${
          scrolled ? 'shadow-md py-1' : 'border-b border-slate-200 py-2'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between h-16">

          {/* Logo */}
          <div 
            onClick={() => { setActiveSection('Beranda'); setActiveModalPage(null) }} 
            className="flex items-center gap-3 flex-shrink-0 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#EAB308] to-[#CA8A04] flex items-center justify-center font-bold text-lg text-white shadow-sm">
              C
            </div>
            <div>
              <div className="font-bold text-sm md:text-base text-[#1E3A8A] tracking-wide leading-tight">
                DESA CIBUNIWANGI
              </div>
              <div className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                KEC. BANJARHARJO · BREBES
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                <button
                  onClick={() => {
                    setActiveSection(item.label)
                    if (item.children.length === 0) setActiveModalPage(item.label)
                  }}
                  className={`flex items-center gap-1 px-3 py-2 font-medium text-xs md:text-sm rounded-md transition-all cursor-pointer ${
                    activeSection === item.label
                      ? 'text-[#2666D5] font-semibold'
                      : 'text-slate-600 hover:text-[#2666D5]'
                  }`}
                >
                  {item.label}
                  {item.children.length > 0 && <ChevronDown />}
                </button>

                {/* Dropdown Menu untuk Sub-Items */}
                {item.children.length > 0 && (
                  <div className="absolute top-full left-0 min-w-[200px] hidden group-hover:block bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xl py-1 mt-1 z-50">
                    {item.children.map((child) => (
                      <button
                        key={child}
                        onClick={() => handleMenuClick(child)}
                        className="w-full text-left px-4 py-2 text-xs md:text-sm text-slate-700 hover:bg-blue-50 hover:text-[#2666D5] font-medium transition-all cursor-pointer"
                      >
                        {child}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => handleMenuClick('Layanan')}
            className="hidden lg:block px-5 py-2.5 bg-[#2666D5] hover:bg-blue-700 rounded-lg font-semibold text-xs text-white shadow-sm transition-all cursor-pointer"
          >
            Layanan Online
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-slate-700 p-1 cursor-pointer"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-4 shadow-lg">
            {navItems.map((item) => (
              <div key={item.label} className="border-b border-slate-100 last:border-b-0">
                <button
                  onClick={() => {
                    if (item.children.length > 0) setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    else { handleMenuClick(item.label) }
                  }}
                  className="w-full flex justify-between items-center py-2.5 text-slate-700 text-sm font-medium cursor-pointer"
                >
                  {item.label}
                  {item.children.length > 0 && <ChevronDown />}
                </button>
                {mobileExpanded === item.label && item.children.map(child => (
                  <button
                    key={child}
                    onClick={() => handleMenuClick(child)}
                    className="w-full text-left py-2 px-3 mb-1 bg-slate-50 rounded text-xs text-slate-600 hover:text-[#2666D5] cursor-pointer"
                  >
                    {child}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* ── MODAL HALAMAN DETAIL SUB-MENU & MENU ── */}
      {activeModalPage && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
            {/* Header Modal */}
            <div className="bg-[#2666D5] px-6 py-4 text-white flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{modalPageContent[activeModalPage]?.title || activeModalPage}</h3>
                <p className="text-xs text-blue-100">{modalPageContent[activeModalPage]?.subtitle || 'Informasi Resmi Desa Cibuniwangi'}</p>
              </div>
              <button 
                onClick={() => setActiveModalPage(null)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer text-white"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Isi Konten Modal */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {modalPageContent[activeModalPage]?.content || (
                <p className="text-slate-500 text-sm italic">Informasi mengenai {activeModalPage} sedang dalam proses pemutakhiran data.</p>
              )}
            </div>

            {/* Footer Modal */}
            <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveModalPage(null)}
                className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-xs rounded-lg transition-colors cursor-pointer"
              >
                Tutup Halaman
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Hero Section ── */}
      <section className="min-h-[85vh] relative flex flex-col justify-center items-center px-6 md:px-8 py-16 bg-gradient-to-br from-[#cbe5ff] via-[#dcfce7] to-[#e0f2fe] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&auto=format&fit=crop')` }}
        />

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-slate-300 rounded-full bg-white/60 backdrop-blur-sm mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-700 tracking-wider uppercase">
                WEBSITE RESMI PEMERINTAH DESA
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-none drop-shadow-sm mb-1">
              DESA
            </h1>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#2666D5] tracking-tight leading-none mb-6 drop-shadow-sm">
              CIBUNIWANGI
            </h1>

            <p className="text-slate-700 text-base md:text-lg leading-relaxed mb-8 max-w-xl font-medium">
              Kecamatan Banjarharjo, Kabupaten Brebes, Jawa Tengah. Melayani masyarakat dengan
              transparan, inovatif, dan berkeadilan menuju desa mandiri sejahtera.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => handleMenuClick('Layanan')}
                className="px-7 py-3.5 bg-[#2666D5] hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer"
              >
                Ajukan Layanan
              </button>
              <button 
                onClick={() => handleMenuClick('Tentang Kami')}
                className="px-7 py-3.5 border border-emerald-600/40 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-900 font-semibold text-sm rounded-xl transition-all cursor-pointer backdrop-blur-sm"
              >
                Profil Desa →
              </button>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:flex flex-col gap-4 items-end">
            {stats.slice(0, 3).map((s, idx) => (
              <div key={idx} className="w-56 p-5 bg-white/80 backdrop-blur-md border border-white/60 rounded-2xl text-center shadow-md">
                <div className="text-2xl font-bold text-slate-800">{s.value} {s.unit}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ticker Info ── */}
      <div className="bg-white border-y border-slate-200 py-3 overflow-hidden flex items-center shadow-sm">
        <div className="flex-shrink-0 px-4 py-1 ml-4 bg-[#2666D5] text-white font-bold text-xs tracking-wider rounded z-10">
          📢 INFO TERKINI
        </div>
        <div className="overflow-hidden whitespace-nowrap w-full">
          <div className="inline-block animate-pulse text-sm text-slate-600 space-x-8 px-4">
            <span>Musrenbangdes Tahun 2027 akan dilaksanakan pada 28 Juli 2026</span>
            <span>·</span>
            <span>Pelayanan KTP dan KK setiap hari Senin–Jumat pukul 08.00–14.00 WIB</span>
          </div>
        </div>
      </div>

      {/* ── Layanan Section ── */}
      <section className="py-16 px-6 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold text-[#2666D5] tracking-widest uppercase mb-2">LAYANAN KAMI</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">Layanan Desa Online</h2>
            <div className="w-12 h-1 bg-[#2666D5] mx-auto mb-3 rounded-full" />
            <p className="text-slate-500 text-sm max-w-lg mx-auto">Akses layanan administrasi desa secara transparan tanpa perlu mengantre panjang.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <div 
                key={srv.title} 
                onClick={() => handleMenuClick('Layanan')}
                className="p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:border-blue-300 hover:bg-blue-50/30 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-[#2666D5] mb-4">
                  {srv.icon}
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-2">{srv.title}</h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed mb-4">{srv.desc}</p>
                <div className="text-xs font-semibold text-[#2666D5] flex items-center gap-1 group-hover:gap-2 transition-all">
                  Ajukan sekarang <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-900 border-t border-slate-800 pt-12 pb-6 px-6 md:px-8 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-bold text-xs text-white">C</div>
              <div>
                <div className="font-bold text-white text-sm">DESA CIBUNIWANGI</div>
                <div className="text-[10px] text-slate-500">Kec. Banjarharjo · Brebes</div>
              </div>
            </div>
            <p className="leading-relaxed">Website resmi Pemerintah Desa Cibuniwangi sebagai portal informasi publik dan layanan online.</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Informasi</h4>
            <div className="flex flex-col gap-2">
              {['Berita', 'Pengumuman', 'Agenda Kegiatan', 'Galeri', 'APB Desa'].map(l => (
                <button key={l} onClick={() => handleMenuClick(l)} className="text-left hover:text-blue-400 transition-colors cursor-pointer">{l}</button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Layanan</h4>
            <div className="flex flex-col gap-2">
              {['Surat Keterangan', 'Administrasi KTP', 'Bantuan Sosial', 'Pengaduan'].map(l => (
                <button key={l} onClick={() => handleMenuClick('Layanan')} className="text-left hover:text-blue-400 transition-colors cursor-pointer">{l}</button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Kontak</h4>
            <div className="space-y-2">
              <p>📍 Jl. Raya Cibuniwangi No. 1, Banjarharjo, Brebes 52264</p>
              <p>📞 (0283) 123-4567</p>
              <p>✉ pemdescibuniwangi01@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-500 gap-2">
          <span>© 2026 Pemerintah Desa Cibuniwangi. All rights reserved.</span>
          <span>Kecamatan Banjarharjo · Kabupaten Brebes · Jawa Tengah</span>
        </div>
      </footer>

    </div>
  )
}