import Script from 'next/script';
import TranslationEngine from './components/TranslationEngine';

export default function Page() {
  return (
      <main className="min-h-screen bg-[#fafafa] text-zinc-900 font-sans">

        {/* =======================================================================
        GLOBAL AD ADAPTER INJECTION
        This asynchronously downloads the ad stack without blocking the UI thread.
        Replace the dummy URLs below with your real provider scripts when approved.
        =======================================================================
      */}
        {/*<Script*/}
        {/*    src="https://config.playwire.com/example-id/v2/websites/example/embed.js"*/}
        {/*    strategy="afterInteractive"*/}
        {/*/>*/}

        {/* Header Bar */}
        <header className="border-b border-zinc-200 bg-white sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tighter text-zinc-950">
                Gozaru<span className="font-light text-zinc-500">Translate</span>
              </h1>
            </div>
            <p className="text-sm text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full border border-zinc-200">
              Japanese Pop Culture Subtext Engine
            </p>
          </nav>
        </header>

        {/* Main Responsive Application Layout Frame */}
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10">

          {/* Left Column Workspace Frame */}
          <div className="flex-1 space-y-10">

            {/* Ad Slot 1: Top Nav Leaderboard Area (Fits standard 728x90 layout bands) */}
            <div className="w-full flex justify-center items-center">
              <div
                  id="gozaru-top-leaderboard"
                  className="w-full max-w-[728px] h-[90px] bg-zinc-50 border border-zinc-200 rounded-xl flex items-center justify-center text-zinc-400 text-xs tracking-widest font-mono select-none shadow-sm"
                  data-ad-format="leaderboard"
              >
                [ AD PLACEMENT: TOP_LEADERBOARD ]
              </div>
            </div>

            {/* Core Interactive User Client Hub */}
            <TranslationEngine />

            {/* Ad Slot 2: Mid Content Inline Banner (Fits high-converting 300x250 or 336x280 squares) */}
            <div className="w-full flex justify-center items-center pt-4">
              <div
                  id="gozaru-mid-banner"
                  className="w-[336px] h-[280px] md:w-[728px] md:h-[90px] bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-center text-zinc-400 text-xs tracking-widest font-mono select-none shadow-sm"
                  data-ad-format="banner"
              >
                [ AD PLACEMENT: MID_CONTENT_BANNER ]
              </div>
            </div>
          </div>

          {/* Right Column Contextual Sidebar Panel */}
          <aside className="w-full lg:w-[300px] flex flex-col gap-8">

            {/* Ad Slot 3: Premium High-Viewability Sidebar (Fits massive 300x600 Vertical Skyscraper bands) */}
            <div className="w-full flex justify-center">
              <div
                  id="gozaru-sidebar-skyscraper"
                  className="w-[300px] h-[600px] bg-zinc-50 border border-zinc-200 rounded-2xl flex items-center justify-center text-zinc-400 text-xs tracking-widest font-mono select-none shadow-sm sticky top-24"
                  data-ad-format="skyscraper"
              >
                [ AD PLACEMENT: SIDEBAR_SKYSCRAPER ]
              </div>
            </div>

            {/* Static Search Crawler Engine Documentation Node */}
            <section className="bg-white p-7 rounded-3xl border border-zinc-100 shadow-sm text-sm text-zinc-600 space-y-4">
              <h2 className="font-bold tracking-tight text-zinc-950 text-base">What is Yakuwarigo (Role Language)?</h2>
              <p>
                Traditional translators only focus on standard textbook Japanese (Hyoujungo). However, real media like anime, manga, and video games use specialized speech styles known as <strong>Yakuwarigo</strong> to immediately signal a character's archetype, origin, age, and social position.
              </p>
              <h3 className="font-semibold text-zinc-900 pt-2">Supported Japanese Speech Archetypes:</h3>
              <ul className="space-y-2 pl-1 list-disc list-inside text-xs">
                <li><strong>Rough Delinquent Slang:</strong> Exaggerated Shonen street speech using assertive imperative verb forms.</li>
                <li><strong>Feudal Samurai Style:</strong> Historical warrior speech utilizing classical copulas like <em>de gozaru</em>.</li>
                <li><strong>Authentic Kansai-ben:</strong> The iconic Osaka and Kyoto regional dialect cadence.</li>
                <li><strong>Anime Heroine:</strong> Softened, highly expressive feminine speech markers.</li>
                <li><strong>Shibuya Gyaru Slang:</strong> Modern, fast-evolving internet and Tokyo street subculture buzzwords.</li>
              </ul>
              <p className="text-xs text-zinc-400 pt-3 border-t border-zinc-100">
                Powered by advanced Gemini 3.1 Flash-Lite language processing architectures.
              </p>
            </section>
          </aside>
        </div>

        {/* Persistent Footer */}
        <footer className="border-t border-zinc-100 bg-white mt-16 text-xs text-zinc-400 p-8 text-center max-w-7xl mx-auto">
          &copy; {new Date().getFullYear()} GozaruTranslate. All rights reserved. Subtext interpretations are AI-generated.
        </footer>
      </main>
  );
}