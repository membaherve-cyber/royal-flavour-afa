# GUIDE CLIENT (FR) — Royal Flavour by AFA
**Comment mettre à jour votre site sans développeur (`MASTER_PROMPT.md` Phase 8 Task 3)**

## 1. Modifier vos numéros de téléphone, WhatsApp, adresse ou horaires
Ouvrez le fichier **`site.config.json`** à la racine du projet :
- **Téléphones** : modifiez `contact.phones`. Le changement s'applique automatiquement à l'en-tête, au pied de page, à la barre mobile et à la page Contact.
- **WhatsApp** : modifiez `contact.whatsapp.number` (chiffres uniquement, ex. `"237695511534"`) et passez `"confirmed": true`.
- **Adresse & Google Maps** : remplissez `contact.address.street` et `contact.address.city`, puis passez `features.map` à `true`.
- ** E-mail & Réseaux sociaux** : remplissez `contact.email` et `social.facebook` / `instagram` / `tiktok`. Dès qu'un champ est rempli, il s'affiche automatiquement.

## 2. Ajouter ou modifier un plat dans les menus
Ouvrez **`src/data/menus.json`** :
- Chaque cuisine (`camerounaise`, `africaine`, `europeenne`) contient une liste `items`.
- Aucun prix ne doit être ajouté : tous les plats affichent automatiquement le badge **« Sur devis »**.
- Une fois la liste validée par vos soins, passez `"validated": true` sur chaque plat.

## 3. Modifier les formules ou activer une option complémentaire
- **Formules** : ouvrez **`src/data/formules.json`** pour ajuster le nom, l'accroche (`tagline`) ou les éléments inclus (`includes`).
- **Options complémentaires** : ouvrez **`src/data/addons.json`** et passez `"offered": true` uniquement pour les options que vous proposez réellement (ex. dégustation, décoration de table).

## 4. Publier des témoignages clients
Ouvrez **`src/data/testimonials.json`** et ajoutez les témoignages disposant de l'accord du client avec `"consent": true`, puis activez `"testimonials": true` dans `site.config.json`.
