# Tablo

Le tableau de classe à projeter : textes, images analysées (avec Focus), tirage au sort, bruit, minuteur…
© Lucas Le Coadou - Professeur d'espagnol dans l'académie de Montpellier

## Mise en ligne (une seule fois)

1. Crée un dépôt **public** `tablo` sur GitHub et dépose dedans `index.html`, `logic.js` et ce `README.md`.
2. **Settings > Pages** : **Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Une minute plus tard, le site est en ligne à `https://lucaslecoadoupro.github.io/tablo/`.

## Tes classes

Bouton **Classes** en haut à droite > **Importer depuis ClassPro**, puis choisis ta sauvegarde `ClassPro_….json`. Seuls les noms des classes et des élèves sont lus. Tu peux réimporter en cours d'année : les rappels et les autres classes sont gardés.

**Ne dépose jamais ta sauvegarde ClassPro ni une sauvegarde Tablo sur GitHub : elles contiennent les noms de tes élèves.**

## Où sont mes tableaux ?

Dans le navigateur de l'ordinateur utilisé, jusqu'à ce que tu les supprimes. Rien n'est envoyé en ligne. Ils disparaissent si tu effaces les données du navigateur, ou en navigation privée.
Pour passer de la maison à la classe : bouton **Sauvegarder** > **Exporter**, puis **Importer** sur l'autre ordinateur.

## Astuces

- **Texte** : sans sélection, un réglage s'applique à toute la zone ; avec une sélection, seulement à elle. L'alignement et les puces suivent la ligne où se trouve le curseur (Ctrl+A pour tout aligner).
- **Image** : bouton, glisser-déposer ou Ctrl+V. **Analyser** ouvre les cinq angles de Focus sur n'importe quelle image.
- **Focus** : l'analyse est copiée dans le tableau. Ce que tu y changes ne modifie pas Focus ; après une mise à jour dans Focus, ajoute l'image à nouveau.
- **Bruit** : fais glisser le vumètre de haut en bas ; il passe au rouge au-dessus du trait (seuil réglable dans la roue crantée). Avec un micro, le niveau se mesure tout seul et tu fais glisser le seuil.
- **Rappels** : l'œil cache les noms quand le tableau est projeté.
- **Clavier** : flèches pour déplacer, Maj + flèches pour redimensionner, Suppr pour supprimer.

## Vérifier (développeurs)

```bash
node tablo.test.mjs
```
