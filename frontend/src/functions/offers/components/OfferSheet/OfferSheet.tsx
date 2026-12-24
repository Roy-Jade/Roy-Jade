import './OfferSheet.scss';
import type { SheetSection } from '../../constants/offers';

interface OfferSheetProps {
    sections: SheetSection[];
}

export default function OfferSheet({ sections }: OfferSheetProps) {
    // Index comme clé : le contenu est constant, les listes ne sont jamais réordonnées ni filtrées.
    return (
        <div className="offer-sheet">
            {sections.map(({ title, paragraphs, items }, sectionIndex) => (
                <section key={sectionIndex} className="offer-sheet__section">
                    {title && <h2 className="offer-sheet__heading">{title}</h2>}
                    {paragraphs?.map((paragraph, index) => (
                        <p key={index} className="offer-sheet__paragraph">{paragraph}</p>
                    ))}
                    {items && (
                        <ul className="offer-sheet__list">
                            {items.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    )}
                </section>
            ))}
        </div>
    );
}
