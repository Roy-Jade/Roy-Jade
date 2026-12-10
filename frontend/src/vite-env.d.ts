// Chaque variable n'est garantie que dans le mode qui l'exige (contrat vérifié dans vite.config.ts) :
// VITE_API_URL n'existe pas en statique, les VITE_IDENTITY_* n'existent pas en dynamique.
interface ImportMetaEnv {
    readonly VITE_SITE_MODE: 'static' | 'dynamic';
    readonly VITE_API_URL: string;
    readonly VITE_IDENTITY_FIRSTNAME: string;
    readonly VITE_IDENTITY_LASTNAME: string;
    readonly VITE_IDENTITY_TOWN: string;
    readonly VITE_IDENTITY_TELEPHONE: string;
    readonly VITE_IDENTITY_EMAIL: string;
    readonly VITE_IDENTITY_SIRET: string;
    readonly VITE_IDENTITY_DOMICILIATION: string;
    readonly VITE_IDENTITY_GITHUB_LINK: string;
    readonly VITE_IDENTITY_GITLAB_LINK: string;
    readonly VITE_IDENTITY_LINKEDIN_LINK: string;
}
