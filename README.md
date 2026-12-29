# Code express

Un petit site pour réviser le code de la route (France) rapidement, sur ordinateur ou téléphone. Gratuit, sans compte, sans publicité.

## Ce qu'on peut y faire

- **Série express** : 10 questions corrigées et expliquées. Une question ratée revient un peu plus loin.
- **Examen blanc** : 40 questions, 20 secondes chacune, 35 bonnes réponses pour réussir.
- **Sprint panneaux** : 60 secondes pour en reconnaître le plus possible.
- **Fiches** : vitesses, points, alcool, distances d'arrêt et panneaux.
- **Suivi** : erreurs à revoir et niveau par thème.

Au clavier : `1` à `4` ou `A` à `D` pour répondre, `Entrée` pour valider ou continuer.

## Lancer le site

Rien à installer : ouvrir `index.html` dans un navigateur.

Pour le mettre en ligne avec GitHub Pages : dans le dépôt, **Settings → Pages**, choisir **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`. `index.html` doit être à la racine du dépôt.

## Organisation

```
index.html
css/
  style.css
js/
  data/
    signs.js       panneaux dessinés en SVG
    scenes.js      schémas d'intersections, marquages, feux
    questions.js   questions et explications
    facts.js       thèmes et chiffres clés des fiches
  storage.js       catalogue et progression enregistrée
  quiz.js          déroulement d'une session
  views.js         HTML des écrans
  main.js          affichage, chronomètre, clics, clavier
```

HTML, CSS et JavaScript simples, sans framework ni étape de build. Les scripts sont chargés dans l'ordre par `index.html` et partagent leurs variables. Ce ne sont pas des modules ES, car les navigateurs les bloquent quand on ouvre le fichier directement.

## Ajouter une question

Dans `js/data/questions.js`, ajouter une ligne :

```js
['meca', 'La question ?', ['Bonne réponse', 'Mauvaise', 'Mauvaise'], 1, "L'explication."],
```

Dans l'ordre : le thème (les clés sont dans `facts.js`), l'énoncé, 2 à 4 réponses **avec les bonnes en premier**, le nombre de bonnes réponses, l'explication, puis un schéma facultatif. Les réponses sont mélangées à l'affichage. Chaque énoncé doit être unique dans son thème : il sert d'identifiant pour la progression.

## Bon à savoir

- Ce sont des questions d'entraînement, pas celles de l'examen officiel. Les règles évoluent : en cas de doute, [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/N19812) et [Légifrance](https://www.legifrance.gouv.fr/) font foi.
- La progression reste dans le navigateur (`localStorage`). Rien n'est envoyé.
- La police Overpass est chargée depuis Google Fonts. Hors ligne, une police système la remplace.
