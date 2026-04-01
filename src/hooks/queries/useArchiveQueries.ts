import { useQuery } from '@tanstack/react-query';
import { fetchGroupedData, fetchScriptDetails, fetchSearchExpressions, fetchScriptSentences } from '../../api/archiveApi';

export const archiveKeys = {
    all: ['archive'] as const,
    groupedData: () => [...archiveKeys.all, 'groupedData'] as const,
    scriptDetails: (scriptId: string) => [...archiveKeys.all, 'scriptDetails', scriptId] as const,
    search: (query: string) => [...archiveKeys.all, 'search', query] as const,
    scriptSentences: (scriptId: string) => [...archiveKeys.all, 'scriptSentences', scriptId] as const,
};

export const useGroupedData = () => {
    return useQuery({
        queryKey: archiveKeys.groupedData(),
        queryFn: fetchGroupedData,
    });
};

export const useScriptDetails = (scriptId: string) => {
    return useQuery({
        queryKey: archiveKeys.scriptDetails(scriptId),
        queryFn: () => fetchScriptDetails(scriptId),
        enabled: !!scriptId,
    });
};

export const useSearchQuery = (query: string) => {
    return useQuery({
        queryKey: archiveKeys.search(query),
        queryFn: () => fetchSearchExpressions(query),
        enabled: query.trim().length > 0,
    });
};

export const useScriptSentences = (scriptId: string | null) => {
    return useQuery({
        queryKey: archiveKeys.scriptSentences(scriptId!),
        queryFn: () => fetchScriptSentences(scriptId!),
        enabled: !!scriptId,
    });
};
