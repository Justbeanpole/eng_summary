import { mockCategories, mockScripts, mockExpressions, mockLines } from '../mockData';
import type { Script, Expression, ScriptLine, GroupedData } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchGroupedData = async (): Promise<GroupedData[]> => {
    await delay(300); // UI Loading indicator preview
    const groupedData: GroupedData[] = mockCategories.map(category => {
        const categoryScripts = mockScripts.filter(s => s.category_id === category.id) as Script[];
        const scriptsWithExp = categoryScripts.map(script => ({
            script,
            expressions: mockExpressions.filter(exp => exp.script_id === script.id) as Expression[]
        }));
        return { category, scriptsWithExp };
    }).filter(group => group.scriptsWithExp.length > 0);
    return groupedData;
};

export const fetchScriptDetails = async (scriptId: string) => {
    await delay(200);
    const lines = mockLines.filter(l => l.script_id === scriptId) as ScriptLine[];
    const expressions = mockExpressions.filter(e => e.script_id === scriptId) as Expression[];
    const script = mockScripts.find(s => s.id === scriptId) as Script | undefined;
    
    if (!script) throw new Error('Script not found');
    return { script, lines, expressions };
};

export const fetchSearchExpressions = async (query: string) => {
    await delay(150);
    if (!query.trim()) return [];
    
    const lowerQuery = query.toLowerCase();
    const matchedExps = mockExpressions.filter(exp =>
        exp.base_exp.toLowerCase().includes(lowerQuery) ||
        exp.meaning.toLowerCase().includes(lowerQuery)
    ) as Expression[];

    return matchedExps.map(exp => {
        const script = mockScripts.find(s => s.id === exp.script_id) as Script;
        return { expression: exp, script };
    });
};

export const fetchScriptSentences = async (scriptId: string): Promise<ScriptLine[]> => {
    await delay(100);
    return mockLines.filter(l => l.script_id === scriptId) as ScriptLine[];
};
