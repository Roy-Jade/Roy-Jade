const NARROW_NBSP = '\u202F';
const NBSP = '\u00A0';

// Remplace les espaces ordinaires déjà présentes autour de la ponctuation française par des insécables,
// pour qu'un retour à la ligne n'isole jamais « ; », « ? » ou un guillemet. N'ajoute aucune espace manquante.
// Fines avant ; ! ?, à l'intérieur des guillemets et entre les milliers (« 1 000 »), normales avant : € %
// (règles de l'Imprimerie nationale).
export function frenchTypography(text: string): string {
    return text
        .replace(/ ([;!?»])/g, `${NARROW_NBSP}$1`)
        .replace(/« /g, `«${NARROW_NBSP}`)
        .replace(/(\d) (?=\d{3}\b)/g, `$1${NARROW_NBSP}`)
        .replace(/ ([:€%])/g, `${NBSP}$1`);
}
