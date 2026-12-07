# Guide du blog

Chaque article est un fichier Markdown dans `content/blog/`. Le nom du fichier devient l'adresse : `mon-article.md` donne `/blog/mon-article` (minuscules, chiffres et tirets uniquement).

## En-tête de l'article (front matter)

```md
---
title: Internationalisation Next.js : retour d'expérience FR/EN
description: Une phrase de 110 à 160 caractères qui contient le mot-clé.
date: 2026-12-07
updated: 2027-01-15
tags: [Next.js, i18n, next-intl]
category: nextjs-react
keyword: internationalisation Next.js
related: [autre-article-proche]
draft: true
---
```

| Champ | Rôle |
|---|---|
| `title` | Titre affiché et utilisé par Google (65 caractères maximum). |
| `description` | Résumé affiché dans les résultats Google (110 à 160 caractères). |
| `date` | Date de publication, `AAAA-MM-JJ`. |
| `updated` | Date de dernière mise à jour importante (optionnel). |
| `tags` | De 2 à 5 mots-clés secondaires. |
| `category` | Une des catégories de `content/blog/categories.json`. |
| `keyword` | **Le mot-clé principal** de l'article, une seule expression. |
| `related` | Adresses d'articles à mettre en avant en fin d'article (optionnel). |
| `draft` | `true` : visible uniquement sur ton ordinateur. `false` : publié. |

## Catégories

Elles sont définies dans `content/blog/categories.json` (nom, description pour Google, texte d'introduction). Une page `/blog/categorie/<slug>` est créée automatiquement dès qu'une catégorie contient un article publié. Pour ajouter une catégorie, ajoute un bloc dans ce fichier.

Catégories actuelles : `nextjs-react`, `wordpress-securite`, `automatisation-ia`, `mobile`, `backend-donnees`.

## Règles SEO contrôlées automatiquement

`yarn blog:check` contrôle tous les articles. Il tourne aussi avant chaque `yarn build` : **un article publié qui ne respecte pas une règle bloquante empêche le déploiement**. Les brouillons sont seulement signalés.

Règles bloquantes (articles publiés) :

- `keyword`, `category` valide, `description` et `date` présents ;
- le mot-clé apparaît dans le **titre**, la **description**, l'**introduction** (100 premiers mots) et au moins un **intertitre** (`##`) ;
- pas de titre de niveau 1 (`#`) dans le texte, la page affiche déjà le titre ;
- toute image a un texte alternatif ;
- **au moins 3 liens internes** (autres articles, catégories, `/#projects`, `/#contact`…) ;
- aucun lien interne cassé, et au moins un lien vers un autre article dès qu'il y en a plusieurs.

Avertissements (non bloquants) : titre trop long, description hors de 110-160 caractères, moins de 3 intertitres, moins de 800 mots, mot-clé présent moins de 3 fois ou trop répété (plus de 2,5 % du texte), adresse qui ne reprend pas le mot-clé, nombre de tags, article orphelin (aucun autre article ne pointe vers lui).

## Maillage interne

Trois niveaux, en plus des liens que tu écris toi-même dans le texte :

1. **Dans le texte** : des liens Markdown vers les autres articles (`[texte](/blog/autre-article)`), les pages de catégorie (`/blog/categorie/nextjs-react`) et les sections du site (`/#projects`, `/#expertise`, `/#contact`).
2. **Automatique** : en fin d'article, la section « Articles liés » affiche d'abord ceux de `related`, puis les articles de la même catégorie, puis ceux qui partagent des tags. Chaque article renvoie aussi à sa catégorie.
3. **Structure** : fil d'Ariane sur toutes les pages du blog, navigation par catégories sur la liste, sommaire avec ancres sur chaque article.

### Méthode « pilier et satellites »

Pour chaque catégorie : un article **pilier** large (comme celui sur l'internationalisation Next.js) et plusieurs articles **satellites** qui approfondissent un point précis. Chaque satellite renvoie vers le pilier, et le pilier renvoie vers chaque satellite. Ajoute le lien dans le pilier en même temps que tu publies le satellite, sinon le contrôle signale un article orphelin.

## Publier un article

1. Écris le fichier avec `draft: true` et vérifie avec `yarn dev` (les brouillons sont visibles en local).
2. Lance `yarn blog:check` jusqu'à ce qu'il n'y ait plus d'erreur.
3. Passe `draft: false`, puis commit et push. Le sitemap est mis à jour automatiquement.
4. Dans la Search Console, utilise « Inspection d'URL » sur la nouvelle adresse et demande l'indexation.
