import './Cgv.scss';
import Markdown, { type Components } from 'react-markdown';
import { Link } from 'react-router';
import { frenchTypography } from '../../../../utils/frenchTypography';
import cgvContent from '../../../../assets/CGV-sites-vitrines-épuré.md?raw';

// Arbre Markdown (mdast) réduit à ce que le plugin lit : seuls les nœuds "text" portent du texte affiché,
// les URL des liens et le code n'en sont pas et restent intacts.
interface MarkdownNode {
    type: string;
    value?: string;
    children?: MarkdownNode[];
}

function applyFrenchTypography(node: MarkdownNode) {
    if (node.type === 'text' && node.value) node.value = frenchTypography(node.value);
    node.children?.forEach(applyFrenchTypography);
}

// Plugin remark : appliqué à l'arbre après l'analyse du Markdown, avant sa conversion en éléments React.
const remarkFrenchTypography = () => applyFrenchTypography;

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
            <Markdown remarkPlugins={[remarkFrenchTypography]} components={markdownComponents}>{cgvContent}</Markdown>
        </article>
    </>);
}
