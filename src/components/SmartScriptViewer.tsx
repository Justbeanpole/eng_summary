import React, { useMemo, useState, useEffect } from 'react';
import type { ScriptLine, Expression } from '../types';
import { Edit2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

function escapeRegExp(string: string) {
    return string.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
}

interface SmartScriptViewerProps {
    lines: ScriptLine[];
    expressions: Expression[];
    onEditExpression?: (id: string, newMeaning: string) => void;
}

export const SmartScriptViewer: React.FC<SmartScriptViewerProps> = ({ lines, expressions, onEditExpression }) => {
    const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

    useEffect(() => {
        const handleOutsideClick = () => setActiveTooltip(null);
        document.addEventListener('click', handleOutsideClick);
        return () => document.removeEventListener('click', handleOutsideClick);
    }, []);

    // Sort by length desc to prioritize longer matches
    const sortedExpressions = useMemo(() => {
        return [...expressions].sort((a, b) => (b.match_exp || b.base_exp).length - (a.match_exp || a.base_exp).length);
    }, [expressions]);

    const { globalPattern, expRegexes } = useMemo(() => {
        if (sortedExpressions.length === 0) return { globalPattern: null, expRegexes: [] };

        const expRegexes = sortedExpressions.map(exp => {
            const parts = (exp.match_exp || exp.base_exp).split('*').map((p: string) => escapeRegExp(p.trim()));
            // Allow 0-3 words between parts
            const patternString = `\\b${parts.join('(?:\\s+\\w+){0,3}\\s+')}\\b`;
            return {
                exp,
                regex: new RegExp(`^${patternString}$`, 'i'),
                searchRegex: new RegExp(patternString, 'i')
            };
        });

        const patterns = expRegexes.map(er => er.searchRegex.source);
        const globalPattern = new RegExp(`(${patterns.join('|')})`, 'gi');

        return { globalPattern, expRegexes };
    }, [sortedExpressions]);

    const renderLine = (line: ScriptLine) => {
        if (!globalPattern) {
            return <span>{line.eng_text}</span>;
        }

        const chunks = line.eng_text.split(globalPattern);

        return (
            <div className="mb-2">
                <p className="font-medium text-gray-900 leading-relaxed">
                    {chunks.map((chunk: string, i: number) => {
                        if (i % 2 === 0) return <span key={i}>{chunk}</span>;

                        const match = expRegexes.find(er => er.regex.test(chunk));
                        if (!match) return <span key={i}>{chunk}</span>;

                        const matchId = `${line.id}-${i}`;
                        const isActive = activeTooltip === matchId;

                        return (
                            <span key={i} className="relative inline-block">
                                <mark
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveTooltip(isActive ? null : matchId);
                                    }}
                                    className={cn(
                                        "highlight-base",
                                        isActive && "highlight-active",
                                        !isActive && "hover:highlight-hover"
                                    )}
                                >
                                    {chunk}
                                </mark>

                                {isActive && (
                                    <div
                                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[280px] bg-gray-900 text-white text-sm rounded-lg shadow-xl p-3 z-10 animate-fade-in"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <div className="flex justify-between items-start gap-4">
                                            <div>
                                                <p className="font-bold text-blue-300 mb-1">{match.exp.base_exp}</p>
                                                <p className="text-gray-100 font-medium">{match.exp.meaning}</p>
                                            </div>
                                            {onEditExpression && (
                                                <button
                                                    onClick={() => {
                                                        const newMeaning = prompt("Edit meaning:", match.exp.meaning);
                                                        if (newMeaning) onEditExpression(match.exp.id, newMeaning);
                                                    }}
                                                    className="text-gray-400 hover:text-white transition-colors p-1"
                                                    aria-label="Edit expression"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-spacing-4 border-[6px] border-transparent border-t-gray-900"></div>
                                    </div>
                                )}
                            </span>
                        );
                    })}
                </p>
                <p className="text-gray-500 text-[15px] mt-1.5">{line.kor_text}</p>
            </div>
        );
    };

    return (
        <div className="w-full max-w-3xl mx-auto md:p-2 pb-32">
            <div className="space-y-4">
                {lines.map(line => (
                    <div key={line.id} className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                        {renderLine(line)}
                    </div>
                ))}
            </div>
        </div>
    );
};
