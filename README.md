# OSS — OSIS Security System (Prototype)

## Menjalankan simulasi
Karena file menggunakan JavaScript ES Modules, jalankan melalui server lokal (bukan membuka `index.html` langsung).

Pilihan mudah:
- VS Code + ekstensi Live Server, lalu buka `index.html`.
- Atau jalankan `python -m http.server 8000` dari folder OSS, lalu buka `http://localhost:8000`.

Semua data di `js/demo-data.js` adalah data fiktif. Simulasi tidak memakai Firebase dan tidak mengirim data ke internet, kecuali browser memuat font Google Fonts.

## Isi folder
- `index.html`: struktur halaman.
- `css/style.css`: tampilan responsif.
- `js/app.js`: navigasi dan logika demo.
- `js/demo-data.js`: data contoh.
- `js/firebase.js`: kerangka koneksi Firebase (belum aktif).
- `firebase/firestore.rules`: contoh aturan akses awal yang perlu ditinjau sebelum produksi.

## Sebelum dipakai sungguhan
1. Minta persetujuan pembina sekolah dan pengurus yang berwenang.
2. Gunakan akun organisasi resmi dan akun individual; jangan berbagi password.
3. Aktifkan Firebase Authentication dan verifikasi email.
4. Isi konfigurasi Firebase pada `js/firebase.js`.
5. Terapkan dan uji Firestore Rules menggunakan Firebase Emulator.
6. Buat dokumen keanggotaan (`members/{uid}`) melalui Firebase Console/backend tepercaya. Jangan izinkan pengguna menentukan role sendiri.
7. Batasi pengumpulan data. Jangan merekam lokasi, isi chat pribadi, aktivitas aplikasi lain, atau memantau layar perangkat anggota.
8. Sediakan prosedur koreksi, pelaporan, dan penghapusan data sesuai kebijakan sekolah.

## Catatan keamanan
- Firebase web config bukan rahasia; keamanan ditentukan oleh Authentication, Security Rules, dan konfigurasi project.
- Jangan pernah menaruh service-account key, private key, atau kredensial admin di HTML/JavaScript frontend.
- Activity log hanya merekam tindakan dalam aplikasi. Ia tidak dapat mengetahui siapa yang melihat layar fisik atau membaca percakapan di luar OSS.
- Aturan Firestore di atas adalah baseline contoh, bukan audit keamanan final. Uji semua skenario akses sebelum data nyata digunakan.
