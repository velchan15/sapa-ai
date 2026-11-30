# Sapa AI — Asisten WhatsApp Otomatis

Frontend Next.js (App Router) + Tailwind + lucide-react, tema purple.

## Jalankan
```bash
npm install
cp .env.local.example .env.local   # isi ADMIN_PIN & SESSION_SECRET
npm run dev
```

## Env
- `NEXT_PUBLIC_WA_BOT_URL` — URL backend WA (fallback `https://wabot.sapaai.me`)
- `ADMIN_PIN` — PIN login dashboard (diverifikasi di server)
- `SESSION_SECRET` — string acak untuk cookie sesi

## Endpoint backend
`GET /api/wa/status`, `GET /api/wa/groups`, `POST /api/wa/send`, `GET /api/wa/logs`, `GET|POST /api/ai/config`, serta `POST /api/wa/reconnect` dan `POST /api/wa/logout` (tombol Reconnect/Logout).
Jika backend tidak merespons, UI memakai data demo dan menandainya.
