# 🐘 Super Mario 44 - Voyage en Loire-Atlantique

**[Jouer sur GitHub Pages](https://edikabe.github.io/super-mario-44/)** · [Nouveautés de la version 0.4.1](CHANGELOG.md)

Un jeu de plateformes en pixel art par **Edikabe**. De La Baule à Nantes, traverse dix tableaux et libère la princesse Pêche de Bretagne au château des ducs de Bretagne. Ramasse les **132 biscuits** (3 × 44) en une traversée pour débloquer la fin secrète. Le compteur sous le nom du tableau indique ta récolte locale : 14 biscuits à La Baule et à Guérande, 13 dans chacun des huit autres tableaux. Le chrono affiche le temps de jeu cumulé, hors pauses, sans limite de temps.

## Jouer

Le jeu se joue en **paysage uniquement**, au format **4:3** (448 × 336 pixels). Sur ordinateur, l’image est centrée et limitée à 896 × 672 pixels. Le bouton plein écran l’agrandit sans la déformer. Sur téléphone et tablette, les commandes restent de chaque côté, hors de l’image. Glisse le pouce sur la croix directionnelle pour aller à gauche ou à droite. À droite, le bouton **A** permet de sauter (maintiens-le pour sauter plus haut), et **B** sert aux actions. Tu peux courir, sauter et tirer en même temps.

Les zones tactiles dépassent le contour des touches. Entre A et B, le bouton le plus proche répond. Un liseré jaune indique les touches maintenues. En pause, les commandes restent visibles mais inactives.

Dès l’appui, la touche s’enfonce et produit un bref clic mécanique si le son général est activé, même sans musique. Sur les appareils compatibles, un retour haptique accompagne chaque nouvel appui tactile et chaque changement de direction. Sur iPhone, Safari ne propose pas l’API de vibration : le jeu tente un retour tactile au relâchement si Safari reconnaît un tap. Sur iPhone, le retour haptique n’est pas garanti lors des glissements ou quand un autre doigt reste posé sur la croix. L’action démarre toujours dès l’appui.

Si tu tournes l’appareil en portrait pendant une partie, elle se met en pause. Repasse en paysage puis touche **Reprendre** pour continuer au même endroit.

- **← / →** ou **Q / D** : courir. **Espace**, **Z** ou **↑** : sauter. Garde la touche enfoncée pour les grands sauts.
- **X**, **S** ou **↓** : action. À la Beaujoire, tire au ballon, même en plein saut. À Commerce, prends le Biclown à la borne, klaxonne en roulant et rends-le à la borne d’arrivée. À partir de Guérande, le **fusil à sel** permet de tirer pendant **3 secondes**, une gerbe par pression.
- **Échap** ou **P** : pause et reprise. La pause rappelle les commandes du périphérique actif.
- **Note de musique** : si le navigateur bloque la lecture automatique, clique sur **Écouter** pour lancer le thème de l’accueil (« Tous à bord ! »). Ensuite, ce bouton coupe ou réactive la musique 8 bits originale. **Haut-parleur** : coupe ou réactive tout le son. Le navigateur mémorise ces deux réglages séparément pour les prochaines visites.
- Chaque tableau commence avec **trois vies**. Après une chute, tu repars du dernier drapeau ou du début du tableau, en gardant tes biscuits. À zéro vie, **Réessayer** relance le tableau depuis le début : seuls ses biscuits sont à ramasser de nouveau.

<details>
<summary>Indices pour les dix tableaux (révèle les surprises du parcours)</summary>

Les crabes, engrenages et rouleaux portent des pointes, et les guêpes mécaniques ont des pales dangereuses. On peut les éviter, mais seul le **fusil à sel de Guérande** permet de les détruire. Chaque pression sur **B** fait partir cinq grains de sel du vieux fusil de chasse. Celui du centre file à l’horizontale ; les quatre autres s’écartent en éventail. Les grains peuvent toucher plusieurs ennemis à des hauteurs différentes. Aucun ne suit sa cible ni tes mouvements après le tir. Un nouveau fusil relance les trois secondes sans les cumuler. Une chute réinitialise les bonus et les ennemis, sans modifier la récolte de biscuits.

| Tableau | Passage clé |
| --- | --- |
| La Baule | Saute par-dessus les vers de sable, surveille les mouettes et fais décoller le cerf-volant. |
| Marais de Guérande | Traverse les bassins des paludiers, évite les crevettes et saute de tas de sel en tas de sel avant qu’ils ne s’écroulent dans l’eau. |
| Saint-Nazaire | Pars du port au son de la sirène du Queen Mary 2. Saute entre les conteneurs et évite les chariots élévateurs. À la sortie, la caméra passe derrière Mario pour la traversée automatique du pont de Saint-Nazaire vers Saint-Brevin. |
| Saint-Brevin | Repère les poissons, les crabes et l’écume qui annonce les vagues. |
| Navibus Loire | Embarque deux fois et surveille les mouettes au-dessus de la Loire. |
| Les Machines de l’île | Évite les engrenages et les guêpes mécaniques, créatures imaginées pour le jeu. Les trois ressorts mènent au Grand Éléphant. Attention à la douche ! |
| La Beaujoire | Le kop s’anime et les huit défenseurs varient leurs courses, feintes et duels aériens. Saute ou tire pendant le tacle. Après le drapeau, le ballon de feu permet d’enchaîner les frappes pendant 2,75 secondes, à raison d’un défenseur par tir. Le gardien sort pour fermer l’angle. Tu peux tenter une reprise de volée. S’il fait un arrêt, il renvoie le ballon derrière toi : reviens le chercher pour tenter ta chance à nouveau. Un but, sur un tir ou en conduisant le ballon, déclenche la fête puis le départ pour Commerce. |
| Commerce | Évite les Koopa en trottinette : ni le klaxon ni un saut sur leur carapace ne les arrêtent. Entre les deux trams de la ligne 1, la piste cyclable se parcourt en Biclown. Le pouet-pouet ne fait fuir que les pigeons tout proches. |
| Biscuiterie LU | Une horloge fictive remonte le temps jusqu’en [1909, à la biscuiterie Lefèvre-Utile](docs/biscuiterie.md). La seconde tour réapparaît, l’atelier passe en sépia et le piano 8 bits joue « Les petites mains ». Après les tapis roulants, les découpeuses à biscuits travaillent en cadence. Le chrono est suspendu pendant les deux séquences de voyage temporel. |
| Château des ducs de Bretagne | Sur le thème « Le guet de minuit », traverse les douves entre chevaliers armés de lances, chauves-souris, gargouilles, spectres et serpents. Après le second drapeau, affronte Bowser déguisé en comte de la Fosse. Son thème original, « Le bal des douves », accélère à chaque phase du duel. Le château porte un [écu à moucheture d’hermine](docs/hermine.md). |

</details>

## Manettes

Connecte une manette à ton ordinateur en USB ou Bluetooth, ouvre le jeu sur `localhost` ou en HTTPS et appuie sur un bouton dans l’onglet actif. Le navigateur doit prendre en charge l’[API Gamepad](https://developer.mozilla.org/fr/docs/Web/API/Gamepad_API). Les manettes Xbox, PlayStation (DualShock 4, DualSense) et Nintendo Switch Pro sont visées lorsque le navigateur les présente avec la disposition standard.

| Action | Xbox | PlayStation | Nintendo Pro |
| --- | --- | --- | --- |
| Action | B ou X | Rond ou carré | B ou Y |
| Valider, sauter | A | Croix | A |
| Courir, choisir dans les menus | Stick gauche ou croix | Stick gauche ou croix | Stick gauche ou croix |
| Pause / reprise | Menu | Options | + |
| Son | Affichage | Share / Create | − |

L’accueil affiche « Jouable à la manette » puis indique les boutons de démarrage dès qu’une manette est détectée. Appuie sur l’un des quatre boutons de façade ou sur le bouton de pause pour jouer, sans cliquer dans la page. Le jeu passe en pause si la manette utilisée est déconnectée. Suivant le navigateur, clique une fois dans la page pour autoriser le son. Cette prise en charge concerne les **manettes** : les consoles Switch et Switch 2 ne proposent pas de navigateur généraliste pour lancer ce jeu via une URL.

## Développer

Références des décors : [les pylônes du pont de Saint-Nazaire](https://commons.wikimedia.org/wiki/File:Saint-Nazaire-Bruecke_Pylon.jpg), [les Anneaux du quai des Antilles](docs/anneaux.md), [la tour LU](docs/tour-lu.md), [la biscuiterie en 1909](docs/biscuiterie.md) et [les abords du château des ducs de Bretagne](docs/abords-chateau.md).

Node.js 24+ et npm. Depuis la racine du dépôt :

```sh
npm ci
npm run dev       # serveur local Vite
npm run dev:debug # serveur Vite avec sélecteur de tableaux
npm test          # tests du parcours et de la physique
npm run build     # TypeScript strict puis Vite, sortie dans dist/
npm run preview   # tester le build localement
```

### Tester un tableau directement

Avec `npm run dev:debug`, ajoute `?menu` pour accéder directement à l’accueil ou choisis un tableau au clavier, à la manette ou à l’écran. Sur un serveur `npm run dev` déjà lancé, ajoute `?debug` à l’URL pour ouvrir le sélecteur ou `?debug=7` pour démarrer à la Beaujoire ou `?debug=8` pour Commerce. Les touches **1 à 9**, puis **0** pour le château, lancent ou relancent un tableau. **F2** rouvre la liste. En debug, choisir un tableau par le sélecteur, un raccourci ou une URL crédite tous les biscuits des tableaux précédents. Le compteur local démarre à zéro : au château, tu commences avec **119/132** au total et **00/13** sur place.

Raccourcis locaux :

- Pour les crabes de La Baule, ouvre `?debug=1&fin=sel`. Pour le fusil à sel, ouvre `?debug=2&fin=sel` à Guérande ou `?debug=5&fin=sel` sur le Navibus.
- Pour tester le ballon de feu, ouvre `?debug=7&fin=feu`. Pour affronter le gardien devant le kop, ouvre `?debug=7&fin=but`.
- À Commerce : `?debug=8&fin=biclown` à la borne, `?debug=8&fin=koopa` en selle avant la première trottinette, `?debug=8&fin=pouet` devant les pigeons.
- Pour admirer le Queen Mary 2 à quai, ouvre `?debug=3&fin=port` puis avance vers la droite pour le coup de sirène. Pour rejoindre la traversée du pont, ouvre `?debug=3&fin=pont` puis avance vers la droite.
- Pour voir le voyage en 1909, ouvre `?debug=9`. Ajoute `&fin=atelier`, `&fin=presses` ou `&fin=horloge` pour entrer dans l’atelier, rejoindre les presses ou voir la sortie.
- Au château : `?debug=10&fin=lances` face au premier chevalier, `?debug=10&fin=douves` à mi-parcours et `?debug=10&fin=boss` pour le duel. Pour voir le dénouement sans refaire le trajet, utilise `?debug=10&fin=simple` ou `?debug=10&fin=132`.

Ces raccourcis et les URL de debug sont désactivés dans le build public.

### Ressources

Les poses de Mario et de la princesse sont adaptées de la vidéo de référence fournie pour le prototype. Le comte de la Fosse est adapté du dessin de Bowser fourni comme référence. Les Koopa sont adaptés de l’image fournie pour Commerce. Ni la vidéo ni les images sources ne sont distribuées avec le jeu.

La simulation à pas fixe (120 Hz) et le parcours sont dans `src/game.ts`. Le rendu Canvas 2D et les effets Web Audio sont générés par le jeu, sans charger de vidéo ni de piste audio. Les polices Jersey 10 et Press Start 2P sont fournies localement par Fontsource ([SIL OFL 1.1](public/fonts.txt)).

## Démo GitHub Pages

Sélectionne **GitHub Actions** dans les réglages Pages du dépôt, puis lance manuellement **Démo GitHub Pages** depuis `main`. Le workflow teste le jeu et ne déploie que `dist/`. Vite génère des URL relatives pour permettre l’hébergement sous `/super-mario-44/`.
