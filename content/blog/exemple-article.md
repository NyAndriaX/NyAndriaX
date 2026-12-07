---
title: Titre d'un futur article
description: Une phrase de description qui donne envie de lire et que Google affichera dans les résultats de recherche.
date: 2026-01-31
tags: [React, Next.js]
draft: true
---

Ceci est un **article d'exemple**. Il est marqué `draft: true` : il n'apparaît que sur ton ordinateur (`yarn dev`) et jamais sur le site en ligne. Remplace son contenu, ou crée un nouveau fichier à côté, pour écrire ton premier vrai article.

## Comment publier un article

Chaque article est un fichier `.md` dans le dossier `content/blog/`. Le nom du fichier devient l'adresse de la page : `mon-article.md` donne `/blog/mon-article`. Utilise uniquement des minuscules, des chiffres et des tirets.

Le bloc entre les deux lignes `---` en haut du fichier décrit l'article :

- `title` : le titre, affiché en grand et utilisé par Google ;
- `description` : une phrase de résumé, affichée dans la liste et dans les résultats de recherche ;
- `date` : la date de publication, au format `AAAA-MM-JJ` ;
- `tags` : une liste de mots-clés entre crochets ;
- `draft` : `true` pour garder l'article privé, `false` (ou supprime la ligne) pour le publier.

## Mettre en forme le texte

On peut écrire en **gras**, en *italique*, ajouter des [liens](https://nextjs.org) et des listes. Les blocs de code gardent leur mise en forme :

```ts
export function greet(name: string) {
  return `Bonjour ${name}`;
}
```

> Une citation ou une idée forte à mettre en avant.

## Après la publication

Dès qu'un article est publié, il est ajouté automatiquement à la page `/blog`, à la section blog de l'accueil et au `sitemap.xml`. Google le découvre ensuite par le sitemap : pense à demander l'indexation de la nouvelle page dans la Search Console.
