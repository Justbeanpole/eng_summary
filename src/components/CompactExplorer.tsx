import React from 'react';
import { ExternalLink, BookOpen, ChevronDown, X, Maximize2, Scroll } from 'lucide-react';
import { MobileToCSheet } from './MobileToCSheet';
import { useCompactExplorer } from '../hooks/ui/useCompactExplorer';
import { useScriptSentences } from '../hooks/queries/useArchiveQueries';
import type { GroupedData } from '../types';

interface CompactExplorerProps {
    groupedData: GroupedData[];
    onViewFullScreen?: (scriptId: string) => void;
}

export const CompactExplorer: React.FC<CompactExplorerProps> = ({ groupedData, onViewFullScreen }) => {
    const {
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
    } = useCompactExplorer(groupedData);

    const modalScriptId = activeScriptModal?.id || activeFullScriptModal?.id || null;
    const { data: sentences = [], isLoading: isLoadingSentences } = useScriptSentences(modalScriptId);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 flex flex-col md:flex-row md:gap-5 lg:gap-8 items-start relative pb-32">

            {/* Mobile Bottom Sheet Navigation (Hidden on Desktop) */}
            <MobileToCSheet
                groupedData={groupedData}
                handleAnchorClick={handleAnchorClick}
            />

            {/* Table of Contents - Hidden on Mobile, Sticky on Desktop */}
            <aside className="hidden md:block w-full md:w-[30%] lg:w-72 md:min-w-[220px] flex-shrink md:sticky md:top-24 md:self-start md:max-h-[calc(100vh-8rem)] z-10 bg-gray-50/50 md:bg-transparent border-b md:border-b-0">
                <div dir="rtl" className="h-full pr-3 max-h-[calc(100vh-8rem)] overflow-y-auto w-full pb-6 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <div dir="ltr" className="md:pl-5 -mx-4 px-4 md:mx-0 md:px-0 h-full">
                        <div className="flex items-center justify-between mb-4 md:mb-6">
                            <h3 className="font-bold text-gray-900 uppercase text-xs tracking-wider flex items-center gap-2">
                                <BookOpen size={16} className="text-blue-600" /> TABLE OF CONTENTS
                            </h3>

                            {/* Unified Toggle Button */}
                            <button
                                onClick={toggleAllCategories}
                                className="flex items-center justify-center p-1.5 text-gray-500 hover:text-blue-600 hover:rounded-full transition-all shrink-0"
                                title={areAnyCategoriesExpanded ? "모두 접기" : "모두 펼치기"}
                            >
                                <ChevronDown
                                    size={18}
                                    strokeWidth={2.5}
                                    className={`transition-transform duration-300 ease-in-out ${areAnyCategoriesExpanded ? 'rotate-180 text-blue-600' : 'rotate-0'}`}
                                />
                            </button>
                        </div>

                        <nav className="space-y-3 md:space-y-4">
                            {groupedData.map(({ category, scriptsWithExp }) => {
                                const isExpanded = expandedCategories.has(category.id);
                                return (
                                    <div key={category.id} className="select-none text-left">
                                        <div
                                            className="flex items-center justify-between cursor-pointer py-1.5 md:py-1 text-gray-800 hover:text-blue-600 transition-colors bg-white md:bg-transparent px-2 md:px-0 rounded-md border border-gray-100 md:border-none shadow-sm md:shadow-none mb-1 md:mb-0 group"
                                            onClick={() => toggleCategory(category.id)}
                                        >
                                            <span className="font-semibold text-[15px]">{category.name}</span>
                                            <ChevronDown
                                                size={18}
                                                className={`text-gray-400 group-hover:text-blue-500 transition-transform duration-300 ease-in-out ${isExpanded ? 'rotate-0' : '-rotate-90'}`}
                                            />
                                        </div>

                                        <div
                                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="mt-1 md:mt-1.5 ml-2 border-l-2 border-gray-100 pl-3 space-y-1 py-1">
                                                    {scriptsWithExp.map(({ script }) => (
                                                        <a
                                                            key={script.id}
                                                            href={`#script-${script.id}`}
                                                            onClick={(e) => handleAnchorClick(e, script.id)}
                                                            className="block py-1.5 md:py-1 px-2 text-[13px] text-gray-600 md:text-gray-500 hover:text-blue-600 hover:bg-blue-50/50 rounded transition-colors truncate"
                                                            title={script.title}
                                                        >
                                                            {script.title}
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
            </aside>

            {/* Vertical Layout Divider */}
            <div className="hidden md:block w-px bg-gray-200 self-stretch shrink-0 mt-8" />

            {/* Main Content: Grouped Expressions */}
            <main className="flex-1 min-w-0 w-full mb-20 mt-4 md:mt-0">
                {groupedData.map(({ category, scriptsWithExp }) => (
                    <div key={category.id} className="mb-16">
                        <div className="mb-8 border-b-2 border-gray-900 pb-3">
                            <h1 className="text-3xl font-extrabold text-gray-900">{category.name}</h1>
                        </div>

                        <div className="space-y-12 pl-0 lg:pl-4 border-l-0">
                            {scriptsWithExp.map(({ script, expressions }) => (
                                <section key={script.id} id={`script-${script.id}`} className="scroll-mt-24">
                                    {/* Script Section Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-2 gap-3">
                                        <h2 className="text-xl font-bold text-gray-800 pr-4 flex items-center gap-2">
                                            <span className="text-blue-500">•</span> {script.title}
                                        </h2>

                                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                                            {/* View Example Sentences Button */}
                                            <button
                                                className="flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-800 transition-colors bg-teal-50 hover:bg-teal-100 py-1.5 px-3 rounded-full"
                                                onClick={() => setActiveScriptModal(script)}
                                            >
                                                <BookOpen size={14} />
                                                <span>예문 보기</span>
                                            </button>

                                            {/* View Full Script Modal Button */}
                                            <button
                                                className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors bg-blue-50 hover:bg-blue-100 py-1.5 px-3 rounded-full"
                                                onClick={() => setActiveFullScriptModal(script)}
                                            >
                                                <span>전체 스크립트</span>
                                                <ExternalLink size={14} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Compact Table / List for Expressions */}
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden text-sm md:text-base">
                                        <div className="divide-y divide-gray-100">
                                            {expressions.length === 0 ? (
                                                <div className="py-6 px-5 text-gray-400 text-sm italic text-center">
                                                    No expressions added yet.
                                                </div>
                                            ) : (
                                                expressions.map(exp => {
                                                    const isHighlighted = highlightedExpId === exp.id;

                                                    return (
                                                        <div
                                                            key={exp.id}
                                                            className={`grid grid-cols-12 py-3 px-4 md:px-5 items-center transition-colors ${isHighlighted ? 'animate-blink-bg' : 'hover:bg-blue-50/20'}`}
                                                        >
                                                            <div className="col-span-12 md:col-span-4 font-bold text-gray-900 pr-4">
                                                                {exp.base_exp}
                                                            </div>
                                                            <div className="col-span-12 md:col-span-8 text-gray-600 pr-2 mt-1 md:mt-0 leading-relaxed">
                                                                {exp.meaning}
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            )}
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>
                ))}
            </main>

            {/* Example Sentences Modal */}
            {activeScriptModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden">

                        <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-100 bg-gray-50/50">
                            <div>
                                <h3 className="text-sm md:text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <BookOpen size={18} strokeWidth={2.5} />
                                    {activeScriptModal.title}
                                </h3>
                                <p className="text-xs text-gray-500 mt-1">이 스크립트 주제에 대한 관련 예문들입니다.</p>
                            </div>
                            <button
                                onClick={() => setActiveScriptModal(null)}
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-3 md:space-y-4">
                            {isLoadingSentences ? (
                                <div className="text-center py-10 md:py-12 text-gray-400 animate-pulse">Loading...</div>
                            ) : sentences.length === 0 ? (
                                <div className="text-center py-10 md:py-12 text-gray-400">
                                    <BookOpen size={40} className="mx-auto mb-4 opacity-20" />
                                    <p className="text-sm md:text-base">현재 등록된 예문이 없습니다.</p>
                                </div>
                            ) : (
                                sentences.map(line => (
                                    <div key={line.id} className="p-3 md:p-4 rounded-xl bg-gray-50 border border-gray-100">
                                        <p className="font-medium text-gray-900 leading-relaxed mb-1.5 text-sm md:text-base">{line.eng_text}</p>
                                        <p className="text-gray-500 text-xs md:text-sm">{line.kor_text}</p>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-3 md:p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                            <button
                                onClick={() => setActiveScriptModal(null)}
                                className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-gray-800 transition-colors"
                            >
                                닫기
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Full Script Modal */}
            {activeFullScriptModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden">

                        <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-100 bg-gray-50/50">
                            <div>
                                <h3 className="text-sm md:text-lg font-bold text-gray-900 flex items-center gap-2">
                                    <Scroll size={18} strokeWidth={2.5} />
                                    {activeFullScriptModal.title}
                                </h3>
                                <p className="text-xs text-gray-500 mt-1">스크립트 전문을 확인하세요.</p>
                            </div>
                            <div className="flex items-center gap-2">
                                {onViewFullScreen && (
                                    <button
                                        onClick={() => {
                                            setActiveFullScriptModal(null);
                                            onViewFullScreen(activeFullScriptModal.id);
                                        }}
                                        className="flex items-center gap-1.5 p-2 px-3 text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors text-xs font-semibold"
                                    >
                                        <Maximize2 size={14} />
                                        <span className="hidden sm:inline">전체 화면으로 보기</span>
                                    </button>
                                )}
                                <button
                                    onClick={() => setActiveFullScriptModal(null)}
                                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                            {isLoadingSentences ? (
                                <div className="text-center py-10 md:py-12 text-gray-400 animate-pulse">Loading...</div>
                            ) : sentences.length === 0 ? (
                                <div className="text-center py-10 md:py-12 text-gray-400">
                                    <BookOpen size={40} className="mx-auto mb-4 opacity-20" />
                                    <p className="text-sm md:text-base">현재 등록된 스크립트가 없습니다.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {sentences.map(line => (
                                        <div key={line.id} className="pb-4 border-b border-gray-100 last:border-0">
                                            <p className="font-semibold text-gray-900 leading-relaxed md:text-lg mb-2">{line.eng_text}</p>
                                            <p className="text-gray-500 text-sm md:text-base">{line.kor_text}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="p-3 md:p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                            <button
                                onClick={() => setActiveFullScriptModal(null)}
                                className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-gray-800 transition-colors"
                            >
                                닫기
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
