# Sapa AI — Asisten WhatsApp Otomatis

Dashboard web untuk mengelola bot WhatsApp dan AI auto-reply. Dibuat dengan Next.js (App Router), Tailwind CSS, dan lucide-react, dengan tema purple yang clean dan responsif (sidebar di desktop, bottom nav di mobile).

> Ini adalah **frontend**. Koneksi WhatsApp (misalnya Baileys) dan AI ditangani oleh backend terpisah yang diakses lewat `NEXT_PUBLIC_WA_BOT_URL`.

## Fitur

- **Landing page (`/`)**: pengenalan Sapa AI dan tombol "Buka Dashboard".
- **Login PIN (`/login`)**: PIN diverifikasi di server dan disimpan di cookie httpOnly. Halaman `/dashboard` dilindungi middleware.
- **Dashboard (`/dashboard`)** dengan 4 menu:
  - **Overview & Koneksi WA**: status koneksi (Connected / Scan QR / Disconnected), QR code, nomor aktif, Reconnect/Logout, kartu statistik, checklist langkah memulai, dan aktivitas terbaru.
  - **Kirim Pesan & Broadcast**: kirim ke nomor pribadi atau grup (dropdown pencarian grup), template pesan, preview bubble, dan modal konfirmasi sebelum kirim.
  - **Pengaturan AI Bot**: toggle AI Auto-Reply, editor system prompt dengan preset, mode respons (Semua Chat / Hanya Private / Grup Tertentu), dan simpan pengaturan.
  - **Live Logs**: tabel pesan masuk, balasan AI, dan status, dengan pencarian dan tombol Refresh.
- **Fallback data demo**: kalau backend tidak merespons, UI tetap jalan dengan data contoh dan menampilkan badge "Backend offline — data demo".
- Loading state dan toast notification untuk setiap aksi.

## Struktur folder

```
sapa-ai/
├─ app/
│  ├─ page.js                # landing
│  ├─ login/page.js          # login PIN
│  ├─ dashboard/page.js      # layout dashboard + navigasi + toast
│  └─ api/login/route.js     # verifikasi PIN, set/hapus cookie sesi
├─ components/               # Overview, SendTab, AiSettings, Logs
├─ lib/api.js                # helper API + mock data fallback
├─ middleware.js             # proteksi /dashboard
└─ .env.local.example
```

## Menjalankan di lokal

```bash
npm install
cp .env.local.example .env.local    # Windows CMD: copy .env.local.example .env.local
npm run dev
```

Buka http://localhost:3000, lalu login dengan `ADMIN_PIN` yang kamu isi. Setelah mengubah `.env.local`, restart `npm run dev`.

## Environment variables

| Variable | Wajib | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_WA_BOT_URL` | Tidak | URL backend WA. Default `https://wabot.sapaai.me`. |
| `ADMIN_PIN` | Ya | PIN untuk login dashboard (dicek di server). |
| `SESSION_SECRET` | Ya | String acak untuk cookie sesi. Kalau kosong, login akan gagal. |

Contoh `.env.local`:

```
NEXT_PUBLIC_WA_BOT_URL=https://wabot.sapaai.me
ADMIN_PIN=ganti-pin-kamu
SESSION_SECRET=string-acak-yang-panjang
```

Tanpa tanda kutip dan tanpa spasi di sekitar `=`. Jangan commit `.env.local` (sudah masuk `.gitignore`).

## Kontrak API backend

Semua endpoint dipanggil ke `NEXT_PUBLIC_WA_BOT_URL`. Format di bawah adalah yang diharapkan frontend saat ini.

| Endpoint | Keterangan |
|---|---|
| `GET /api/wa/status` | `{ status: "connected" \| "qr" \| "disconnected", number, qr }` (`qr` berupa data URL gambar atau teks) |
| `GET /api/wa/groups` | Array, atau `{ groups: [...] }`, berisi `{ id, name }` |
| `POST /api/wa/send` | Body `{ type: "private" \| "group", to, message }` |
| `GET /api/wa/logs` | Array, atau `{ logs: [...] }`, berisi `{ id, time, from, incoming, reply, status }` (`status`: `success` / `Berhasil` dianggap berhasil) |
| `GET /api/ai/config` | `{ enabled, systemPrompt, mode: "all" \| "private" \| "group", groups: [id] }` |
| `POST /api/ai/config` | Body sama dengan GET di atas |
| `POST /api/wa/reconnect` | Tombol Reconnect |
| `POST /api/wa/logout` | Tombol Logout WA |

Kalau backend-mu memakai nama field atau path yang berbeda, sesuaikan di `lib/api.js` dan komponen terkait. Backend juga perlu mengaktifkan **CORS** untuk origin frontend.

## Deploy

1. Push ke GitHub, lalu import repo ke Vercel (atau hosting Next.js lain).
2. Isi ketiga environment variable di dashboard hosting.
3. Pastikan `NEXT_PUBLIC_WA_BOT_URL` memakai **HTTPS**. Browser memblokir request dari situs HTTPS ke backend HTTP biasa.

## Catatan keamanan

- Login PIN hanya melindungi **halaman dashboard**. Endpoint backend WA tetap bisa diakses langsung kalau URL-nya diketahui orang. Tambahkan autentikasi (token/API key) di backend sebelum dibuka ke publik.
- `NEXT_PUBLIC_WA_BOT_URL` terlihat di browser. Jangan menaruh secret apa pun di variabel berawalan `NEXT_PUBLIC_`.
- Pakai PIN yang kuat dan `SESSION_SECRET` yang panjang dan acak.

## Troubleshooting

- **Login selalu gagal**: pastikan `.env.local` ada (bukan hanya `.env.local.example`), `ADMIN_PIN` dan `SESSION_SECRET` terisi, lalu restart server.
- **Setelah login balik ke halaman login**: hapus folder `.next`, jalankan ulang `npm run dev`, dan cek cookie `sapa_auth` di DevTools.
- **Selalu muncul "data demo"**: backend belum jalan, URL salah, atau CORS belum aktif.
