# VAUBLOCKS — cahier des charges retrouvé

## Objectif
Environnement de programmation visuelle inspiré de Scratch/mBlock pour élèves de collège, destiné à programmer Arduino Uno R3 et composants Grove sans exiger l’écriture directe de C++ par les élèves.

## Parcours utilisateur
1. Affecter/configurer les entrées et sorties.
2. Programmer avec Blockly.
3. Tester sur la carte.

## Génération / transfert
- Génération Arduino C++ et téléchargement d’un fichier `.ino` présents dans le prototype.
- Modes LIVE et UPLOAD prévus, mais visibles et désactivés/en développement dans le prototype consulté le 07/12/2026.
- Décision de travail : fiabiliser d’abord le générateur, effectuer des tests logiciels, valider ensuite sur Uno R3 ; traiter UPLOAD avant LIVE.

## Conflits de broches et I2C
- Détecter les connecteurs Grove qui exposent une même broche physique Arduino.
- Les prises I2C partagent SDA=A4 et SCL=A5 : plusieurs périphériques peuvent partager le bus si leurs adresses sont distinctes et compatibles ; signaler les collisions d’adresses.
- D0/D1 sont partagés avec l’UART matériel et peuvent entrer en conflit avec la communication série/le transfert.
- Les contrôles électriques détaillés restent à définir et vérifier.

## Architecture des données
`hardware/boards`, `hardware/shields`, `hardware/components`, `programming/blocks`, `programming/libraries`, `programming/generators`, `visuals`.

## Fiabilité
`verified`, `manufacturer_declared`, `estimated`, `to_verify`.

## Non finalisé
- Inventaire retrouvé : 28 composants, alors que la cible évoquée était 30/31.
- Fiches JSON détaillées incomplètes pour la majorité des composants.
- Couleurs des blocs non retrouvées.
- API et code C++ des moteurs non figés.
- Bibliothèques et versions absentes.
- LIVE/UPLOAD non implémentés.
- Pas de compilation ni test matériel documentés.
