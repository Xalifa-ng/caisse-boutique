# Caisse Boutique

Caisse enregistreuse pour boutique de détail, en français et en FCFA. Elle fonctionne sur PC, Mac, tablette et smartphone, avec ou sans internet.

## Fonctions

- **Articles** : import depuis Excel (colonnes Ref-Article, Désignation, Prix, Catégorie, Stock), modèle téléchargeable, recherche, modification, export.
- **Caisse** : recherche par référence ou désignation (compatible lecteur de codes-barres), panier, paiement en Espèces (avec monnaie à rendre), Wave, Orange Money, Free Money ou Autre. Le stock baisse à chaque vente.
- **Vendeurs** : compte administrateur et comptes vendeurs avec identifiant et mot de passe.
- **Tickets** : impression 80 mm ou A5 portrait.
- **Ventes** : chiffre d'affaires par période, par mode de paiement et par vendeur, récapitulatif imprimable, export Excel.

Les données sont enregistrées dans le navigateur de chaque appareil (pas de serveur). Pensez à exporter régulièrement articles et ventes en Excel comme sauvegarde.

## Utilisation

- En ligne et installable : ouvrir l'adresse GitHub Pages du dépôt, puis « Installer » / « Ajouter à l'écran d'accueil ».
- Sans installation : télécharger `docs/caisse.html` et l'ouvrir dans le navigateur.

## Développement

Le code est dans `src/app.html`. Pour reconstruire `docs/` :

```
node build.mjs
```

La lecture/écriture Excel utilise [SheetJS](https://sheetjs.com) 0.18.5 (licence Apache 2.0), intégré dans le fichier.
