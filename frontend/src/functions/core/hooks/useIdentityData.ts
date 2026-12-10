import { useQuery } from '@tanstack/react-query';
import { getIdentity } from '../../../api/cvApi';
import { isStaticSite } from '../../../config/env';
import { staticIdentity } from '../../../config/staticIdentity';
import type { Identity } from '../../../types/Identity';

export function useIdentityData() {
    return useQuery<Identity>({
        queryKey: ['identity'],
        queryFn: getIdentity,
        staleTime: 20 * 60 * 1000,
        // En statique, la donnée est connue au build : la requête est désactivée pour que
        // getIdentity ne soit jamais appelé (ni au montage, ni à la péremption, ni à l'invalidation).
        enabled: !isStaticSite,
        initialData: isStaticSite ? staticIdentity : undefined,
    });
}
