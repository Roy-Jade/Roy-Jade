import type { Identity } from '../types/Identity';

// Lu uniquement en mode statique : en dynamique, ces variables n'existent pas (voir vite.config.ts).
export const staticIdentity: Identity = {
    firstname: import.meta.env.VITE_IDENTITY_FIRSTNAME,
    lastname: import.meta.env.VITE_IDENTITY_LASTNAME,
    town: import.meta.env.VITE_IDENTITY_TOWN,
    telephone: import.meta.env.VITE_IDENTITY_TELEPHONE,
    email: import.meta.env.VITE_IDENTITY_EMAIL,
    siret: import.meta.env.VITE_IDENTITY_SIRET,
    domiciliation: import.meta.env.VITE_IDENTITY_DOMICILIATION,
    github_link: import.meta.env.VITE_IDENTITY_GITHUB_LINK,
    gitlab_link: import.meta.env.VITE_IDENTITY_GITLAB_LINK,
    linkedin_link: import.meta.env.VITE_IDENTITY_LINKEDIN_LINK,
    rqth: null,
};
