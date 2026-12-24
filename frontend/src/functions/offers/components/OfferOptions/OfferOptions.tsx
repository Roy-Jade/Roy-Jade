import './OfferOptions.scss';
import type { OfferOption, SheetKind } from '../../constants/offers';

interface OfferOptionsProps {
    options: OfferOption[];
    sheetKind: SheetKind;
}

export default function OfferOptions({ options, sheetKind }: OfferOptionsProps) {
    return (
        <section className="offer-options">
            <h2 className="offer-options__heading">Options</h2>
            <dl className="offer-options__list">
                {options.map(({ name, price, clientDescription, detailedDescription }) => {
                    const description = sheetKind === 'client' ? clientDescription : detailedDescription;

                    return (
                        <div key={name} className="offer-options__item">
                            <dt className="offer-options__name">{name}</dt>
                            <dd className="offer-options__price">{price}</dd>
                            {description && <dd className="offer-options__description">{description}</dd>}
                        </div>
                    );
                })}
            </dl>
        </section>
    );
}
