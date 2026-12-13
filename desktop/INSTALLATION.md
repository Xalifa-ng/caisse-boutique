# Installer Caisse Boutique sur un ordinateur

La caisse s'installe comme un logiciel normal, avec une icône sur le bureau. Elle fonctionne **sans internet**. Les données (articles, vendeurs, ventes) restent **sur l'ordinateur** et sont conservées à chaque ouverture.

## Windows (10 ou 11)

1. Télécharger `Caisse-Boutique-Installation-1.0.0-Windows.exe`.
2. Double-cliquer dessus.
3. Si un écran bleu « Windows a protégé votre ordinateur » apparaît : cliquer sur **Informations complémentaires**, puis **Exécuter quand même**.
   (Ce message s'affiche parce que le logiciel n'est pas signé par un éditeur payant ; il est sans danger.)
4. Choisir « Pour moi uniquement », garder le dossier proposé, cliquer **Installer** puis **Fermer**.
5. Ouvrir **Caisse Boutique** depuis l'icône du bureau ou le menu Démarrer.

Désinstaller : Paramètres > Applications > Caisse Boutique > Désinstaller. Les données ne sont pas effacées (elles seront retrouvées en cas de réinstallation).

## Mac (macOS 11 ou plus récent, puce Intel ou Apple)

1. Télécharger `Caisse-Boutique-Installation-1.0.0-Mac.dmg` et l'ouvrir.
2. Glisser l'icône **Caisse Boutique** dans le dossier **Applications**.
3. Ouvrir le dossier Applications et double-cliquer sur Caisse Boutique. Au premier lancement, le Mac affiche « Apple n'a pas pu vérifier… » : cliquer **Terminé** (ou OK).
4. Ouvrir **Réglages Système > Confidentialité et sécurité**, descendre jusqu'au message sur Caisse Boutique et cliquer **Ouvrir quand même**, puis confirmer avec le mot de passe du Mac.
   (Sur un Mac plus ancien : clic droit sur l'application > **Ouvrir** > **Ouvrir**.)
5. Les fois suivantes, l'application s'ouvre normalement (la mettre dans le Dock si besoin).

Si le Mac indique que l'application « est endommagée » : ouvrir l'application **Terminal** et taper
`xattr -cr "/Applications/Caisse Boutique.app"` puis Entrée, et relancer.

## Où sont les données ?

- Windows : `%APPDATA%\Caisse Boutique`
- Mac : `~/Library/Application Support/Caisse Boutique`

Le menu **Fichier > Ouvrir le dossier des données** y mène directement. Chaque ordinateur a ses propres données : la caisse installée ne partage pas ses ventes avec un autre poste ni avec la version navigateur.
**Sauvegarde** : exporter régulièrement articles et ventes en Excel (boutons « Exporter »).

## Impression des tickets

Le bouton d'impression ouvre la fenêtre d'impression habituelle de Windows ou du Mac. Choisir l'imprimante ticket (80 mm) ou une imprimante A4/A5. Pour le ticket 80 mm, l'imprimante doit avoir son pilote installé ; régler les marges sur « Aucune » ou « Par défaut » si le ticket est décalé.
