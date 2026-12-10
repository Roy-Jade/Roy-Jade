import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from "vite-plugin-svgr";
import { fileURLToPath } from 'node:url'

const REQUIRED_ENV = {
  static: [
    'VITE_IDENTITY_FIRSTNAME',
    'VITE_IDENTITY_LASTNAME',
    'VITE_IDENTITY_TOWN',
    'VITE_IDENTITY_TELEPHONE',
    'VITE_IDENTITY_EMAIL',
    'VITE_IDENTITY_SIRET',
    'VITE_IDENTITY_DOMICILIATION',
    'VITE_IDENTITY_GITHUB_LINK',
    'VITE_IDENTITY_GITLAB_LINK',
    'VITE_IDENTITY_LINKEDIN_LINK',
  ],
  dynamic: ['VITE_API_URL'],
} as const;

type SiteMode = keyof typeof REQUIRED_ENV;

// Object.hasOwn plutôt que `in` : `in` accepterait aussi les clés héritées du prototype ("toString"…).
function isSiteMode(value: string | undefined): value is SiteMode {
  return value !== undefined && Object.hasOwn(REQUIRED_ENV, value);
}

// Exécuté au lancement du serveur de dev comme au build : une variable absente ou vide
// fait échouer la commande au lieu de produire un site qui plante dans le navigateur.
function assertEnvContract(env: Record<string, string>) {
  const siteMode = env.VITE_SITE_MODE;
  if (!isSiteMode(siteMode)) {
    throw new Error(`VITE_SITE_MODE doit valoir ${Object.keys(REQUIRED_ENV).join(' ou ')} (reçu : "${siteMode ?? ''}")`);
  }

  const missing = REQUIRED_ENV[siteMode].filter(key => !env[key]?.trim());
  if (missing.length > 0) {
    throw new Error(`Mode ${siteMode} : variables manquantes ou vides : ${missing.join(', ')}`);
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  assertEnvContract(loadEnv(mode, fileURLToPath(new URL('.', import.meta.url))));

  return {
    plugins: [react(), svgr()],
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [fileURLToPath(new URL('./src/styles', import.meta.url))],
        },
      },
    },
  };
})
