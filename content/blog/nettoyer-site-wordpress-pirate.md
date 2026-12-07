---
title: Nettoyer un site WordPress piraté : la méthode pas à pas
description: Nettoyer un site WordPress piraté sans aggraver les choses : sauvegarde, détection de backdoors, mise à jour dans le bon ordre et durcissement. Méthode terrain.
date: 2026-12-07
tags: [WordPress, Sécurité, WP-CLI, Backdoor]
category: wordpress-securite
keyword: nettoyer un site WordPress piraté
related: [detecter-une-backdoor-wordpress, durcir-wordpress-apres-piratage, sauvegarder-site-wordpress-sftp]
draft: false
---

Pour **nettoyer un site WordPress piraté**, l'ordre des opérations compte plus que les outils. Mettre tout à jour immédiatement, supprimer le premier fichier suspect ou restaurer une vieille sauvegarde peut effacer les preuves, laisser une porte dérobée en place, ou remettre en ligne la faille qui a servi à entrer. Cet article décrit la méthode que j'applique lors d'interventions sur des sites compromis : les règles à respecter, la sauvegarde, la détection, le nettoyage, le durcissement et la remise en ligne.

Il s'adresse aux développeurs et aux freelances qui interviennent sur des sites WordPress qui ne sont pas les leurs. Chaque étape renvoie vers un article qui la détaille, au sein de la catégorie [WordPress et sécurité](/blog/categorie/wordpress-securite).

## Les règles à respecter avant de nettoyer un site WordPress piraté

Avant toute commande, quatre règles qui ne changent jamais. Elles protègent le site, mais aussi toi.

1. **Aucune modification sans feu vert explicite.** Même une backdoor évidente se propose : « je la supprime dès que tu me donnes ton accord ». Elle n'est jamais annoncée comme déjà supprimée. Sur le site d'un client, c'est lui qui décide, et un fichier qui paraît malveillant peut être utilisé par une extension légitime.
2. **Sauvegarder avant toute action destructive.** Fichiers, base de données, et aussi la zone DNS notée quelque part avant de toucher à l'hébergeur.
3. **Mettre le site hors ligne s'il est activement compromis.** Si une redirection malveillante est visible par les visiteurs, la priorité absolue est la maintenance, avec une restriction par adresse IP, avant même de commencer l'investigation.
4. **Tester les outils payants sur un petit lot.** Un détecteur mal calibré peut produire une avalanche de faux positifs. Sur une de mes interventions, un seul motif trop générique avait fait remonter plus de trois quarts des fichiers suspects avant d'être corrigé. Plafonner le budget d'un outil facturé à l'usage évite aussi les mauvaises surprises.

## Étape 1 : mettre le site à l'abri et le sauvegarder

Commence par figer la situation. Mets le site en maintenance si nécessaire, puis récupère tout ce qui peut servir : le fichier `wp-config.php`, le dossier `wp-includes`, les extensions, les thèmes, les extensions « must-use » (`mu-plugins`) et la base de données. Le dossier `uploads` est volumineux et ne contient presque jamais de code légitime : on le laisse de côté, mais on vérifie qu'aucun fichier `.php` ne s'y trouve.

La méthode dépend de l'hébergeur. Avec un vrai accès SSH, une archive suffit. Sans SSH, il faut passer par SFTP et par l'export de la base depuis le panneau de l'hébergeur : tout est détaillé dans l'article pour [sauvegarder un site WordPress en SFTP](/blog/sauvegarder-site-wordpress-sftp). Garde cette copie intacte : tu travailleras sur une autre.

## Étape 2 : chercher la compromission avant de toucher à quoi que ce soit

La détection se fait sur la copie locale, jamais en modifiant le site en ligne. Le pipeline que j'utilise enchaîne des contrôles de moins en moins économiques :

1. **Une analyse hors ligne gratuite** : décodage du code obfusqué et recherche de motifs dangereux, avec un cache par contenu de fichier pour ne jamais analyser deux fois la même chose.
2. **Un contrôle de la base** : liste des comptes administrateurs et comparaison entre deux sauvegardes datées, pour voir ce qui est apparu entre-temps.
3. **Un scanner de signatures indépendant**, comme Wordfence CLI, qui apporte un second avis.
4. **Une analyse par IA, uniquement sur les fichiers restés suspects**, parce que c'est l'étape la plus coûteuse et la plus sujette à l'excès de zèle.

Le détail des indices à chercher (comptes cachés, faux plugins, PHP dans les uploads, code obfusqué) est dans l'article pour [détecter une backdoor WordPress](/blog/detecter-une-backdoor-wordpress).

## Étape 3 : comprendre ce que tu trouves

