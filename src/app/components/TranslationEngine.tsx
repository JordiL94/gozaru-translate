'use client';

import { useState } from 'react';
// Import our newly isolated Furigana typesetting utility
import { renderWithFurigana } from '@/utils/japanese';

interface TransformationResponse {
    detected_language: "en" | "ja";
    standard_polite: string;
    archetypes: { [key: string]: { japanese: string; nuance: string } };
}

const archetypeTitles: { [key: string]: string } = {
    standard_polite: " Textbook Standard ",
    delinquent: " Rough Yankee Street Slang ",
    samurai: " Feudal Gozaru Style ",
    kansai: " Authentic Osaka Vibe ",
    anime_heroine: " Exaggerated Cute Waifu ",
    shibuya_gyaru: " Modern Tokyo Trend Speech ",
};

export default function TranslationEngine() {
    const [inputText, setInputText] = useState('');
    const [results, setResults] = useState<TransformationResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const MAX_CHARS = 250;

    const handleTransform = async () => {
        setError('');
        setResults(null);
        if (!inputText.trim()) return;

        setIsLoading(true);
        try {
            const response = await fetch('/api/translate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: inputText }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Transformation failed.');
            setResults(data);
        } catch (err: any) {
            setError(err.message || 'An error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-10">
            {/* Input Form Wrapper */}
            <div className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm space-y-5">
                <label htmlFor="input-text" className="block text-lg font-semibold tracking-tight text-zinc-900">
                    Input Sentence <span className="font-normal text-zinc-500">(English or Japanese)</span>
                </label>
                <div className="relative">
                    <textarea
                        id="input-text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        maxLength={MAX_CHARS}
                        placeholder="I didn't expect to see you here..."
                        className="w-full h-40 p-5 border border-zinc-200 rounded-2xl bg-[#fafafa] focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900 transition resize-none text-base"
                    />
                    <div className="absolute bottom-4 right-5 text-xs text-zinc-400">
                        {inputText.length} / {MAX_CHARS}
                    </div>
                </div>

                <button
                    onClick={handleTransform}
                    disabled={isLoading}
                    className={`w-full lg:w-auto px-10 py-4 bg-zinc-950 text-white rounded-xl font-medium text-base hover:bg-zinc-800 transition shadow-md flex items-center justify-center gap-3 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                    {isLoading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                            Transforming Subtext...
                        </>
                    ) : (
                        'Transform archetypes →'
                    )}
                </button>

                {error && <p className="text-red-600 bg-red-50 p-4 rounded-xl text-sm border border-red-200">{error}</p>}
            </div>

            {/* AI Results Output Layout Container */}
            {results && (
                <div className="space-y-8 animate-fadeIn">
                    <div className="flex items-center gap-3 border-b border-zinc-200 pb-5">
                        <h3 className="text-2xl font-bold tracking-tighter">Subtext Breakdown</h3>
                        <span className="text-xs text-zinc-400 uppercase tracking-widest bg-white px-3 py-1 border rounded-full">
                            Input: {results.detected_language === 'en' ? 'English' : 'Japanese'}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {/* Box 1: Text-Book Standard High Contrast Banner */}
                        <div className="md:col-span-2 lg:col-span-3 bg-zinc-900 text-zinc-50 p-8 rounded-3xl space-y-3 shadow-lg">
                            <h4 className="font-bold text-lg tracking-tight flex items-center gap-2">
                                {archetypeTitles.standard_polite}
                            </h4>
                            {/* Augmented line-height prevents hanging Furigana overlaps */}
                            <p className="text-3xl font-medium text-white leading-[2.8rem] pt-3 font-['Hiragino_Kaku_Gothic_ProN','Meiryo',sans-serif]">
                                {renderWithFurigana(results.standard_polite)}
                            </p>
                            <p className="text-sm text-zinc-400 pt-4 border-t border-zinc-700">Standard polite modern Japanese (Hyoujungo).</p>
                        </div>

                        {/* Iterative Loops: Subtext Variation Grid Cards */}
                        {Object.entries(results.archetypes).map(([key, data]) => (
                            <div key={key} className="bg-white p-7 rounded-3xl border border-zinc-100 shadow-sm space-y-3 transition hover:border-zinc-200 hover:shadow-md">
                                <h4 className="font-semibold text-base text-zinc-950 tracking-tight flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full"></span>
                                    {archetypeTitles[key]}
                                </h4>
                                {/* Augmented grid tracking & line adjustments */}
                                <p className="text-2xl font-semibold text-zinc-900 leading-[2.8rem] pt-3 min-h-[70px] font-['Hiragino_Kaku_Gothic_ProN','Meiryo',sans-serif]">
                                    {renderWithFurigana(data.japanese)}
                                </p>
                                <p className="text-sm text-zinc-600 pt-3 border-t border-zinc-100 italic">{data.nuance}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}