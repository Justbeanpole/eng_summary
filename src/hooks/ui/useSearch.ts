import { useState, useEffect, useRef } from 'react';
import { useSearchQuery } from '../queries/useArchiveQueries';
import type { Expression, Script } from '../../types';

export interface SearchResult {
    expression: Expression;
    script: Script;
}

export const useSearch = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Debounce logic for React Query
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(inputValue);
        }, 300);
        return () => clearTimeout(timer);
    }, [inputValue]);

    const { data = [], isLoading } = useSearchQuery(debouncedQuery);

    // Type casting because API mock returns structure matching SearchResult
    const results = data as SearchResult[];

    // Handle global Cmd+F / Ctrl+F shortcut
    useEffect(() => {
        const handleGlobalKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
                e.preventDefault();
                setIsExpanded(prevExpanded => {
                    if (prevExpanded) {
                        if (document.activeElement === inputRef.current) {
                            setTimeout(() => setInputValue(''), 200);
                            return false;
                        } else {
                            inputRef.current?.focus();
                            return true;
                        }
                    } else {
                        setTimeout(() => inputRef.current?.focus(), 100);
                        return true;
                    }
                });
            }
        };

        window.addEventListener('keydown', handleGlobalKeyDown);
        return () => window.removeEventListener('keydown', handleGlobalKeyDown);
    }, []);

    // Handle clicking outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                collapseSearch();
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                collapseSearch();
            }
        };

        if (isExpanded) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
            setTimeout(() => inputRef.current?.focus(), 100);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isExpanded]);

    const collapseSearch = () => {
        setIsExpanded(false);
        setTimeout(() => setInputValue(''), 200);
    };

    const handleSelectResult = (result: SearchResult) => {
        collapseSearch();
        const event = new CustomEvent('highlight-expression', {
            detail: {
                expId: result.expression.id,
                scriptId: result.script.id
            }
        });
        window.dispatchEvent(event);
    };

    return {
        isExpanded,
        setIsExpanded,
        inputValue,
        setInputValue,
        results,
        isLoading,
        containerRef,
        inputRef,
        collapseSearch,
        handleSelectResult
    };
};
