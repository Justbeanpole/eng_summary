import React from 'react';
import { Search, X } from 'lucide-react';
import { useSearch } from '../hooks/ui/useSearch';

export const FloatingSearch: React.FC = () => {
    const {
        isExpanded,
        setIsExpanded,
        inputValue,
        setInputValue,
        results,
        isLoading,
        containerRef,
        inputRef,
        handleSelectResult
    } = useSearch();

    return (
        <div
            ref={containerRef}
            className={`fixed top-4 md:top-6 right-4 md:right-6 z-50 flex flex-col items-end transition-all duration-300 ease-in-out ${isExpanded ? 'w-[calc(100vw-32px)] sm:w-80 md:w-96' : 'w-12 md:w-14'
                }`}
        >
            {/* Main Search Input / Button Element */}
            <div
                className={`relative flex items-center bg-white shadow-lg overflow-hidden border transition-all duration-300 ${isExpanded
                    ? 'w-full rounded-2xl border-blue-200 ring-4 ring-blue-50/50 h-12 md:h-14'
                    : 'w-12 md:w-14 h-12 md:h-14 rounded-full border-gray-200 hover:border-blue-300 hover:shadow-xl cursor-pointer hover:bg-blue-50/50'
                    }`}
                onClick={() => !isExpanded && setIsExpanded(true)}
            >
                <div className={`flex items-center justify-center shrink-0 transition-all duration-300 ${isExpanded ? 'w-12 text-blue-500' : 'w-full text-gray-500 hover:text-blue-600'}`}>
                    <Search size={isExpanded ? 20 : 22} />
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    className={`flex-1 bg-transparent border-0 py-2 pr-4 text-[15px] md:text-base focus:outline-none placeholder-gray-400 transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                    placeholder="Search..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />

                {isExpanded && inputValue && (
                    <button
                        onClick={(e) => { e.stopPropagation(); setInputValue(''); inputRef.current?.focus(); }}
                        className="p-2 mr-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Dropdown Results */}
            <div
                className={`absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-200 origin-top ${isExpanded && inputValue.trim() ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
                    }`}
            >
                <div className="max-h-[60vh] md:max-h-96 overflow-y-auto overscroll-contain p-2">
                    {isLoading ? (
                        <div className="py-8 text-center text-sm text-gray-400 animate-pulse">Searching...</div>
                    ) : results.length === 0 ? (
                        <div className="py-8 text-center text-sm text-gray-500">
                            No results found for "<span className="font-medium text-gray-900">{inputValue}</span>"
                        </div>
                    ) : (
                        <ul className="space-y-1">
                            {results.map((result) => (
                                <li key={result.expression.id}>
                                    <button
                                        onClick={() => handleSelectResult(result)}
                                        className="w-full text-left p-3 rounded-lg hover:bg-blue-50/80 focus:bg-blue-50/80 transition-colors flex flex-col sm:items-start justify-center gap-1 group"
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <p className="font-bold text-gray-900 text-sm md:text-base group-hover:text-blue-700 transition-colors">
                                                {result.expression.base_exp}
                                            </p>
                                            <div className="text-[10px] md:text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded truncate max-w-[120px] group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors ml-2">
                                                {result.script.title}
                                            </div>
                                        </div>
                                        <p className="text-xs md:text-sm text-gray-500 truncate w-full">
                                            {result.expression.meaning}
                                        </p>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <div className="bg-gray-50 px-3 py-2 border-t border-gray-100 text-[10px] text-gray-400 flex justify-between items-center rounded-b-xl hidden md:flex">
                    <span>Press <kbd className="px-1 border rounded bg-white font-sans text-gray-500">ESC</kbd> to close</span>
                </div>
            </div>
        </div>
    );
};
