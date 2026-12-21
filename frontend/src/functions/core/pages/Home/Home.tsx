import './Home.scss';
import Logo from '../../components/Logo/Logo';
import CtaLink from '../../components/CtaLink/CtaLink';

export default function Home() {
    return (<>
        <title>Grégoire Portier, sites et outils web pour votre entreprise</title>
        <meta
            name="description"
            content="Sites vitrines, outils métier et maintenance pour les entreprises. Développeur indépendant basé à Châteaubriant (44), entre Nantes, Rennes, Angers et Laval."
        />

        <section className="home-hero">
            <div className="home-hero__inner">
                <div className="home-hero__text">
                    <p className="home-hero__formula" aria-hidden="true">C₆H₆ → TypeScript</p>

                    <h1 className="home-hero__title">
                        <span>Votre site et vos outils web</span>
                        <span className="home-hero__title-accent">pour votre entreprise.</span>
                    </h1>

                    <p className="home-hero__pitch">
                        Un site pour être trouvé et contacté, une application pour gérer votre activité, un suivi pour que tout continue de fonctionner. J'analyse votre besoin avec vous et je construis une solution simple à utiliser, expliquée sans jargon.
                    </p>

                    <div className="home-hero__actions">
                        <CtaLink to="/offres">Découvrir mes offres</CtaLink>
                        <CtaLink to="/contact" variant="secondary">Me contacter</CtaLink>
                    </div>

                    <p className="home-hero__signature">
                        Grégoire Portier, développeur indépendant et ancien scientifique. Basé à Châteaubriant (44), je me déplace jusqu'à Nantes, Rennes, Angers et Laval.
                    </p>
                </div>

                <Logo variant="mark" decorative className="home-hero__mark" />
            </div>
        </section>
    </>)
}
