import './ComingSoon.scss';
import CtaLink from '../../components/CtaLink/CtaLink';

export default function ComingSoon() {
    return (<>
        <title>Bientôt disponible</title>
        <meta name="robots" content="noindex" />

        <section className="coming-soon">
            <h1 className="coming-soon__title">Bientôt disponible</h1>
            <p className="coming-soon__pitch">
                Cette page est en cours de préparation. En attendant, vous pouvez me contacter directement.
            </p>
            <div className="coming-soon__actions">
                <CtaLink to="/contact">Me contacter</CtaLink>
                <CtaLink to="/" variant="secondary">Retour à l'accueil</CtaLink>
            </div>
        </section>
    </>)
}
