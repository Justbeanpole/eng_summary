import React, { useMemo } from 'react';
import type { Expression } from '../mockData';

function escapeRegExp(string: string) {
    return string.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
}

interface HighlightedSentenceProps {
    text: string;
    expression: Expression;
}

export const HighlightedSentence: React.FC<HighlightedSentenceProps> = ({ text, expression }) => {
    const { globalPattern, regex } = useMemo(() => {
        const parts = expression.match_exp.split('*').map(p => escapeRegExp(p.trim()));
        const patternString = `\\b${parts.join('(?:\\s+\\w+){0,3}\\s+')}\\b`;
        const regex = new RegExp(`^${patternString}$`, 'i');
        const searchRegex = new RegExp(patternString, 'i');
        const globalPattern = new RegExp(`(${searchRegex.source})`, 'gi');

        return { globalPattern, regex };
    }, [expression]);

    if (!globalPattern) {
        return <span>{text}</span>;
    }

    const chunks = text.split(globalPattern);

    return (
        <span className="font-medium text-gray-900 leading-relaxed text-sm">
            {chunks.map((chunk, i) => {
                if (i % 2 === 0) return <span key={i}>{chunk}</span>;

                const match = regex.test(chunk);
                if (!match) return <span key={i}>{chunk}</span>;

                return (
                    <mark key={i} className="highlight-base highlight-active text-white">
                        {chunk}
                    </mark>
                );
            })}
        </span>
    );
};
