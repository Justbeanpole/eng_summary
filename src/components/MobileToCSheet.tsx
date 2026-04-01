import React, { useState, useEffect } from 'react';
import { LayoutList, X, ChevronDown } from 'lucide-react';
import type { GroupedData } from '../types';

interface MobileToCSheetProps {
    groupedData: GroupedData[];
    handleAnchorClick: (e: React.MouseEvent<HTMLAnchorElement>, scriptId: string) => void;
}

export const MobileToCSheet: React.FC<MobileToCSheetProps> = ({ groupedData, handleAnchorClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
        new Set(groupedData.map(g => g.category.id))
    );

    // Prevent body scroll when bottom sheet is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const toggleCategory = (catId: string) => {
        setExpandedCategories(prev => {
            const next = new Set(prev);
            if (next.has(catId)) next.delete(catId);
            else next.add(catId);
            return next;
        });
    };

    const handleScriptClick = (e: React.MouseEvent<HTMLAnchorElement>, scriptId: string) => {
        handleAnchorClick(e, scriptId);
        setIsOpen(false);
    };

    return (
        <div className="md:hidden">
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed right-6 z-40 bg-blue-600 text-white p-3.5 rounded-full shadow-xl hover:bg-blue-700 transition-all duration-300 ${isOpen ? 'bottom-[-100px] opacity-0 pointer-events-none' : 'bottom-6 opacity-100'
                    }`}
                aria-label="Open Table of Contents"
            >
                <LayoutList size={24} />
            </button>

            {/* Backdrop Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsOpen(false)}
            />

            {/* Bottom Sheet */}
            <div
                className={`fixed bottom-0 left-0 w-full bg-white rounded-t-[2rem] shadow-2xl z-50 transition-transform duration-300 ease-in-out transform flex flex-col ${isOpen ? 'translate-y-0' : 'translate-y-full'
                    }`}
                style={{ maxHeight: '75vh' }}
            >
                {/* Drag Handle & Header */}
                <div className="flex-shrink-0 pt-4 pb-2 px-6 flex flex-col items-center border-b border-gray-100">
                    <div className="w-12 h-1.5 bg-gray-200 rounded-full mb-4" />
                    <div className="w-full flex justify-between items-center">
                        <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                            <LayoutList size={20} className="text-blue-600" /> 목차 (ToC)
                        </h3>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto px-6 py-4 flex-1 overscroll-contain">
                    <nav className="space-y-4">
                        {groupedData.map(({ category, scriptsWithExp }) => {
                            const isExpanded = expandedCategories.has(category.id);

                            return (
                                <div key={category.id} className="select-none text-left">
                                    <div
                                        className="flex items-center justify-between cursor-pointer py-2 text-gray-800 active:bg-gray-50 rounded-lg transition-colors group"
                                        onClick={() => toggleCategory(category.id)}
                                    >
                                        <span className="font-bold text-base text-gray-900">{category.name}</span>
                                        <ChevronDown 
                                            size={20} 
                                            className={`text-gray-400 group-hover:text-blue-500 transition-transform duration-300 ease-in-out ${isExpanded ? 'rotate-0' : '-rotate-90'}`} 
                                        />
                                    </div>

                                    <div
                                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                                            isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="mt-1 ml-2 border-l-2 border-gray-100 pl-4 space-y-2 py-2">
                                                {scriptsWithExp.map(({ script }) => (
                                                    <a
                                                        key={script.id}
                                                        href={`#script-${script.id}`}
                                                        onClick={(e) => handleScriptClick(e, script.id)}
                                                        className="flex items-center justify-between py-2 text-sm text-gray-600 hover:text-blue-600 active:bg-blue-50/50 rounded transition-colors"
                                                    >
                                                        <span className="truncate pr-4 font-medium">{script.title}</span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </div>
    );
};
