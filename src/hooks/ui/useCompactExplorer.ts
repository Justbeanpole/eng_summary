import { useState, useEffect } from 'react';
import type { GroupedData, Script } from '../../types';

export const useCompactExplorer = (groupedData: GroupedData[]) => {
    // Collect all category IDs safely
    const allCategoryIds = groupedData ? groupedData.map(c => c.category.id) : [];

    // Sidebar Category Expansion State
    const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

    // Initialize Expansion when groupedData loads
    useEffect(() => {
        if (expandedCategories.size === 0 && allCategoryIds.length > 0) {
            setExpandedCategories(new Set(allCategoryIds));
        }
        console.log("test")
    }, [allCategoryIds.length]);

    const toggleCategory = (catId: string) => {
        setExpandedCategories(prev => {
            const next = new Set(prev);
            if (next.has(catId)) next.delete(catId);
            else next.add(catId);
            return next;
        });
    };

    const areAnyCategoriesExpanded = expandedCategories.size > 0;

    const toggleAllCategories = () => {
        if (areAnyCategoriesExpanded) {
            setExpandedCategories(new Set());
        } else {
            setExpandedCategories(new Set(allCategoryIds));
        }
    };

    // Modal States
    const [activeScriptModal, setActiveScriptModal] = useState<Script | null>(null);
    const [activeFullScriptModal, setActiveFullScriptModal] = useState<Script | null>(null);

    // Highlight State
    const [highlightedExpId, setHighlightedExpId] = useState<string | null>(null);

    // Listen for Search Panel Events
    useEffect(() => {
        if (!groupedData) return;

        const handleHighlightEvent = (e: CustomEvent<{ expId: string, scriptId: string }>) => {
            const { expId, scriptId } = e.detail;

            // 1. Ensure the Category of this Script is expanded
            for (const group of groupedData) {
                if (group.scriptsWithExp.some(s => s.script.id === scriptId)) {
                    if (!expandedCategories.has(group.category.id)) {
                        setExpandedCategories(prev => new Set([...prev, group.category.id]));
                    }
                    break;
                }
            }

            // 2. Allow render, then scroll to the script section
            setTimeout(() => {
                const element = document.getElementById(`script-${scriptId}`);
                if (element) {
                    const offset = window.innerWidth < 768 ? 140 : 100;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - offset;

                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }

                // 3. Highlight the expression row briefly
                setHighlightedExpId(expId);
                setTimeout(() => setHighlightedExpId(null), 2000);
            }, 100);
        };

        window.addEventListener('highlight-expression' as any, handleHighlightEvent);
        return () => window.removeEventListener('highlight-expression' as any, handleHighlightEvent);
    }, [expandedCategories, groupedData]);

    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, scriptId: string) => {
        e.preventDefault();
        const element = document.getElementById(`script-${scriptId}`);
        if (element) {
            const offset = window.innerWidth < 768 ? 140 : 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return {
        expandedCategories,
        toggleCategory,
        areAnyCategoriesExpanded,
        toggleAllCategories,
        activeScriptModal,
        setActiveScriptModal,
        activeFullScriptModal,
        setActiveFullScriptModal,
        highlightedExpId,
        handleAnchorClick
    };
};
