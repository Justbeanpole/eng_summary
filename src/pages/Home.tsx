import React, { useState } from 'react';
import { CompactExplorer } from '../components/CompactExplorer';
import { FloatingSearch } from '../components/FloatingSearch';
import { SmartScriptViewer } from '../components/SmartScriptViewer';
import { useGroupedData, useScriptDetails } from '../hooks/queries/useArchiveQueries';
import { ArrowLeft } from 'lucide-react';

export const Home = () => {
  const [activeScriptId, setActiveScriptId] = useState<string | null>(null);

  // Prefetch grouped data for the explorer
  const { data: groupedData = [], isLoading: isLoadingGroupedData } = useGroupedData();

  // Fetch specific script details only if a script is selected
  const { data: scriptDetails, isLoading: isLoadingScript } = useScriptDetails(activeScriptId!);

  return (
    <div className="min-h-screen pt-8 pb-24 bg-gray-50/50 relative">
      <header className="max-w-7xl mx-auto px-4 md:px-6 mb-4 flex items-center justify-between pb-4">
        {activeScriptId && (
          <button
            onClick={() => setActiveScriptId(null)}
            className="flex items-center gap-1.5 p-2 px-3 text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors text-xs font-semibold shrink-0"
          >
            <ArrowLeft size={14} />
          </button>
        )}
      </header>

      {activeScriptId && scriptDetails ? (
        <div className="max-w-3xl mx-auto px-4 md:px-6 animate-fade-in relative pt-4">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-gray-900 pl-0 md:pl-4 min-w-0">{scriptDetails.script.title}</h2>
          </div>
          <SmartScriptViewer lines={scriptDetails.lines} expressions={scriptDetails.expressions} />
        </div>
      ) : activeScriptId && isLoadingScript ? (
        <div className="flex items-center justify-center pt-20">
          <div className="animate-pulse text-gray-400 font-medium">Loading Script...</div>
        </div>
      ) : (
        <>
          <FloatingSearch />
          {isLoadingGroupedData ? (
            <div className="flex items-center justify-center pt-20">
              <div className="animate-pulse text-gray-400 font-medium">Loading Archive...</div>
            </div>
          ) : (
            <CompactExplorer 
              groupedData={groupedData} 
              onViewFullScreen={(scriptId) => {
                setActiveScriptId(scriptId);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
          )}
        </>
      )}
    </div>
  );
};
