# Ressources de référence — modules Grove (VAUBLOCKS)

Sources à consulter pour dessiner les modules à l'échelle et vérifier leurs caractéristiques.

## Règle de recherche des dimensions (décision de l'enseignant, 10 décembre 2026)

1. **D'abord Gotronic** : chaque fiche produit indique les dimensions du module (ligne « Dimensions »).
2. **Sinon le wiki Seeed Studio** (système Grove) : formats normalisés et brochage des connecteurs.
3. En cas de doute, mesurer le module réel ou travailler sur une photo de dessus avec règle.

Toute dimension reprise dans `vaublocks/index.html` indique sa source dans le journal (`JOURNAL_PROJET.md`).

## Distributeur : Gotronic

- Catalogue des modules Grove : https://www.gotronic.fr/cat-modules-grove-1361.htm
- Télémètre à ultrasons 101020010 : https://www.gotronic.fr/art-telemetre-a-ultrasons-grove-101020010-18976.htm
- Capteur de température 101020015 : https://www.gotronic.fr/art-capteur-de-temperature-grove-101020015-18965.htm
- Joystick 101020028 (fiche produit, code 31297) : https://www.gotronic.fr/download-product-page/19059 — dimensions « 40 x 33 x 20 mm » à lire 40 × 20 mm de carte (format 1×2) et 33 mm de hauteur (précision de l'enseignant) ; sortie 200 à 700, 1023 bouton appuyé.
- Relais 103020005 (fiche produit, code 31371) : https://gotronic.fr/download-product-page/19046 — dimensions 42 × 24 × 20 mm ; contact normalement ouvert, 10 A / 30 Vcc ; voyant allumé quand la sortie est à HIGH.
- Buzzer 107020000 : https://www.gotronic.fr/art-module-buzzer-grove-107020000-19009.htm — dimensions 20 × 20 mm ; commandé par une sortie numérique (modèle actif selon l'enseignant).
- Servomoteur 180° DFRobot DF9GMS (SER0006) : https://www.gotronic.fr/art-servomoteur-180-df9gms-19377.htm — dimensions 22 × 12,5 × 29,5 mm ; course 2 × 90° ; connecteur JR (adaptateur Grove).
- Servomoteur à rotation continue Feetech FS90R : https://www.gotronic.fr/art-servomoteur-fs90r-25838.htm — dimensions 23 × 12 × 28 mm ; 4,8 à 6 V ; adaptateur Grove nécessaire (précision de l'enseignant).
- Grove Base Shield V2 : https://www.gotronic.fr/art-module-grove-base-shield-sld12148p-19068.htm

## Fabricant : Seeed Studio

- Système Grove (formats, connecteurs) : https://wiki.seeedstudio.com/Grove_System/
  - formats : 1×1 = 20 × 20 mm, 1×2 = 20 × 40 mm, 1×3 = 20 × 60 mm, 2×2 = 40 × 40 mm, 2×3 = 40 × 60 mm ;
  - connecteur 4 broches : jaune = broche 1, blanc = broche 2, rouge = VCC, noir = GND ;
  - numérique Dn / Dn+1, analogique An / An+1, UART RX / TX, I²C SCL / SDA.
- Wiki du joystick : https://wiki.seeedstudio.com/Grove-Thumb_Joystick/
