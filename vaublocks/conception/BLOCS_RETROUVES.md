# Blocs VAUBLOCKS — inventaire retrouvé par ChatGPT (10 décembre 2026) et état dans l'application

Source : réponse de ChatGPT transmise par l'enseignant le 10 décembre 2026. ChatGPT distingue lui-même ce qui avait été défini, simplement évoqué, ou jamais défini.

## Conventions retenues (21 novembre)

- Trois catégories de blocs : **instruction** (agir), **valeur** (mesurer), **condition** (tester un état).
- Le bloc fait apparaître le **port** du composant, avec un choix limité aux ports compatibles.
  → Dans VAUBLOCKS : le menu de chaque bloc bleu affiche l'exemplaire et son port (« DEL 1 · D4 ») ; seuls les connecteurs compatibles sont acceptés au câblage.

## Comparaison

| Composant | Défini avec ChatGPT | Dans VAUBLOCKS (10 déc.) |
|---|---|---|
| DEL | Principe défini : « Commander la DEL : Allumer / Éteindre » (aussi évoqué en deux blocs) | 2 blocs « allumer » / « éteindre » |
| Bouton-poussoir | Principe défini : condition « bouton appuyé ? » | Bloc « est appuyé » |
| Luminosité 101020132 | Principe défini : valeur `analogRead` | Bloc « luminosité » |
| Température 101020015 | Principe défini, conversion non figée | Bloc « température en °C » (formule du fabricant, B = 4275, R0 = 100 kΩ) |
| Joystick 101020028 | Concept détaillé : X, Y, bouton (seuil 1000 non validé sur matériel) | 3 blocs valeur (choix de l'enseignant) |
| Potentiomètre | Évoqué : « lire la valeur » | Bloc « position » |
| PIR, PIR miniature | Aucun bloc retrouvé | Bloc « détecte un mouvement » (créé par Claude) |
| Ultrasons 101020010 | Aucun bloc retrouvé | Bloc « distance en cm » (créé par Claude) |
| Buzzer | Concept : activer / désactiver (modèle actif évoqué) | « faire sonner » / « arrêter le son de » (buzzer actif) |
| Servomoteur | Concept : angle donné (plage, bibliothèque non validées) | « ∠ orienter à … ° » (0–180°, bibliothèque Servo) |
| Servomoteur à rotation continue (FS90R) | Moteurs FT90R évoqués | « ↻ faire tourner » (sens, vitesse %) et « ↻ arrêter » |
| Relais | Concept : activer / désactiver | « activer » / « désactiver » |
| Moteurs CC (TB6612FNG) | 6 blocs formulés (piloter A / les deux, arrêter, freiner), sans code | À faire |
| Moteurs FT90R | Évoqués : avancer, reculer, arrêter, vitesse | À faire |
| Capteur sonore | Évoqué : « niveau sonore » | À faire |
| LCD RGB I²C 104030001, afficheur 4 chiffres, interrupteur, touche tactile, humidité du sol, suiveur de ligne, IR émetteur / récepteur, Bluetooth, pompe | Aucun bloc retrouvé | À définir |

## Blocs génériques du prototype

`vb_setup`, `vb_loop`, `vb_delay`, `controls_if`, `logic_compare`, `logic_boolean`, `math_number` : génération C++ fiabilisée le 8 décembre (voir `JOURNAL_PROJET.md`).
