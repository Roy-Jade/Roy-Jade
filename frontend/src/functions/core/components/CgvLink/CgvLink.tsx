import { Link } from 'react-router';

// Lien inséré au fil d'une phrase (« … selon les conditions générales de vente. ») :
// pas de classe, le style global des liens s'applique.
export default function CgvLink() {
    return <Link to="/cgv">conditions générales de vente</Link>;
}
