# Gozaru Translate

Gozaru Translate is a high-performance, media-agnostic Japanese pop-culture subtext engine and linguistic sandbox. Unlike standard translators that provide rigid textbook translations, Gozaru Translate maps sentences across five distinct Japanese regional dialects and *Yakuwarigo* (role languages) common in manga, anime, and light novels.

## 🚀 Tech Stack & Infrastructure

- **Framework:** Next.js (App Router, Server-to-Client split optimization)
- **Styling:** Tailwind CSS
- **AI Core:** Google `@google/genai` SDK powered by `gemini-3.1-flash-lite`
- **Rate Limiting:** Upstash Redis (Stateless HTTP REST connection client)
- **Monetization:** NitroPay programmatic ad layout integration

---

## 📂 Project Structure (`src/` Architecture)

```text
gozaru-translate/
├── public/                  # Core static assets & character avatars
│   └── avatars/             # 6 fixed identity persona .webp files
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── translate/
│   │   │       └── route.ts # Upstash-protected backend Gemini schema handler
│   │   ├── globals.css      # Core style configurations
│   │   ├── layout.tsx       # Metadata API and global ad scripts injection
│   │   └── page.tsx         # Static server-rendered layout optimized for SEO
│   ├── components/
│   │   └── TranslationEngine.tsx # Interactive text-processing form & response grid
│   └── utils/
│       └── japanese.tsx     # Specialized Unicode regex token parser & typesetter
├── .env.local               # Private local environment variables (gitignored)
├── AGENTS.md                # System directives for AI coding assistants
└── package.json
```

---

## 🛠️ Environmental Setup

To test locally, create a `.env.local` file in the root directory and hydrate it with your production keys:

```env
# Gemini Auth Token
GEMINI_API_KEY="AIzaSyYourSecretKeyHere"

# Stateless Upstash Database Links
UPSTASH_REDIS_REST_URL="[https://your-db-endpoint.upstash.io](https://your-db-endpoint.upstash.io)"
UPSTASH_REDIS_REST_TOKEN="YourTokenHere"
```

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```