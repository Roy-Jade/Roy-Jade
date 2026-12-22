import './Cgv.scss';
import Markdown, { type Components } from 'react-markdown';
import { Link } from 'react-router';
import cgvContent from '../../../../assets/CGV-sites-vitrines-épuré.md?raw';

// Liens internes du Markdown confiés au routeur : un <a> classique rechargerait toute l'application.
// "//domaine" est exclu : malgré le "/" initial, c'est une adresse externe.
const markdownComponents: Components = {
    a: ({ href, children }) => href?.startsWith('/') && !href.startsWith('//')
        ? <Link to={href} className="cgv__link">{children}</Link>
        : <a href={href} className="cgv__link">{children}</a>,
};

export default function Cgv() {
    return (<>
        <title>Conditions générales de vente</title>

        <article className="cgv">
            <Markdown components={markdownComponents}>{cgvContent}</Markdown>
        </article>
    </>);
}
