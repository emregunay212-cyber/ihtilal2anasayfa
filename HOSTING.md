# İhtilal2 — Hosting Rehberi

Bu doküman, sitedeki **medya yükleme** sisteminin farklı hosting ortamlarında nasıl çalıştığını ve production için ne yapman gerektiğini anlatır.

---

## Mevcut Durum (Default)

`/api/upload` route'u dosyaları doğrudan **`/public/uploads/`** klasörüne yazıyor:
- Resimler → `/public/uploads/images/`
- Videolar → `/public/uploads/videos/`

### Limitler
- Resim: max **5 MB** (JPG/PNG/WebP/GIF)
- Video: max **50 MB** (MP4/WebM/MOV/MKV)

### Bu yöntem nerede çalışır?
- ✅ **Localhost** (`npm run dev`) — sorunsuz
- ✅ **Self-hosted VPS** (DigitalOcean, Hetzner, AWS EC2) — sorunsuz
- ❌ **Vercel** (production) — okunabilir ama yazılamaz filesystem
- ❌ **Netlify** — aynı sorun
- ❌ **AWS Lambda / Serverless** — aynı sorun

---

## Production İçin Storage Seçenekleri

### Seçenek 1: Vercel Blob (Önerilen — Vercel kullanıyorsan)

**Avantajlar:** Vercel'e direkt entegre, kurulum 5 dakika.
**Fiyat:** $0.15/GB-month + $0.36/GB egress (ilk 1GB ücretsiz).

```bash
npm install @vercel/blob
```

`/api/upload/route.ts` dosyasını şöyle değiştir:

```ts
import { put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as Blob;
  const name = (file as File).name;

  const blob = await put(`uploads/${Date.now()}-${name}`, file, {
    access: "public",
    addRandomSuffix: false,
  });

  return NextResponse.json({
    ok: true,
    url: blob.url,
    name,
    size: file.size,
    type: file.type.startsWith("image/") ? "image" : "video",
  });
}
```

**Kurulum:**
1. Vercel dashboard → Storage → Create Blob Store
2. `BLOB_READ_WRITE_TOKEN` env var otomatik eklenir
3. Deploy

---

### Seçenek 2: Firebase Storage (Önerilen — Free tier)

**Avantajlar:** 5 GB ücretsiz, gerçek dosya storage, CDN dahil.
**Fiyat:** Free tier aşılırsa $0.026/GB-month.

```bash
npm install firebase-admin
```

`.env.local`:
```env
FIREBASE_PROJECT_ID=ihtilal2-prod
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@...iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
FIREBASE_STORAGE_BUCKET=ihtilal2-prod.appspot.com
```

`src/lib/firebase-admin.ts`:
```ts
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  });
}

export const bucket = getStorage().bucket();
```

`/api/upload/route.ts` upload kısmı:
```ts
import { bucket } from "@/lib/firebase-admin";

const buffer = Buffer.from(await file.arrayBuffer());
const filename = `uploads/${Date.now()}-${name}`;
const blob = bucket.file(filename);
await blob.save(buffer, {
  contentType: file.type,
  metadata: { cacheControl: "public, max-age=31536000" },
});
await blob.makePublic();

const url = `https://storage.googleapis.com/${bucket.name}/${filename}`;
```

**Kurulum:**
1. Firebase Console → Storage → Get started
2. Project Settings → Service Accounts → Generate private key
3. Env'leri Vercel'e ekle

---

### Seçenek 3: Cloudinary (En iyi video desteği)

**Avantajlar:** 25 GB ücretsiz, otomatik video transcoding, CDN.
**Fiyat:** Free tier sonrası tier-based.

```bash
npm install cloudinary
```

`.env.local`:
```env
CLOUDINARY_CLOUD_NAME=ihtilal2
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

`/api/upload/route.ts`:
```ts
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const buffer = Buffer.from(await file.arrayBuffer());
const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
  cloudinary.uploader
    .upload_stream({ resource_type: "auto" }, (err, res) => {
      if (err || !res) reject(err);
      else resolve(res);
    })
    .end(buffer);
});

return NextResponse.json({ ok: true, url: result.secure_url, ... });
```

