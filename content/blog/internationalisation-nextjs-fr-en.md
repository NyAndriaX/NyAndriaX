---
title: Internationalisation Next.js : retour d'expérience FR/EN
description: Internationalisation Next.js en production : socle next-intl, dates et montants, garde-fous CI, PDF, emails et ICU. Le retour d'expérience complet.
date: 2026-12-07
tags: [Next.js, i18n, next-intl, TypeScript]
category: nextjs-react
keyword: internationalisation Next.js
related: [formater-dates-montants-nextjs-intl, garde-fous-ci-traductions, donnees-icu-nodejs-dates-production]
draft: false
---

L'**internationalisation Next.js** ne se résume pas à traduire des textes. J'ai fait passer une application B2B déjà en production en français et en anglais, et la traduction des écrans n'a représenté qu'une petite partie du travail. Le reste se cachait ailleurs : formats de date et de montant, PDF, emails, exports CSV, et même l'image Docker du serveur.

Cet article détaille la méthode que je suis avec next-intl et l'App Router, les pièges que j'ai rencontrés et les garde-fous qui évitent de les retrouver. Il s'adresse aux développeurs qui ajoutent une seconde langue à une application Next.js existante.

## Pourquoi l'internationalisation Next.js ne se résume pas à traduire

Le contexte : une plateforme de caution digitale utilisée par des loueurs, que tu peux retrouver parmi mes [projets réalisés](/#projects). Une fois l'anglais demandé, la liste des endroits où apparaît du texte, ou un format qui dépend de la langue, s'est révélée bien plus longue que prévu :

- l'interface : pages, navigation, formulaires, toasts et messages d'erreur ;
- les dates, les montants et les fuseaux horaires ;
- les documents PDF (factures, reçus, récapitulatifs) et les liens légaux ;
- les emails transactionnels et leurs templates ;
- les exports CSV ;
- les pages de retour de paiement ;
- les tests automatisés, qui contenaient du texte français en dur.

Le principe qui a tout simplifié : **la langue est une donnée de la requête**, pas un détail d'affichage. Dès qu'on la traite ainsi, chaque point de la liste devient la même question : d'où vient la locale à cet endroit ?

## Poser le socle : une seule source de vérité pour la langue

Première décision : résoudre la locale côté serveur, à chaque requête, à un seul endroit. Avec next-intl, c'est le rôle du fichier de configuration de requête. Voici une version simplifiée pour illustrer le principe :

```ts
// i18n/request.ts
import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";

const SUPPORTED_LOCALES = ["fr", "en"] as const;
type Locale = (typeof SUPPORTED_LOCALES)[number];
const DEFAULT_LOCALE: Locale = "fr";

function isSupported(value: string | undefined): value is Locale {
  return SUPPORTED_LOCALES.some((locale) => locale === value);
}

export default getRequestConfig(async () => {
  const cookieLocale = (await cookies()).get("locale")?.value;
  const headerLocale = (await headers()).get("accept-language")?.slice(0, 2);

  const locale = [cookieLocale, headerLocale].find(isSupported) ?? DEFAULT_LOCALE;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
```

Le point important n'est pas l'ordre de priorité (cookie, en-tête, valeur par défaut), c'est qu'il n'existe qu'un seul endroit où la langue est décidée. Aucun composant ne doit la deviner lui-même avec `navigator.language` ou une constante `"fr"`. Les composants serveur et client lisent la locale du contexte, et les fonctions hors React la reçoivent en paramètre.

## Formater dates, montants et fuseaux horaires au même endroit

L'API `Intl` fait le travail, à condition de lui donner la bonne locale. Je centralise les appels dans deux fonctions, puis j'expose des hooks qui lisent la locale du contexte :

```tsx
// lib/format.ts
export function formatMoney(amount: number, locale: string, currency = "EUR"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount);
}

export function formatDate(value: Date | string, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone }).format(new Date(value));
}

// hooks/use-format-money.ts
"use client";
import { useLocale } from "next-intl";
import { formatMoney } from "../lib/format";

export function useFormatMoney() {
  const locale = useLocale();
  return (amount: number, currency = "EUR") => formatMoney(amount, locale, currency);
}
```

Le bug le plus instructif de ce chantier vient de là : un écran affiché en anglais montrait ses montants et ses dates au format français, parce qu'un helper lisait la locale d'une autre source que le reste de l'interface. La correction a consisté à faire lire la locale de next-intl à tous les helpers. La règle qui en découle : **aucun `toLocaleString()` isolé dans le code**. Tout passe par les helpers, et une revue de code ou un lint le vérifie.

Côté fuseau horaire, je stocke en UTC et j'affiche dans un fuseau explicite : celui de l'utilisateur ou celui de l'entreprise. Le choix compte moins que le fait de le documenter : le fuseau du serveur ne doit jamais s'appliquer par défaut.

Les options d'`Intl`, les montants en centimes, les dates sans heure et les tests de formatage sont détaillés dans le guide pour [formater dates et montants avec Intl](/blog/formater-dates-montants-nextjs-intl).

## Les libellés de statut : des clés, pas des phrases

Un statut métier (en attente, actif, libéré) ne doit pas être une phrase dans le code, mais une clé de traduction :

```ts
const STATUS_KEYS = {
  pending: "status.pending",
  active: "status.active",
  released: "status.released",
} as const;

// In a component: t(STATUS_KEYS[deposit.status])
```

Cette étape m'a rappelé un piège banal : en réécrivant les libellés français pour les passer en clés, des accents ont disparu et il a fallu les restaurer. Un test qui vérifie le texte français exact attrape ce genre de régression.

## Les garde-fous CI pour l'internationalisation Next.js

Traduire une fois ne suffit pas : sans garde-fous, les textes en dur reviennent dès la première nouvelle fonctionnalité. J'en ai mis trois en intégration continue :

1. **Un lint anti-littéraux** : une règle comme `react/jsx-no-literals`, ou un script maison, qui échoue si un texte est écrit en dur dans le JSX.
2. **La parité FR/EN** : chaque clé présente dans une langue doit exister dans l'autre.
3. **Une liste de termes interdits** : des mots qui ne doivent jamais apparaître dans un libellé destiné aux clients, par exemple le nom d'un prestataire technique.

Le script de parité tient en quelques lignes :

```js
// scripts/check-messages-parity.mjs
import fr from "../messages/fr.json" with { type: "json" };
import en from "../messages/en.json" with { type: "json" };

const flatten = (object, prefix = "") =>
  Object.entries(object).flatMap(([key, value]) =>
    typeof value === "object" && value !== null ? flatten(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  );

const frKeys = new Set(flatten(fr));
const enKeys = new Set(flatten(en));
const missingInEn = [...frKeys].filter((key) => !enKeys.has(key));
const missingInFr = [...enKeys].filter((key) => !frKeys.has(key));

if (missingInEn.length || missingInFr.length) {
  console.error({ missingInEn, missingInFr });
  process.exit(1);
}
```

Avec ces trois contrôles, une pull request qui oublie l'anglais ne passe tout simplement pas. Le script complet (qui vérifie aussi les variables des messages), la configuration ESLint et le workflow sont dans l'article sur les [garde-fous CI pour les traductions](/blog/garde-fous-ci-traductions).

## Hors de React : PDF, emails, exports et toasts

C'est la zone où l'on se fait piéger, car les outils habituels ne la voient pas. Mes règles :

- **PDF** : générer le document dans la langue du dossier, pas dans celle de la personne qui clique. Les liens légaux suivent la même logique.
- **Emails** : dans une application B2B, l'utilisateur connecté (par exemple un loueur) n'est pas toujours le destinataire (son client). Chaque email reçoit donc la locale du destinataire en paramètre explicite.
- **Templates d'email** : une version par langue, avec la même vérification de parité que pour l'interface.
- **Exports CSV** : formats de date et de nombre définis une fois, indépendants de la machine qui génère le fichier.
- **Toasts et messages d'erreur** : une recherche des textes en dur après la migration en retrouve toujours quelques-uns.

Un détail m'a surpris sur les PDF : le format français des montants utilise des espaces insécables fines que beaucoup de polices PDF ne savent pas dessiner. La solution est de les remplacer par une espace simple avant d'écrire le texte dans le document :

```ts
// fr-FR formats amounts with narrow no-break spaces that many PDF fonts cannot draw.
const toPdfText = (value: string) => value.replace(/[  ]/g, " ");
```

## Le serveur et l'internationalisation Next.js : le piège des données ICU

`Intl` s'appuie sur les données ICU de Node.js. Si l'image du serveur n'embarque que des données partielles, les dates et les montants français sortent mal formatés, alors que tout fonctionne sur ta machine. Deux commandes suffisent pour le vérifier dans le conteneur :

```bash
node -p "process.versions.icu"
node -p "new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date())"
```

Si la date sort en anglais, les données de langue sont incomplètes. Selon l'image, la solution est d'installer les données complètes (sur Alpine, c'est le paquet `icu-data-full`).

J'ai rencontré deux symptômes de ce type : des dates et des montants mal formatés côté serveur, et un export dont les dates n'avaient le mauvais format qu'en production. Quand un format est correct en local et faux en production, regarde l'environnement avant le code. Le diagnostic complet et la correction pour Docker sont détaillés dans l'article sur les [données ICU de Node.js](/blog/donnees-icu-nodejs-dates-production).

## Tester dans les deux langues

Les tests de bout en bout contenaient du texte français en dur dans leurs sélecteurs, ce qui les rendait inutilisables en anglais. J'ai fait deux choses : paramétrer la locale des tests, et auditer les sélecteurs pour qu'ils passent par des rôles ou des identifiants de test plutôt que par du texte affiché. Avec Playwright, deux projets suffisent à lancer la même suite dans chaque langue :

```ts
// playwright.config.ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  projects: [
    { name: "fr", use: { locale: "fr-FR" } },
    { name: "en", use: { locale: "en-US" } },
  ],
});
```

Cela suppose que l'application lise la langue du navigateur, ou que le test positionne lui-même le cookie de langue.

## Livrer en lots, dans le bon ordre

Le découpage a compté autant que le code. L'ordre qui a fonctionné :

1. le socle de résolution de la locale ;
2. les helpers de formatage ;
3. les garde-fous CI, **avant** les écrans, pour que chaque lot suivant les respecte ;
4. le design system partagé et la navigation ;
5. les écrans, zone par zone, en petites pull requests ;
6. les documents (PDF et liens légaux) ;
7. les emails et leurs templates ;
8. les tests de bout en bout.

De petites pull requests par zone se relisent vite et se corrigent sans risque, ce qui compte quand on touche à toute l'application.

## Les bugs qui reviennent après la mise en ligne

Même avec cette méthode, les semaines suivantes ont apporté une série de petits correctifs. Ils se ressemblaient presque tous : un email parti en français alors que le destinataire attendait de l'anglais, un libellé français dans une interface anglaise, un message d'erreur en anglais sur un écran français, un montant au mauvais format dans un parcours de paiement. Leur point commun : un texte ou un format situé hors du chemin principal, que ni le lint ni les tests n'avaient couvert.

Chaque correctif m'a servi à renforcer un garde-fou plutôt qu'à seulement boucher le trou. Si un bug de langue t'échappe, demande-toi quelle règle automatique l'aurait attrapé, et ajoute-la.

## Checklist d'internationalisation Next.js

1. Un seul endroit décide de la langue, côté serveur, à chaque requête.
2. Un seul jeu de helpers formate les dates, les montants et les fuseaux horaires.
3. Les libellés métier sont des clés de traduction, jamais des phrases.
4. La CI bloque les textes en dur, les clés manquantes et les termes interdits.
5. Les PDF, emails et exports reçoivent la locale en paramètre explicite.
6. Les données ICU sont complètes dans l'image du serveur.
7. Les tests de bout en bout tournent dans les deux langues, avec des sélecteurs qui ne dépendent pas du texte.
8. La migration est livrée par lots, garde-fous d'abord.

## Pour aller plus loin

L'internationalisation Next.js est surtout un chantier de rigueur : une seule source pour la langue, un seul endroit pour les formats, des contrôles automatiques et une livraison par lots. Je travaille sur ce type de sujets au quotidien. Tu peux voir mes [compétences techniques](/#expertise), parcourir les autres [articles Next.js et React](/blog/categorie/nextjs-react), ou [me contacter](/#contact) si tu prépares une mise à l'international.
