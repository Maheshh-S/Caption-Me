
# 📼 CaptionMe

> **Automatic Video Captioning — Fully in the Browser**

CaptionMe generates accurate subtitles using **AWS Transcribe** and burns them directly into videos using **FFmpeg WASM** — with **zero backend video processing**.

Fast. Secure. Accessible.

---

## 🚀 What is CaptionMe?

CaptionMe is a modern web application that allows users to upload videos, automatically generate captions, and download videos with **burned-in subtitles** — all from the browser.

Unlike traditional solutions:
- No server-side video processing
- No heavy backend workloads
- Secure uploads using AWS S3 pre-signed URLs

---

## ✨ Features

- 🎙 **Automatic Caption Generation** (AWS Transcribe)
- 🎬 **Burned-In Subtitles** (FFmpeg WASM)
- 🔐 **Secure Video Uploads** (S3 Pre-Signed URLs)
- ⚡ **Rate Limiting** (Upstash Redis)
- 🎨 **Modern UI** (Next.js 14 + Tailwind CSS)
- 🌐 **Browser-Only Processing**
- 🚫 No backend FFmpeg

---

## 🧠 Architecture

```

User Upload
    ↓
Next.js API
    ↓
AWS S3 (Video Storage)
    ↓
AWS Transcribe
    ↓
S3 Transcript
    ↓
FFmpeg WASM (Browser)
    ↓
Download Captioned Video

````

---

## 🔄 Workflow

1. User uploads a video
2. Video is securely uploaded to S3 using a pre-signed URL
3. AWS Transcribe generates captions
4. Transcript is fetched from S3
5. FFmpeg WASM burns subtitles in the browser
6. User downloads the final video

---

## 🛠 Tech Stack

**Frontend**
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript

**Backend**
- Next.js API Routes

**Cloud Services**
- AWS S3
- AWS Transcribe
- FFmpeg WASM
- Upstash Redis

**Deployment**
- Vercel

---

## 📦 Installation

```bash
git clone https://github.com/Maheshh-S/Caption-Me.git
cd caption-me
npm install
````

---

## 🔐 Environment Variables

Create a `.env.local` file:

```env
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=your_region
BUCKET_NAME=your_bucket_name

REDIS_URL=your_upstash_url
REDIS_TOKEN=your_upstash_token

NEXT_PUBLIC_S3_UPLOAD_URL=/api/upload
```

> ⚠️ Never commit `.env.local`

---

## ▶️ Run Locally

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── upload/
│   │   └── transcribe/
│   └── [filename]/
├── components/
│   ├── UploadForm.tsx
│   └── ResultVideo.tsx
├── lib/
│   ├── aws.ts
│   └── ffmpeg.ts
└── middleware.ts
```

---

## 🚨 Rate Limiting

* **2 uploads per IP every 7 days**
* Sliding window rate limiting
* Powered by **Upstash Redis**
* Blocked users redirected to `/blocked`

---

## 🔒 Security

* No public S3 access
* Temporary pre-signed upload URLs
* No backend video processing
* Secrets stored in environment variables

---

## 🧪 Known Limitations

* Large videos may process slowly in-browser
* AWS Transcribe supports limited formats
* Rate limits apply per IP

---

## 🛣 Roadmap

* [ ] Multi-language captions
* [ ] Caption styling (font, size, color)
* [ ] Download captions as `.srt`
* [ ] Auth-based rate limits
* [ ] Timeline caption editor

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Open a pull request

⭐ Star the repo if you find it useful!

---

## 📄 License

MIT License

---

## 👤 Author

**Mahesh S**
GitHub: [https://github.com/Maheshh-S](https://github.com/Maheshh-S)

LinkedIn: [https://linkedin.com/in/maheshh-s](https://linkedin.com/in/maheshh-s)

Email: [cse.mahesh.s@gmail.com](mailto:cse.mahesh.s@gmail.com)

---

### 🎯 CaptionMe — Making video content accessible for everyone