**Kurulum:**
1. cloudinary.com → Sign up
2. Dashboard → API credentials kopyala
3. Env'leri Vercel'e ekle

---

## Karşılaştırma

| Seçenek | Setup | Free | Video | Türkiye CDN |
|---------|-------|------|-------|--------------|
| **Local** (default) | ✅ Hazır | Sınırsız | Sınırlı | — |
| **Vercel Blob** | 5 dk | 1 GB | OK | ✅ |
| **Firebase** | 15 dk | 5 GB | OK | ✅ |
| **Cloudinary** | 10 dk | 25 GB | ⭐ Mükemmel | ✅ |

---

## Tavsiye

- **Geliştirme** sırasında: default (local `/public/uploads`)
- **Tek server VPS** kullanıyorsan: default + nginx
- **Vercel deploy** yapacaksan: **Vercel Blob** veya **Cloudinary**
- **Çok video varsa**: **Cloudinary**

---

## Mevcut Implementation'ı Production'a Hazırlama

1. Storage seçimini yap (yukarıdan biri)
2. `/api/upload/route.ts` dosyasını uygun kodla değiştir
3. Env değişkenlerini ayarla
4. `next.config.js` içinde `images.remotePatterns` ekle (uzak resim domainleri için)
5. Deploy

---

## Localhost'ta Test

```bash
npm run dev
# /admin/login → admin / ihtilal2 ile gir
# /admin/medya → resim/video yükle
# Dosya /public/uploads/images/ veya /public/uploads/videos/ altına düşer
```

---

# Metin2 Server Entegrasyonu (Account Database)

Site, oyuncu hesaplarını **`AccountAdapter`** soyutlamasıyla yönetir. İki adapter
var: **File** (varsayılan, JSON dosyası) ve **MySQL** (Metin2 server entegrasyonu).

## Mevcut Durum

`src/lib/accounts/file-store.ts` — hesaplar `/data/accounts.json` dosyasında saklanır.
Şifreler **bcrypt** ile hashlenir. Bu mod localhost ve self-hosted VPS'de sorunsuz
çalışır. Vercel/serverless production'da filesystem read-only olduğu için MySQL
adapter'ına geçmen gerekir.

### Endpoint'ler

| Method | URL | Amaç |
|--------|-----|------|
| POST | `/api/auth/register` | Yeni hesap aç (kullanıcı adı, email, şifre) |
| POST | `/api/auth/login` | Giriş yap (kullanıcı adı + şifre) |
| GET | `/api/auth/check-username?login=foo` | Kullanıcı adı uygunluk kontrolü |
| GET | `/api/admin/accounts` | Tüm hesapları listele (admin) |
| PATCH | `/api/admin/accounts/[id]` | Status/cash güncelle (admin) |
| DELETE | `/api/admin/accounts/[id]` | Hesap sil (admin) |

## MySQL'e Geçiş (Metin2 server açıldığında)

### Adım 1: mysql2 paketini kur

```bash
npm install mysql2
```

### Adım 2: `.env.local` oluştur

```env
ACCOUNT_STORAGE=mysql
METIN2_DB_HOST=127.0.0.1
METIN2_DB_PORT=3306
METIN2_DB_USER=metin2_web
METIN2_DB_PASSWORD=guclu_sifre
METIN2_DB_NAME=account
```

### Adım 3: `src/lib/accounts/mysql-store.ts` içindeki yorum satırlarını aç

Dosyada `// const pool = await this.getPool() ...` ile başlayan tüm bloklar
yorumda. `mysql2` install edildikten sonra bu satırları aktif et.

### Adım 4: Metin2 `account` tablosu şeması

Standart Metin2 server'larında `account` veritabanındaki `account` tablosu
genelde şöyle:

