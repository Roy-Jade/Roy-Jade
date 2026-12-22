import './Offers.scss';
import { Navigate, NavLink, useParams } from 'react-router';
import CtaLink from '../../../core/components/CtaLink/CtaLink';
import NotFound from '../../../core/pages/NotFound/NotFound';
import OfferOptions from '../../components/OfferOptions/OfferOptions';
import OfferSheet from '../../components/OfferSheet/OfferSheet';
import { offers, type SheetKind } from '../../constants/offers';
import { frenchTypography } from '../../../../utils/frenchTypography';
import { keepScrollState } from '../../../core/hooks/useScrollToTopOnNavigate';

interface OffersProps {
    sheetKind: SheetKind;
}

export default function Offers({ sheetKind }: OffersProps) {
    const { offerSlug } = useParams();

    if (!offerSlug) return <Navigate to={`/offres/${offers[0].slug}`} replace />;

    const offer = offers.find(({ slug }) => slug === offerSlug);
    if (!offer) return <NotFound/>;

    const { title, summary, price, options, clientSheet, detailedSheet } = offer;
    const clientPath = `/offres/${offer.slug}`;
    const detailedPath = `${clientPath}/details`;

    // Les deux conditions s'excluent (fiche détaillée absente / présente) : pas de boucle de redirection.
    if (sheetKind === 'detailed' && !detailedSheet) return <Navigate to={clientPath} replace />;
    if (sheetKind === 'client' && !clientSheet && detailedSheet) return <Navigate to={detailedPath} replace />;

    const sheet = sheetKind === 'client' ? clientSheet : detailedSheet;

    return (<>
        <title>{sheetKind === 'client' ? title : frenchTypography(`${title} : fiche détaillée`)}</title>
        <meta name="description" content={summary} />

        <div className="offers">
            <nav className="offers__nav" aria-label="Offres">
                <ul className="offers__nav-list">
                    {offers.map(({ slug, title }) => (
                        <li key={slug}>
                            {/* "true" et non "page" : le lien reste actif sur /details, qui est une autre page. */}
                            <NavLink to={`/offres/${slug}`} aria-current="true" state={keepScrollState} className="offers__nav-link">{title}</NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <article className="offers__content">
                <header className="offers__header">
                    <h1 className="offers__title">{title}</h1>
                    {price && <p className="offers__price">{price}</p>}
                    <p className="offers__summary">{summary}</p>
                </header>

                {clientSheet && detailedSheet && (
                    <nav className="offers__sheet-nav" aria-label={`Fiches de l'offre ${title}`}>
                        <ul className="offers__sheet-nav-list">
                            <li><NavLink to={clientPath} end state={keepScrollState} className="offers__sheet-link">Fiche client</NavLink></li>
                            <li><NavLink to={detailedPath} state={keepScrollState} className="offers__sheet-link">Fiche détaillée</NavLink></li>
                        </ul>
                    </nav>
                )}

                {sheet && <OfferSheet sections={sheet} />}
                {options && <OfferOptions options={options} sheetKind={sheetKind} />}

                <footer className="offers__contact">
                    <p>{frenchTypography('Une question, un devis ?')}</p>
                    <CtaLink to="/contact">Contactez-moi</CtaLink>
                </footer>
            </article>
        </div>
    </>);
}
