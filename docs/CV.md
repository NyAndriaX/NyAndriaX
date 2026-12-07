# Le CV du portfolio

Le CV existe sous deux formes, qui partagent le même contenu :

- **La page `/cv`** : le CV en ligne. Sur ordinateur, il reprend la mise en page A4 du CV cvdesignr (2 pages). Sur téléphone, il s'affiche en une seule colonne, lisible sans zoom.
- **Le fichier PDF** `public/CV-Tsilavina-Andriamahafaly.pdf` : un vrai PDF, qui se télécharge d'un toucher sur n'importe quel appareil. Les boutons « Télécharger CV » du site pointent dessus.

## Modifier le CV

1. Modifie le contenu dans `app/lib/data/cv.ts` (expériences, formations, compétences, informations personnelles).
2. Vérifie le rendu sur `http://localhost:3000/cv` (`yarn dev`). Le CV doit rester sur **2 pages A4** : le texte ne doit pas être coupé en bas de la page 2.
3. Régénère le PDF (voir ci-dessous), puis commit et push.

## Régénérer le PDF

Le PDF n'est pas recalculé automatiquement au déploiement : il faut le régénérer chaque fois que le CV change.

```bash
yarn dev          # terminal 1 : le site doit tourner
yarn cv:pdf       # terminal 2 : crée public/CV-Tsilavina-Andriamahafaly.pdf
```

Le script utilise Google Chrome (trouvé automatiquement, sinon `CHROME_PATH=/chemin/vers/chrome yarn cv:pdf`). Il vérifie que le PDF fait bien 2 pages et enregistre une empreinte dans `scripts/cv-pdf.hash`. Commite le PDF **et** ce fichier.

À chaque `yarn build`, un message t'avertit si le CV a changé depuis la dernière génération du PDF. Ce message n'empêche pas le déploiement.

## Informations personnelles

La page `/cv` est publique et peut être indexée par Google. Elle affiche les mêmes informations que ton CV cvdesignr (adresse, âge, nationalité, situation familiale). Pour en retirer une, supprime la ligne correspondante de `cvInfoLines` dans `app/lib/data/cv.ts`, puis régénère le PDF.