```sql
CREATE TABLE `account` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `login` varchar(30) NOT NULL,
  `password` varchar(60) NOT NULL,
  `social_id` varchar(7) NOT NULL DEFAULT '',
  `email` varchar(128) NOT NULL DEFAULT '',
  `status` enum('OK','BLOCK','SUSPECT') DEFAULT 'OK',
  `availDt` date DEFAULT NULL,
  `create_time` datetime DEFAULT current_timestamp(),
  `last_play` datetime DEFAULT NULL,
  `cash` int(11) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `login` (`login`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
```

### Adım 5: Şifre uyumluluğu

İki seçenek var:

**A) bcrypt'i Metin2'ye taşı (önerilen)**
- `password` kolonu `VARCHAR(60)` olarak kalsın
- Metin2 game-core'unda PASSWORD() yerine bcrypt verify ekle
- Modern, güvenli

**B) Metin2 standart MD5/PASSWORD() kullan**
- `src/lib/accounts/crypto.ts` içindeki bcrypt'i `crypto.createHash('md5')` ile değiştir
- Ya da MySQL `PASSWORD()` fonksiyonunu kullan
- Eski Metin2 setup'larıyla direkt uyumlu

### Adım 6: Mevcut hesapları içe aktar

Eğer `/data/accounts.json` içinde pre-launch'ta toplanan hesaplar varsa,
basit bir migration scripti yaz:

```bash
node scripts/migrate-accounts.js
```

Script şablonu (örnek):

```js
const fs = require("fs");
const mysql = require("mysql2/promise");

async function main() {
  const data = JSON.parse(fs.readFileSync("data/accounts.json", "utf-8"));
  const pool = await mysql.createPool({
    host: process.env.METIN2_DB_HOST,
    user: process.env.METIN2_DB_USER,
    password: process.env.METIN2_DB_PASSWORD,
    database: "account",
  });

  for (const acc of data.accounts) {
    await pool.execute(
      "INSERT IGNORE INTO account (login, password, email, social_id, status, create_time, cash) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [acc.login, acc.passwordHash, acc.email, acc.socialId ?? "",
       acc.status, new Date(acc.createdAt), acc.cash],
    );
  }
  console.log(`Imported ${data.accounts.length} accounts`);
  process.exit(0);
}
main();
```

### Adım 7: Test

```bash
ACCOUNT_STORAGE=mysql npm run dev
# /admin/hesaplar → MySQL'den okur
# /api/auth/register → MySQL'e yazar
# Aynı login + şifre ile oyunda gir
```

