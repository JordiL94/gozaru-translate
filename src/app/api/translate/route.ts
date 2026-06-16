import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { Redis } from '@upstash/redis';

// Initialize the Google Gen AI SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Initialize Upstash Redis via safe stateless HTTP calls
const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

export async function POST(request: Request) {
    try {
        const { text } = await request.json();

        // 1. Guardrail: Client-Side Input Character Boundary
        if (!text || text.length > 250) {
            return NextResponse.json(
                { error: 'Input text must be between 1 and 250 characters.' },
                { status: 400 }
            );
        }

        // 2. Guardrail: Upstash Redis Server-Side IP Rate Limiting
        const forwardedFor = request.headers.get('x-forwarded-for');
        // Isolate the real client IP from the proxy chain, fallback to local loopback
        const rawIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1';

        const rateLimitKey = `rate_limit:${rawIp}`;

        // Atomically increment the count
        const requestsCount = await redis.incr(rateLimitKey);

        // If it's a brand new key window, lock its lifespan to 1 hour (3600 seconds)
        if (requestsCount === 1) {
            await redis.expire(rateLimitKey, 3600);
        }

        // Cap free anonymous users at 15 requests per hour
        if (requestsCount > 15) {
            return NextResponse.json(
                { error: 'Hourly free limit reached. Please wait or upgrade your plan.' },
                { status: 429 }
            );
        }

        // 3. Execution payload to Gemini Engine
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: `Transform the following text into the structured archetypes: "${text}"`,
            config: {
                systemInstruction:
                    "You are a master Japanese linguist and cultural translator. " +
                    "Analyze the input text (which could be in English or natural Japanese), correct any minor typos, " +
                    "and rewrite/translate it into the specific Japanese regional dialects and role languages (yakuwarigo) requested in the schema.",
                responseMimeType: 'application/json',
                responseSchema: {
                    type: 'object',
                    description: 'A structured linguistic breakdown of an input sentence translated across popular Japanese media archetypes.',
                    properties: {
                        detected_language: {
                            type: 'string',
                            enum: ['en', 'ja'],
                            description: 'The dominant language code of the raw user input text.'
                        },
                        standard_polite: {
                            type: 'string',
                            description: 'The textbook baseline translation using standard modern Japanese (Hyoujungo) and polite verb forms (-masu/-desu). Every single Kanji or Kanji compound word MUST be immediately followed by its Hiragana reading in square brackets, like: 漢字[かんじ] or お前[まえ]. Do not leave any Kanji un-bracketed.'
                        },
                        archetypes: {
                            type: 'object',
                            description: 'Container holding the 5 stylistic variations of the input sentence.',
                            properties: {
                                delinquent: {
                                    type: 'object',
                                    description: 'Exaggerated rough thug/yankee street speech common in Shonen battle manga and delinquent subcultures.',
                                    properties: {
                                        japanese: {
                                            type: 'string',
                                            description: 'The rewritten text using rough pronouns (omee/ore), rolled Rs, and aggressive imperative endings (-ero, -enna, -ndayo). Every single Kanji or Kanji compound word MUST be immediately followed by its Hiragana reading in square brackets, like: 漢字[かんじ] or お前[まえ].'
                                        },
                                        nuance: {
                                            type: 'string',
                                            description: 'A 1-sentence English explanation highlighting the specific slang, dropped characters, or aggressive suffixes used.'
                                        }
                                    },
                                    required: ['japanese', 'nuance']
                                },
                                samurai: {
                                    type: 'object',
                                    description: 'Archaic, dramatic historic warrior speech typical of Edo/Sengoku period pieces, Jidaigeki films, and fantasy samurai.',
                                    properties: {
                                        japanese: {
                                            type: 'string',
                                            description: 'The sentence using traditional vocabulary and classical copulas (e.g., "de gozaru", archaic negative "nu", personal pronoun "sessha"). Every single Kanji or Kanji compound word MUST be immediately followed by its Hiragana reading in square brackets, like: 漢字[かんじ] or お前[まえ].'
                                        },
                                        nuance: {
                                            type: 'string',
                                            description: 'A 1-sentence English breakdown analyzing the classical grammar particle substitutions.'
                                        }
                                    },
                                    required: ['japanese', 'nuance']
                                },
                                kansai: {
                                    type: 'object',
                                    description: 'Authentic Osaka/Kansai regional dialect (Kansai-ben), famous for its melodic cadence and casual warmth.',
                                    properties: {
                                        japanese: {
                                            type: 'string',
                                            description: 'The sentence mapping standard endings to classic Kansai equivalents (e.g., swapping "da" for "ya", negative "nai" for "hen", "da yo" for "nen"). Every single Kanji or Kanji compound word MUST be immediately followed by its Hiragana reading in square brackets, like: 漢字[かんじ] or お前[まえ].'
                                        },
                                        nuance: {
                                            type: 'string',
                                            description: 'A 1-sentence English summary identifying the regional particle shifts unique to Osaka/Kyoto speech.'
                                        }
                                    },
                                    required: ['japanese', 'nuance']
                                },
                                anime_heroine: {
                                    type: 'object',
                                    description: 'Exaggerated, highly expressive, traditional feminine archetype used in classic anime and slice-of-life light novels.',
                                    properties: {
                                        japanese: {
                                            type: 'string',
                                            description: 'The sentence written with gentle, highly soft feminine markers, soft question particles, and classic sentence-ending decorations (e.g., "wa", "no yo", "kashira"). Every single Kanji or Kanji compound word MUST be immediately followed by its Hiragana reading in square brackets, like: 漢字[かんじ] or お前[まえ].'
                                        },
                                        nuance: {
                                            type: 'string',
                                            description: 'A 1-sentence English note clarifying how the chosen particles soften the tone compared to standard speech.'
                                        }
                                    },
                                    required: ['japanese', 'nuance']
                                },
                                shibuya_gyaru: {
                                    type: 'object',
                                    description: 'Hyper-modern casual youth/street trend speech, heavily drawing from digital culture, subverted vocab, and contemporary slang.',
                                    properties: {
                                        japanese: {
                                            type: 'string',
                                            description: 'The text heavily adapted with trendy abbreviations, emphatic internet particles (e.g., ~shi, kusa, maji, tehka), and modern Tokyo youth cadence. Every single Kanji or Kanji compound word MUST be immediately followed by its Hiragana reading in square brackets, like: 漢字[かんじ] or お前[まえ].'
                                        },
                                        nuance: {
                                            type: 'string',
                                            description: 'A 1-sentence English translation of the current buzzwords or text abbreviations deployed.'
                                        }
                                    },
                                    required: ['japanese', 'nuance']
                                }
                            },
                            required: ['delinquent', 'samurai', 'kansai', 'anime_heroine', 'shibuya_gyaru']
                        }
                    },
                    required: ['detected_language', 'standard_polite', 'archetypes']
                }
            }
        });

        if (!response.text) {
            throw new Error('Empty response string returned from GenAI engine.');
        }

        // Safely deliver parsed JSON directly to your frontend UI layout components
        const dialectData = JSON.parse(response.text);
        return NextResponse.json(dialectData);

    } catch (error) {
        console.error('API Translation Endpoint Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error processing your transformation request.' },
            { status: 500 }
        );
    }
}