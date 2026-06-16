import TranslationEngine from './components/TranslationEngine';

export default function Page() {
  return (
      <main className="min-h-screen bg-[#fafafa] text-zinc-900 font-sans">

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

        {/* Main Grid */}
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10">

          {/* Left Column: Handled entirely by the interactive Client Component */}
          <div className="flex-1 space-y-10">
            {/* Ad Slot 1: Top Leaderboard */}
            <div className="w-full h-[90px] bg-zinc-100 border-2 border-dashed border-zinc-300 rounded-lg flex items-center justify-center text-zinc-400 text-sm">
              Advertisement Placeholder (Top Leaderboard)
            </div>

            {/* Mount the interactive client application */}
            <TranslationEngine />

            {/* Ad Slot 2: Bottom Mid Banner */}
            <div className="w-full h-[250px] bg-zinc-100 border-2 border-dashed border-zinc-300 rounded-lg flex items-center justify-center text-zinc-400 text-sm">
              Advertisement Placeholder (Bottom Mid Banner)
            </div>
          </div>

          {/* Right Column: Static Server-Rendered SEO Rich Text */}
          <aside className="w-full lg:w-[300px] flex flex-col gap-8">

            {/* Ad Slot 3: Sidebar Skyscraper */}
            <div className="w-[300px] h-[600px] mx-auto bg-zinc-100 border-2 border-dashed border-zinc-300 rounded-lg flex items-center justify-center text-zinc-400 text-sm">
              Advertisement Placeholder (Sidebar Skyscraper)
            </div>

            {/* Static Article Content Block for Search Crawlers */}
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

        <footer className="border-t border-zinc-100 bg-white mt-16 text-xs text-zinc-400 p-8 text-center max-w-7xl mx-auto">
          &copy; {new Date().getFullYear()} GozaruTranslate. All rights reserved.
        </footer>
      </main>
  );
}