## Mimari Özet

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│ Web Forms   │ ──POST─►│ /api/auth/*  │ ──────► │ AccountAdapter
│ (Login/Reg) │         │ Route        │         │  ├ File     │
└─────────────┘         └──────────────┘         │  └ MySQL    │
                                                  └─────┬───────┘
                                                        │
                                                  ┌─────▼───────┐
                                                  │  data/      │
                                                  │  accounts   │
                                                  │  .json (dev)│
                                                  │             │
                                                  │  metin2 DB  │
                                                  │  (prod)     │
                                                  └─────────────┘
                                                        │
                                                        ▼
                                                  Metin2 game-core
                                                  okur ve auth eder
```

## Güvenlik Notları

- `/api/admin/accounts` şu an **korumasız**. Production öncesi mutlaka:
  - Cookie-based admin session ekle
  - Veya HTTP basic auth ekle
  - Veya Cloudflare/Vercel Access policy
- Şifreler **bcrypt** ile hashlenir (saltRounds=10)
- Form input'lar server tarafında valide edilir
- Brute-force koruması için rate-limit (IP başına dakikada N istek) önerilir

---

# 🚀 Vercel Production Kurulumu (5 dakika)

Vercel'de auth + upload'ı çalıştırmak için **Vercel Postgres** (hesaplar) ve
**Vercel Blob** (dosya upload) kullanıyoruz. Kod zaten env var'a göre otomatik
geçiş yapacak şekilde hazır — sadece Vercel dashboard'dan iki entegrasyonu
açmak yeterli.

## Adım 1: Vercel Postgres aç (Hesaplar için)

1. https://vercel.com/dashboard adresine git
2. Projende **Storage** sekmesine geç
3. **Create Database** → **Postgres** seç
4. Region: **Frankfurt (fra1)** önerilir (Türkiye'ye en yakın)
5. **Create** bas

Vercel otomatik olarak şu env var'ları ekler:
```
POSTGRES_URL
POSTGRES_PRISMA_URL
POSTGRES_URL_NON_POOLING
POSTGRES_USER
POSTGRES_HOST
POSTGRES_PASSWORD
POSTGRES_DATABASE
```

> Kod `POSTGRES_URL` varlığını otomatik algılar ve `PostgresAccountStore`'a geçer.
> Schema (`accounts` tablosu) ilk register isteğinde otomatik oluşturulur.

## Adım 2: Vercel Blob aç (Dosya upload için)

1. Aynı **Storage** sekmesi
2. **Create Database** → **Blob** seç
3. **Continue** → **Create**

Vercel otomatik ekler:
```
BLOB_READ_WRITE_TOKEN
```

> `/api/upload` route'u bu token'ın varlığını algılayıp Vercel Blob'a yazar.
> Token yoksa local `/public/uploads/` klasörüne düşer (dev için).

## Adım 3: Yeniden Deploy

Env var'lar projeye bağlandıktan sonra:

```bash
npx vercel --prod
```

Veya GitHub push:
```bash
git push origin master
```

Vercel otomatik build alır. **Yeni env var'larla** çalışır.

## Adım 4: Test

1. `https://ihtilal2anasayfa.vercel.app/`
2. **"Pre-Register Ol"** → kayıt → ✓ Postgres'e yazılır
3. **"Giriş Yap"** → ✓ Postgres'ten okur
4. **`/admin/login`** → admin/ihtilal2 → **Hesaplar** → kayıtları gör
5. **`/admin/medya`** → resim/video yükle → ✓ Vercel Blob'a yazılır
6. Yüklenen dosya `https://xxx.public.blob.vercel-storage.com/...` URL'iyle servis edilir

## Local Development Hala Çalışır

Local'de `POSTGRES_URL` yoksa otomatik **FileAccountStore** (JSON file) kullanılır.
`BLOB_READ_WRITE_TOKEN` yoksa otomatik **local FS** kullanılır.

İki ortam birbirinden bağımsız:
- Vercel: Postgres + Blob (production veriler)
- Local: data/accounts.json + /public/uploads (geliştirme)

## Local'de Vercel Postgres Test Etmek İstersen

```bash
# Env var'ları indir
npx vercel link    # ilk seferde projeyi bağla
npx vercel env pull .env.local

# Şimdi local de Postgres'e bağlanır
npm run dev
```

## Maliyetler (Free Tier)

| Servis | Free Tier | Aşımı |
|--------|-----------|-------|
| Vercel Postgres | 256 MB depo, 60 saat işlem/ay | $0.40/GB-month |
| Vercel Blob | 1 GB depo, 1 GB bant/ay | $0.15/GB-month |
| Vercel Hosting | Sınırsız static + 100 GB bant | Standart pricing |

Pre-launch dönem için **tamamen ücretsiz** — 256 MB ile binlerce hesap, 1 GB ile
düzinelerce video tutar.

## Migration: data/accounts.json → Postgres

Eğer local'de zaten kayıt aldıysan ve onları Postgres'e taşımak istersen,
`/admin/hesaplar` sayfasından göremezsin (Vercel'de). Migration scripti:

```bash
# scripts/migrate-to-postgres.js
node -e "
const fs = require('fs');
const { sql } = require('@vercel/postgres');
const accounts = JSON.parse(fs.readFileSync('data/accounts.json','utf8')).accounts;
(async () => {
  for (const a of accounts) {
    await sql\`INSERT INTO accounts (login, password_hash, email, status, cash, created_at)
      VALUES (\${a.login}, \${a.passwordHash}, \${a.email}, \${a.status}, \${a.cash}, \${a.createdAt})
      ON CONFLICT DO NOTHING\`;
  }
  console.log('Imported', accounts.length, 'accounts');
})();
"
```

Çalıştırmadan önce `vercel env pull .env.local` ile env'leri çek.