Un scanner remonte du bruit. Le bon réflexe est de trier avant d'agir :

- **Les bibliothèques tierces** déclenchent souvent des faux positifs, car elles contiennent légitimement du code qui ressemble à du code malveillant (chiffrement, décompression). Corrige le détecteur avant de relancer une analyse payante dessus.
- **Les comptes administrateurs inhabituels** ne sont pas tous suspects. Après vérification manuelle avec le client, tu peux les ajouter à une liste blanche pour qu'ils ne remontent plus à chaque passage. Cette liste ne doit jamais masquer un vrai indicateur : un compte vérifié qui porte pourtant un signe de compromission reste signalé.
- **Deux rapports valent mieux qu'un** : un rapport technique pour toi, et un message en langage clair pour le client. Pour chaque fichier, une explication et une action proposée, présentée comme une proposition, jamais comme un fait accompli. Si rien n'est trouvé, le message est court et rassurant.

## Étape 4 : nettoyer dans le bon ordre

L'ordre est la partie qui échappe le plus souvent aux débutants :

1. **Chasser les indices de compromission** jusqu'au bout.
2. **Mettre à jour** le cœur de WordPress, les extensions et les thèmes.
3. **Changer les secrets** : mots de passe, clés de sécurité, accès SFTP et base de données.
4. **Confirmer que le site est propre** avec une nouvelle passe de détection.
5. **Remettre en ligne.**

Ne mets jamais à jour avant d'avoir terminé l'investigation : tu laisserais intact un éventuel webshell déjà planté, et tu perdrais des indices utiles pour comprendre l'entrée initiale. Si le client a besoin d'un site en ligne rapidement, la maintenance reste préférable à un site à moitié nettoyé.

Après chaque modification de `wp-config.php`, recharge le site tout de suite : une faute de frappe dans ce fichier provoque une erreur fatale. Et télécharge toujours la version actuelle avant de l'éditer, plutôt que de t'appuyer sur ta mémoire de son contenu.

## Étape 5 : durcir pour ne pas recommencer

Une fois le site confirmé propre, quelques réglages ferment les portes les plus utilisées : bloquer l'exécution de PHP dans `uploads`, désactiver l'éditeur de fichiers de l'administration, forcer HTTPS sur l'administration, renouveler les clés de sécurité. Chacun a son piège. Ils sont expliqués dans l'article pour [durcir WordPress après un piratage](/blog/durcir-wordpress-apres-piratage).

## Les erreurs classiques quand on veut nettoyer un site WordPress piraté

Voici les pièges que je rencontre le plus souvent, et qui ruinent un nettoyage :

- **Restaurer une ancienne sauvegarde** sans vérifier qu'elle n'est pas déjà infectée : la porte dérobée revient avec.
- **Supprimer seulement le fichier visible**, sans chercher le compte administrateur créé en parallèle ni la tâche planifiée qui recrée le fichier.
- **Oublier de renouveler les clés et les mots de passe**, ce qui laisse les sessions de l'attaquant valides.
- **Ne pas contrôler `uploads`**, qui est pourtant le vecteur le plus courant.
- **Se fier à un seul scanner.** Aucun n'est complet ; en croiser plusieurs réduit les angles morts.
- **Utiliser des outils inadaptés au contexte** : j'ai écarté un scanner connu parce que sa licence gratuite interdit l'usage commercial et que son quota quotidien s'épuise dès qu'on gère plusieurs sites.
- **Annoncer que c'est réglé** avant d'avoir une seconde passe propre.

## Checklist pour nettoyer un site WordPress piraté

1. Feu vert explicite du propriétaire du site avant toute modification.
2. Site en maintenance s'il est activement compromis.
3. Sauvegarde complète : fichiers, base de données, zone DNS notée.
4. Analyse hors ligne, contrôle de la base, scanner de signatures, puis IA sur les cas restants.
5. Tri des faux positifs et des comptes vérifiés.
6. Ordre respecté : indices, mises à jour, secrets, vérification, remise en ligne.
7. Rechargement du site après chaque modification de configuration.
8. Durcissement, puis seconde passe de détection avant l'annonce au client.

## Pour aller plus loin

Retrouve chaque étape en détail : [détecter une backdoor](/blog/detecter-une-backdoor-wordpress), [durcir WordPress](/blog/durcir-wordpress-apres-piratage) et [sauvegarder sans SSH](/blog/sauvegarder-site-wordpress-sftp). Tu peux aussi voir l'ensemble de mes [compétences en WordPress et sécurité](/#expertise). Si ton site, ou celui d'un de tes clients, est compromis, [contacte-moi](/#contact).
