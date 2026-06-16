import React from 'react';

/**
 * Converts bracketed text chunks into HTML <ruby> elements.
 * Uses a strict Kanji Unicode range to prevent greedy Hiragana parsing.
 */
export const renderWithFurigana = (text: string) => {
    const regex = /([\u4e00-\u9fff々ヶ]+)\[([^\]]+)\]/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    regex.lastIndex = 0;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.substring(lastIndex, match.index));
        }

        const [_, kanji, reading] = match;

        parts.push(
            <ruby key={match.index} className="tracking-normal [ruby-align:center] font-['Hiragino_Kaku_Gothic_ProN','Meiryo',sans-serif]">
                {kanji}
                <rt className="text-[11px] text-zinc-400 font-normal tracking-normal select-none pb-[2px] font-['Hiragino_Kaku_Gothic_ProN','Meiryo',sans-serif]">
                    {reading}
                </rt>
            </ruby>
        );

        lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
        parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
};