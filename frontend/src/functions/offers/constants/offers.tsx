import type { ReactNode } from 'react';
import CgvLink from '../../core/components/CgvLink/CgvLink';
import { frenchTypography } from '../../../utils/frenchTypography';

export type SheetKind = 'client' | 'detailed';

export interface SheetSection {
    title?: string;
    // ReactNode et non string : un paragraphe peut contenir un lien (<CgvLink/>…) écrit en JSX.
    paragraphs?: ReactNode[];
    items?: ReactNode[];
}

export interface OfferOption {
    name: string;
    price: string;
    clientDescription?: string;
    detailedDescription?: string;
}

export interface Offer {
    slug: string;
    title: string;
    // Texte seul : il sert aussi de meta description, qui n'accepte pas de JSX.
    summary: string;
    price?: string;
    // Écrites une seule fois et affichées par les deux fiches : leurs noms et leurs prix ne peuvent pas diverger.
    options?: OfferOption[];
    clientSheet?: SheetSection[];
    detailedSheet?: SheetSection[];
}

// Textes saisis avec des espaces ordinaires : la typographie est appliquée une seule fois à l'export (en bas du fichier).
const rawOffers: Offer[] = [
    {
        slug: 'site-vitrine',
        title: 'Site vitrine',
        summary: 'Un site à votre image, qui vous appartient entièrement, pour être visible en ligne et donner envie de vous appeler.',
        price: 'À partir de 1\u00a0000\u00a0€',
        options: [
            {
                name: 'Page supplémentaire',
                price: '200\u00a0€ par page',
                detailedDescription: 'Au-delà de cinq pages, il est possible d’en ajouter d’autres.',
            },
            {
                name: 'Site modulable',
                price: '500\u00a0€',
                clientDescription: 'Vous pouvez ajouter du contenu vous-même, suivant un schéma établi.',
                detailedDescription: 'Ajout de contenu pré-structuré en autonomie par le client. L’ajout de contenus par ce moyen n’annule pas la garantie.',
            },
            {
                name: 'SEO avancé',
                price: '250\u00a0€',
                clientDescription: 'Un meilleur référencement sur Google et les autres moteurs de recherche.',
                detailedDescription: 'Un travail de référencement plus important pour maximiser la visibilité sur les moteurs de recherche.',
            },
            {
                name: 'Multilingue',
                price: '200\u00a0€ pour la première langue ajoutée, 100\u00a0€ pour chaque langue suivante',
                detailedDescription: 'Site disponible en plusieurs langues, textes traduits fournis par le client.',
            },
            {
                name: 'Formulaire de contact',
                price: '100\u00a0€',
                clientDescription: 'Vos visiteurs vous écrivent directement depuis le site, via un service tiers.',
                detailedDescription: 'Formulaire permettant à un prospect de prendre contact directement depuis le site, via un service tiers.',
            },
        ],
        clientSheet: [
            {
                title: 'Un site vitrine pour votre entreprise',
                paragraphs: [
                    'Vous avez besoin de visibilité en ligne ou de rassurer vos clients sur votre entreprise ? Vous voulez un site qui vous appartienne entièrement ?',
                    'Imaginez : un site qui représente votre entreprise, vos offres, vos réalisations. Un site lisible sur le téléphone comme sur l’ordinateur de vos clients, qui leur donne envie de vous appeler et toutes les clefs pour le faire.',
                ],
            },
            {
                title: 'Ce que vous obtenez',
                items: [
                    'Un site à votre image, accessible sur tous supports',
                    'Trois à cinq pages, plus les mentions légales',
                    'Une mise en ligne sur votre nom de domaine personnel',
                    'Une heure de formation pour prendre en main votre site, si besoin',
                ],
            },
            {
                title: 'Un site qui vous appartient',
                paragraphs: [
                    'Vous avez pleine possession de votre site et de ses fichiers. Vous voulez changer de prestataire, changer d’hébergeur, ou même retravailler votre site en interne ? Rien ne vous en empêche. Je n’interviens à nouveau sur votre site que si vous le demandez.',
                ],
            },
            {
                title: 'Comment ça se passe',
                paragraphs: [
                    'Après un entretien pour affiner votre besoin, vous amenez votre contenu, votre identité visuelle et vos informations légales, et je me charge du reste. Je vous accompagne si besoin pour le choix du nom de domaine et de l’hébergeur, et vous avez jusqu’à trois séries de retours groupés sur le résultat.',
                    'Une fois vos contenus réceptionnés, une première version est prête à être mise en ligne en trois semaines.',
                ],
            },
            {
                title: 'Côté budget',
                paragraphs: [
                    'La TVA n’est pas applicable. Un acompte de 30\u00a0% est à prévoir ; au règlement du solde, le site est publié et la pleine propriété vous est transmise. Le nom de domaine et l’hébergement restent à votre charge.',
                    'Votre budget est plus serré ? L’offre « Prototype IA » permet d’avoir une première présence en ligne à moindre coût.',
                ],
            },
        ],
        detailedSheet: [
            {
                title: 'Pour qui, et pourquoi',
                paragraphs: [
                    'Petites entités (PME, TPE, entrepreneurs) ayant besoin d’une vitrine visible sur le net pour gagner en crédibilité et obtenir des appels.',
                ],
            },
            {
                title: 'Livrables',
                items: [
                    'Le code, intégralement possédé par le client et hébergé sur son dépôt et son compte, sur la plateforme de son choix (GitHub, GitLab…), une fois le paiement complet effectué.',
                    'Le site déployé et en ligne sur le domaine du client, avec responsive, bonnes pratiques d’accessibilité et SEO de base inclus.',
                    'La documentation et la formation nécessaires pour s’en servir, si besoin (environ une heure, plus pour certaines options).',
                ],
            },
            {
                title: 'À fournir par le client',
                paragraphs: [
                    <>Les contenus sont à envoyer dans le mois qui suit l’acompte. Au-delà, sauf entente préalable, les conséquences sont celles prévues par les <CgvLink/>.</>,
                ],
                items: [
                    'Un interlocuteur unique pour les échanges.',
                    'Les textes, les images avec leurs droits et tout contenu à afficher.',
                    'Les informations légales qui doivent être présentes sur le site.',
                    'Un nom de domaine et un hébergeur (accompagnement possible pour les obtenir).',
                    'La charte graphique si elle est définie ; sinon, le choix des polices et des couleurs peut être fait ensemble.',
                ],
            },
            {
                title: 'Non inclus',
                items: [
                    'Composante backend et base de données',
                    'Création du logo et de la charte graphique',
                    'Rédaction des contenus',
                    'Fonctions e-commerce',
                    'Maintenance',
                    'Publicité',
                ],
            },
            {
                title: 'Limites',
                items: [
                    'L’offre comprend trois à cinq pages, en plus des pages légales obligatoires.',
                    'Une fois le résultat présenté, le client a deux semaines pour faire part de ses retours avant que la validation soit automatique.',
                    <>Le client dispose de trois passes au maximum, chacune comprenant une liste groupée de retours et corrections. Au-delà, chaque modification supplémentaire est facturée sur devis, selon les <CgvLink/>.</>,
                    'Tout écart avec le périmètre constaté dans les trois mois après la livraison est corrigé, sauf si le code a été modifié par un tiers ou si le problème est externe au code (maintenance, mise à jour, problème fournisseur…).',
                ],
            },
            {
                title: 'Délais et paiement',
                items: [
                    'Délai initial : trois semaines à compter de la réception de tous les contenus.',
                    'Délai supplémentaire : une semaine après chaque passe de retours, ou en cas de correction suite à un écart.',
                    'Acompte de 30\u00a0% du prix total, options incluses.',
                    'Solde dû avant la mise en ligne et le transfert de propriété du code.',
                    'Évolution depuis l’offre « Prototype IA » dans les deux ans suivant sa livraison : prix de base réduit de 150\u00a0€, soit à partir de 850\u00a0€.',
                ],
            },
        ],
    },
    {
        slug: 'prototype-ia',
        title: 'Prototype IA',
        summary: 'Une première présence en ligne à moindre coût, générée par IA à partir de vos contenus et mise en ligne par mes soins. Le référencement, l’affichage sur mobile et l’accessibilité ne sont pas garantis.',
        price: '350\u00a0€',
        clientSheet: [
            {
                title: 'Un site vitrine rapide pour lancer votre entreprise',
                paragraphs: [
                    'Vous avez besoin de rassurer vos clients sur votre entreprise à moindre coût ? Vous voulez un site qui vous appartienne entièrement ?',
                    'Imaginez : un site qui présente votre entreprise, vos offres, vos réalisations à vos clients, lancé rapidement grâce à l’IA.',
                ],
            },
            {
                title: 'Ce que vous obtenez',
                items: [
                    'Un site à votre image, avec vos contenus',
                    'Trois à cinq pages, plus les mentions légales',
                    'Une mise en ligne sur votre nom de domaine personnel',
                    'Une heure de formation pour prendre en main votre site, si besoin',
                ],
            },
            {
                title: 'Un site qui vous appartient',
                paragraphs: [
                    'Vous avez pleine possession de votre site et de ses fichiers. Vous voulez changer de prestataire ou d’hébergeur ? Rien ne vous en empêche. Je n’interviens à nouveau sur votre site que si vous le demandez.',
                ],
            },
            {
                title: 'Comment ça se passe',
                paragraphs: [
                    'Après un entretien pour affiner votre besoin, vous amenez votre contenu, votre identité visuelle et vos informations légales, et je me charge du reste. Je vous accompagne si besoin pour le choix du nom de domaine et de l’hébergeur, et vous avez une série de retours possible sur le résultat.',
                    'Une fois vos contenus réceptionnés, votre site est prêt à être mis en ligne en un à cinq jours maximum.',
                ],
            },
            {
                title: 'Côté budget',
                paragraphs: [
                    'La TVA n’est pas applicable. Le nom de domaine est à votre charge, ainsi que l’hébergement si vous en choisissez un payant. Par défaut, je conseille de les prendre chez OVH, une solution fiable et française : un nom de domaine classique coûte une dizaine d’euros par an, et l’hébergement est généralement gratuit pour un site vitrine.',
                ],
            },
            {
                title: 'Et ensuite ?',
                paragraphs: [
                    'Une fois votre activité lancée, vous pouvez passer dans les deux ans à l’offre « Site vitrine », avec référencement web, accessibilité et affichage mobile garantis, et une réduction de 150\u00a0€ sur son prix de base.',
                ],
            },
        ],
    },
    {
        slug: 'outil-metier',
        title: 'Outil métier',
        summary: 'Une application web construite autour de votre activité, publique ou réservée à votre équipe, pour enregistrer, retrouver et gérer vos données.',
    },
    {
        slug: 'maintenance',
        title: 'Maintenance',
        summary: 'Un contrat de suivi pour garder votre site ou votre outil à jour et en état de marche après sa livraison.',
    },
];

