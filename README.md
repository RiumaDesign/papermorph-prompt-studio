# Riuma.toolsYT (PaperMorph Edition) ✂️

> **Fold. Build. Transform.**  
> Studio Ideasi Konten Harian & Generator Prompt Video 3D Paper Craft untuk YouTube Shorts Global.

---

## 🌟 Fitur Utama

1. **Prompt Studio & Slot-Based Engine:**
   - Cukup ubah nama objek (contoh: *Panda*, *Fox*, *Sports Car*, *Eiffel Tower*), seluruh prompt visual dan metadata otomatis ter-update secara instan.
   - Pilihan model AI langsung: **Kling AI**, **Luma Dream Machine / Runway Gen-3**, dan **Midjourney / Flux** (Keyframe awal flat paper & reveal 3D).
   - Universal Negative Prompt bawaan untuk mencegah glitch tangan atau efek plastik buatan.

2. **Global YouTube Shorts Metadata Generator:**
   - **High-CTR Title Formulas:** Format viral luar negeri seperti `Flat Paper → 3D [Object] [Emoji]`.
   - **Clean Hashtags (3–5 tags):** Menjaga fokus algoritma YouTube Shorts tanpa risiko terindikasi spam tag.
   - **Instant 1-Click Copy:** Tombol salin untuk judul, tags, deskripsi, dan prompt video lengkap dengan notifikasi toast.

3. **30-Day Content Series Blueprint:**
   - 30 ide harian siap pakai terbagi ke dalam 4 kategori:
     - **Series 01 (Animals):** Panda, Kucing, Shiba Inu, Rubah, Kelinci, Penguin, T-Rex, dll.
     - **Series 02 (Vehicles):** Sports Car, VW Safari, Jet Airplane, Rocket, Steam Train, dll.
     - **Series 03 (Landmarks):** Eiffel Tower, Candi Borobudur, Pagoda Jepang, Kastil, dll.
     - **Series 04 (Miniatures):** Kamera Retro, Burger, Kopi Espresso, Konsol Game, dll.
   - Fitur tambah/edit/hapus hari serta tombol reset ke blueprint resmi 30 hari.

4. **Production Pipeline (Kanban Board):**
   - Pantau status harian dari `Idea / Backlog` ➔ `Prompt Ready` ➔ `Rendering AI` ➔ `Audio / SFX` ➔ `Published ✨`.
   - Tombol geser status satu-klik (*Prev / Next*) dan modal preview prompt instan.

5. **Custom Master Prompt Formulas:**
   - Fleksibilitas penuh untuk menempelkan (*paste*) rumus prompt Anda sendiri dengan variabel dinamis: `{OBJECT}`, `{EMOJI}`, `{MATERIAL}`, `{LIGHTING}`, `{MOTION}`, dan `{SERIES}`.

6. **Zero-Database & Offline Ready:**
   - Menggunakan `LocalStorage` (data otomatis tersimpan di browser Anda).
   - Tombol **Export / Import JSON** untuk membackup atau memindahkan data ke perangkat lain.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dibuat murni menggunakan teknologi web modern (**HTML5 + Vanilla CSS + Modular Vanilla JS**) sehingga **tidak membutuhkan instalasi dependency yang rumit**:

### Cara 1: Langsung Buka di Browser (Paling Praktis)
Klik dua kali file [`index.html`](index.html) di folder proyek untuk langsung membukanya di browser Google Chrome / Edge / Firefox favorit Anda.

### Cara 2: Menjalankan via Local Server (Opsional)
Jika Anda ingin menjalankannya via local server:
```bash
# Menggunakan Node.js
node -e "const http=require('http'),fs=require('fs'),path=require('path');http.createServer((q,s)=>{let f=path.join(__dirname,q.url==='/'?'index.html':q.url);fs.readFile(f,(e,c)=>{s.writeHead(e?404:200,{'Content-Type':f.endsWith('.css')?'text/css':f.endsWith('.js')?'application/javascript':'text/html'});s.end(e?'404':c)})}).listen(3000,()=>console.log('http://localhost:3000'))"
```

Lalu buka `http://localhost:3000` di browser Anda.

---

## 📁 Struktur File

```text
papermorph-prompt-studio/
├── index.html            # Antarmuka SPA lengkap dengan 4 tab navigasi
├── README.md             # Dokumentasi panduan penggunaan
├── LICENSE               # Lisensi MIT
├── css/
│   └── style.css         # Design system glassmorphism, dark mode & animasi
└── js/
    ├── app.js            # Controller interaktif UI, event listener, & modal
    ├── data.js           # Database preset 4 seri & blueprint 30 hari awal
    ├── promptEngine.js   # Mesin interpolasi slot prompt & generator judul/tag
    └── storage.js        # LocalStorage persistence & backup JSON import/export
```
