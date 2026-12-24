import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';

// À passer en state d'un lien qui change de page sans changer de contexte (ex. onglets) :
// <NavLink to="…" state={keepScrollState}>.
export const keepScrollState = { keepScroll: true };

function hasKeepScroll(state: unknown): boolean {
    return typeof state === 'object' && state !== null && 'keepScroll' in state && state.keepScroll === true;
}

// Le routeur change le contenu sans toucher au défilement : sans ce hook, une page s'ouvre
// à la hauteur où l'on avait quitté la précédente.
export function useScrollToTopOnNavigate() {
    const { pathname, state } = useLocation();
    const navigationType = useNavigationType();
    const previousPathname = useRef(pathname);

    useEffect(() => {
        // Même chemin (premier rendu, clic sur le lien de la page courante) : rien à faire.
        if (previousPathname.current === pathname) return;
        previousPathname.current = pathname;

        // POP : Précédent/Suivant ou rechargement, le navigateur restaure lui-même la position.
        if (navigationType === 'POP' || hasKeepScroll(state)) return;

        window.scrollTo(0, 0);
    }, [pathname, navigationType, state]);
}