// Les fragments JSX (paragraphes contenant <CgvLink/>…) ne sont pas des chaînes : ils passent tels quels,
// leur typographie est à soigner à la main.
function typesetNode(node: ReactNode): ReactNode {
    return typeof node === 'string' ? frenchTypography(node) : node;
}

function typesetSection({ title, paragraphs, items }: SheetSection): SheetSection {
    return {
        title: title && frenchTypography(title),
        paragraphs: paragraphs?.map(typesetNode),
        items: items?.map(typesetNode),
    };
}

function typesetOption({ name, price, clientDescription, detailedDescription }: OfferOption): OfferOption {
    return {
        name: frenchTypography(name),
        price: frenchTypography(price),
        clientDescription: clientDescription && frenchTypography(clientDescription),
        detailedDescription: detailedDescription && frenchTypography(detailedDescription),
    };
}

function typesetOffer(offer: Offer): Offer {
    return {
        ...offer,
        title: frenchTypography(offer.title),
        summary: frenchTypography(offer.summary),
        price: offer.price && frenchTypography(offer.price),
        options: offer.options?.map(typesetOption),
        clientSheet: offer.clientSheet?.map(typesetSection),
        detailedSheet: offer.detailedSheet?.map(typesetSection),
    };
}

// L'ordre du tableau est celui de la navigation ; la première offre est celle affichée par défaut.
export const offers: Offer[] = rawOffers.map(typesetOffer);
