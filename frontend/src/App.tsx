import { lazy, Suspense, type ReactElement } from 'react';
import { Routes, Route } from 'react-router';
import Home from './functions/core/pages/Home/Home';
import Header from './functions/core/components/Header';
import Footer from './functions/core/components/Footer';
import Contact from './functions/core/pages/Contact/Contact';
import Legal from './functions/core/pages/Legal/Legal';
import NotFound from './functions/core/pages/NotFound/NotFound';
import ComingSoon from './functions/core/pages/ComingSoon/ComingSoon';
import Portfolio from './functions/portfolio/pages/Portfolio/Portfolio';
import CV from './functions/cv/pages/CV/CV';
import Offers from './functions/offers/pages/Offers/Offers';
import Login from './functions/admin/pages/Login/Login';
import { useTrackLastVisitedPath } from './functions/core/hooks/useTrackLastVisitedPath';
import { useScrollToTopOnNavigate } from './functions/core/hooks/useScrollToTopOnNavigate';
import { isStaticSite } from './config/env';

// Chargée à la demande : react-markdown ne sert qu'à cette page, l'accueil n'a pas à en télécharger le poids.
const Cgv = lazy(() => import('./functions/core/pages/Cgv/Cgv'));

interface AppRoute {
    path: string;
    element: ReactElement;
    isBackendRequired?: true;
}

const routes: AppRoute[] = [
    { path: '/', element: <Home/> },
    { path: '/cv', element: <CV/>, isBackendRequired: true },
    { path: '/portfolio', element: <Portfolio/> },
    { path: '/offres', element: <Offers sheetKind="client"/> },
    { path: '/offres/:offerSlug', element: <Offers sheetKind="client"/> },
    { path: '/offres/:offerSlug/details', element: <Offers sheetKind="detailed"/> },
    { path: '/login', element: <Login/>, isBackendRequired: true },
    { path: '/legal', element: <Legal/> },
    { path: '/cgv', element: <Cgv/> },
    { path: '/contact', element: <Contact/> },
    { path: '*', element: <NotFound/> },
];

export default function App() {
    useTrackLastVisitedPath();
    useScrollToTopOnNavigate();

    return (
        <>
            <Header/>
            <main id='main-content'>
                {/* Fallback vide : le header et le footer restent affichés pendant le bref chargement d'une page différée. */}
                <Suspense fallback={null}>
                    <Routes>
                        {routes.map(({ path, element, isBackendRequired }) => (
                            <Route
                                key={path}
                                path={path}
                                element={isBackendRequired && isStaticSite ? <ComingSoon/> : element}
                            />
                        ))}
                    </Routes>
                </Suspense>
            </main>
            <Footer/>
        </>
    )
}
