import { useQuery } from '@tanstack/react-query';
import { getSession } from '../../../api/authApi';
import { isStaticSite } from '../../../config/env';

export function useAdminSession() {
    return useQuery({
        queryKey: ['authSession'],
        queryFn: getSession,
        staleTime: 20 * 60 * 1000,
        // Pas de backend en statique : sans donnée, session?.isAdmin reste falsy et rien d'admin ne s'affiche.
        enabled: !isStaticSite,
    });
}
