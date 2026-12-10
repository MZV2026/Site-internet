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
- Joystick 101020028 (fiche produit, code 31297) : https://www.gotronic.fr/download-product-page/19059 — dimensions 40 × 33 × 20 mm ; sortie 200 à 700, 1023 bouton appuyé.
- Grove Base Shield V2 : https://www.gotronic.fr/art-module-grove-base-shield-sld12148p-19068.htm

## Fabricant : Seeed Studio

- Système Grove (formats, connecteurs) : https://wiki.seeedstudio.com/Grove_System/
  - formats : 1×1 = 20 × 20 mm, 1×2 = 20 × 40 mm, 1×3 = 20 × 60 mm, 2×2 = 40 × 40 mm, 2×3 = 40 × 60 mm ;
  - connecteur 4 broches : jaune = broche 1, blanc = broche 2, rouge = VCC, noir = GND ;
  - numérique Dn / Dn+1, analogique An / An+1, UART RX / TX, I²C SCL / SDA.
- Wiki du joystick : https://wiki.seeedstudio.com/Grove-Thumb_Joystick/
