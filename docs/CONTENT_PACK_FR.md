# CONTENT PACK (FR) — Royal Flavour by AFA

**Version 2.0 · Language: French (primary) · Companion: `TECHNICAL_DOCUMENTATION.md`, `MASTER_PROMPT.md`, `knowledge.md`**

> **v2.0:** copy aligned with the premium rebuild modelled on the structure of the reference site. Added §3.10–§3.11 (home FAQ extract, formules preview) and §18–§21 (microcopy, system pages, add-on proposals, hero film strings). All copy is original to Royal Flavour by AFA.

> **Rules for the agent**
> - Use this copy verbatim unless a block says *adapter*.
> - `[À CONFIRMER]` / `[À COMPLÉTER]` = fact not provided by the client → render nothing public for it (or keep the marker only in the legal skeletons) and list it in `docs/OPEN_ITEMS.md`.
> - Menus (§6) and formules (§7) are **proposals** written for this project. They are **not** copied from any other website and must be validated by the client (`"validated": false` until then).
> - No prices anywhere. The only recurring commercial phrase is **« Sur devis »**.
> - Apply French typography at build time: non-breaking space before `: ; ? !` and inside « ».
> - **Reference site:** nothing from `tout-est-grace.com` is reused — no sentence, headline, pack or formule name. If a line of copy feels familiar from another caterer's site, rewrite it.
> - **Premium tone:** short sentences, concrete nouns, warm and elegant; no exclamation marks in headings; no unverifiable superlatives; no invented numbers.
> - Add-on services (§20) stay hidden until the client confirms them (`offered: true`).

---

## 1. Brand voice & positioning

**Positioning (internal):** Royal Flavour by AFA réunit la cuisine camerounaise, africaine et européenne pour des événements de 10 à 1 000 invités, avec livraison, service sur place et location de matériel : un seul interlocuteur, du menu à la table.

**Voice:** chaleureuse, élégante, assurée. Phrases courtes. Le vouvoiement. Jamais de superlatifs invérifiables (« le meilleur », « n°1 »).

**Tagline (principal):** *Des saveurs royales pour vos plus beaux moments*
**Alternatives:** *L'art de recevoir, aux saveurs du Cameroun et d'ailleurs* · *Chaque réception mérite une table royale*

**Mots-clés de marque:** saveurs, réception, table, partage, élégance, sur mesure, généreux.
**À éviter:** « pas cher », « promo », « prix imbattables », « le plus grand », toute date de création ou chiffre non fourni.

---

## 2. Global strings

| Key | Texte |
|---|---|
| `nav.home` | Accueil |
| `nav.services` | Services |
| `nav.services.prive` | Événements privés |
| `nav.services.pro` | Événements professionnels |
| `nav.services.asso` | Événements associatifs |
| `nav.services.livraison` | Livraison & matériel |
| `nav.menus` | Menus |
| `nav.formules` | Formules |
| `nav.gallery` | Galerie |
| `nav.testimonials` | Témoignages |
| `nav.about` | À propos |
| `nav.contact` | Contact |
| `cta.quote` | Demander un devis |
| `cta.quote.short` | Devis |
| `cta.whatsapp` | Discuter sur WhatsApp |
| `cta.call` | Appeler |
| `cta.menus` | Découvrir nos menus |
| `cta.talk` | Parlons de votre événement |
| `cta.add` | Ajouter à ma demande |
| `badge.quote` | Sur devis |
| `skip` | Aller au contenu |
| `footer.blurb` | Traiteur & événementiel. Cuisine camerounaise, africaine et européenne pour des réceptions de 10 à 1 000 invités. |
| `footer.links` | Liens utiles |
| `footer.contact` | Nous contacter |
| `footer.follow` | Suivez-nous |
| `footer.legal` | Mentions légales · Confidentialité · Conditions de réservation |
| `footer.rights` | Tous droits réservés. |
| `breadcrumb.home` | Accueil |
| `lang.switch` | English |
| `placeholder.photo` | Photo à venir |
| `a11y.whatsapp` | Discuter sur WhatsApp |
| `a11y.menu` | Ouvrir le menu |
| `a11y.close` | Fermer |

---

## 3. Home page

### 3.1 Hero (3 slides)

**Slide 1**
- Eyebrow : Traiteur & Événementiel
- H1 : Des saveurs royales pour vos plus beaux moments
- Sous-titre : Mariages, cérémonies, événements d'entreprise : une cuisine camerounaise, africaine et européenne, servie avec élégance, de 10 à 1 000 invités.
- CTA 1 : Demander un devis · CTA 2 : Découvrir nos menus

**Slide 2**
- Eyebrow : Cuisine camerounaise, africaine & européenne
- H2 : Un voyage culinaire pour chaque réception
- Sous-titre : Du ndolé généreux aux créations raffinées, composez un menu qui ressemble à votre événement.
- CTA 1 : Voir nos menus · CTA 2 : Discuter sur WhatsApp

**Slide 3**
- Eyebrow : Livraison · Service sur place · Location de matériel
- H2 : Nous nous occupons de tout, vous profitez de l'instant
- Sous-titre : Une prestation complète, adaptée à votre lieu, à votre nombre d'invités et à votre style de réception.
- CTA 1 : Parlons de votre événement · CTA 2 : Appeler

### 3.2 « Trois univers d'événements »
- Eyebrow : Nos événements
- H2 : Une table royale pour chaque occasion
- Intro : Que vous receviez en famille, en entreprise ou pour une association, nous construisons la prestation autour de votre événement.

| Carte | Titre | Texte | Puces | Lien |
|---|---|---|---|---|
| 1 | Événements privés | Faites de vos moments de famille des souvenirs savoureux. | Mariage · Anniversaire · Baptême · Communion · Repas en famille | `/evenements-prives` |
| 2 | Événements professionnels | Impressionnez vos équipes, vos clients et vos partenaires. | Séminaire · Lancement de produit · Cocktail d'entreprise · Gala · Arbre de Noël | `/evenements-professionnels` |
| 3 | Événements associatifs & publics | Réunissez votre communauté autour d'un repas à la hauteur de l'occasion. | Banquet · Fête de fin d'année · Réception officielle | `/evenements-associatifs` |

### 3.3 « Qui sommes-nous » (teaser)
- Eyebrow : Royal Flavour by AFA
- H2 : L'art de recevoir, avec générosité
- Texte : Royal Flavour by AFA est un service traiteur qui met la cuisine camerounaise, africaine et européenne au service de vos réceptions. De l'intime repas de famille au grand banquet de 1 000 invités, nous composons un menu, une mise en place et un service à la mesure de votre événement.
- 3 points clés : **Trois cuisines** — camerounaise, africaine, européenne · **Toutes tailles d'événements** — de 10 à 1 000 invités · **Prestation complète** — livraison, service sur place, location de matériel
- Lien : Découvrir Royal Flavour → `/a-propos`

### 3.4 Bande « capacité »
- H2 : De 10 à 1 000 invités
- Texte : Quelle que soit la taille de votre réception, nous adaptons les quantités, l'équipe et l'organisation.
- 3 repères (sans chiffres inventés) : **3** cuisines à votre table · **3** univers d'événements · **10 → 1 000** invités
- Vidéo (si fournie) : bouton « Voir notre univers en vidéo » *(masqué sans vidéo)*

### 3.5 Livraison · Service sur place · Location de matériel
- H2 : Une prestation pensée de A à Z
- **Livraison** — Vos plats livrés avec soin, pour vos repas d'entreprise, vos réceptions et vos événements à domicile.
- **Service sur place** — Une équipe dédiée pour installer, servir et veiller au bon déroulement de votre réception.
- **Location de matériel** — Tables, chaises, vaisselle et équipements : une solution complète, sans multiplier les prestataires. *(détail du catalogue [À CONFIRMER])*
- CTA : Demander un devis

### 3.6 « Comment ça marche »
- H2 : Votre événement en 4 étapes
1. **Parlez-nous de votre projet** — Remplissez le formulaire de devis ou écrivez-nous sur WhatsApp.
2. **Recevez une proposition sur mesure** — Menu, formule et organisation adaptés à votre événement.
3. **Validez les détails** — Nous affinons ensemble le menu, le service et la logistique. *(Acompte par Mobile Money possible — texte affiché seulement quand `payments.mode ≠ off`)*
4. **Savourez le jour J** — Nous nous occupons du reste. Vous profitez de vos invités.

### 3.7 Bannière finale
- H2 : Votre événement mérite une table royale
- Texte : Dites-nous la date, le nombre d'invités et le style de réception. Nous revenons vers vous avec une proposition sur mesure.
- CTA 1 : Demander un devis · CTA 2 : Discuter sur WhatsApp · CTA 3 : Appeler

### 3.8 Témoignages (section masquée sans données)
- Eyebrow : Témoignages · H2 : Ils nous ont fait confiance

### 3.9 « Nos réalisations » (bande galerie, masquée sans vraies photos)
- H2 : Nos réalisations · Texte : Un aperçu de nos buffets, de nos tables et de nos plats. · Lien : Voir toute la galerie

### 3.10 FAQ (extrait de l'accueil)
- Eyebrow : FAQ · H2 : Vos questions, nos réponses
- Intro : Les réponses aux questions que l'on nous pose le plus souvent.
- Questions affichées (textes de §9) : **f1** (invités) · **f4** (pourquoi pas de prix) · **f5** (comment demander un devis) · **f10** (allergies et préférences)
- Lien : Voir toutes les questions → `/faq`

### 3.11 Aperçu des formules (accueil)
- Eyebrow : Nos formules · H2 : Une formule pour chaque réception
- Intro : Buffet, service à table, cocktail, livraison ou clé en main : choisissez la formule qui vous ressemble, nous l'adaptons ensuite à votre événement.
- Cartes : les 5 formules de §7 (nom + accroche + badge « Sur devis »)
- Lien : Voir toutes les formules → `/formules`

---

## 4. À propos (`a-propos`)

- Page header : À propos · Fil d'Ariane : Accueil › À propos
- H1 : Royal Flavour by AFA, traiteur & événementiel
- **Notre histoire** *(adapter dès que le client fournit son histoire ; ne pas inventer de dates)* :
  « Royal Flavour by AFA est né d'une conviction simple : une réception réussie commence à table. Nous cuisinons pour réunir : familles, collègues, communautés. Notre cuisine puise dans la richesse du Cameroun, de l'Afrique et de l'Europe pour offrir à chaque événement un menu qui lui ressemble. »
- **Nos valeurs** (4 cartes) :
  - **Générosité** — Des plats copieux et partagés, comme on aime recevoir.
  - **Élégance** — Une présentation soignée, du buffet à la table.
  - **Sur mesure** — Chaque événement est unique ; chaque devis aussi.
  - **Fiabilité** — Organisation, ponctualité et communication claire.
- **Ce que nous préparons** : Cuisine camerounaise · Cuisine africaine · Cuisine européenne (3 cartes + lien Menus)
- **Notre équipe** *(section masquée sans données réelles)* : Cuisine, service, livraison, logistique.
- CTA : Parlons de votre événement

---

## 5. Services & pages événements

### 5.1 `services` (hub)
- H1 : Nos services de traiteur & d'événementiel
- Intro : Du repas de famille au banquet de 1 000 invités, Royal Flavour by AFA vous accompagne avec une cuisine généreuse et un service attentif.
- Grille : Événements privés · Événements professionnels · Événements associatifs · Livraison & matériel
- Bloc « Inclus selon votre formule » : **Livraison** · **Service sur place** · **Location de matériel** *(composition de chaque prestation définie dans le devis)*
- CTA : Demander un devis

### 5.2 `evenements-prives`
- H1 : Traiteur pour mariages et événements privés
- Intro : Mariage, anniversaire, baptême, communion ou repas en famille : nous composons une réception chaleureuse, à votre image.
- **Sous-types** (puces) : Mariage · Anniversaire · Baptême · Communion · Repas en famille
- **Ce que nous prenons en charge** : Menu camerounais, africain, européen ou mixte · Mise en place du buffet ou service à table · Livraison sur le lieu de votre réception · Équipe de service sur place · Location de matériel selon vos besoins
- **Pour vous aider** : Dites-nous le nombre d'invités et le style de réception, nous proposons la formule adaptée.
- CTA : Devis événement privé → `devis?type=prive`

### 5.3 `evenements-professionnels`
- H1 : Traiteur pour séminaires, cocktails et événements d'entreprise
- Intro : Séminaire, lancement de produit, cocktail d'entreprise, gala ou arbre de Noël : une prestation fiable et élégante qui valorise votre image.
- **Sous-types** : Séminaire · Lancement de produit · Cocktail d'entreprise · Gala · Arbre de Noël
- **Ce que nous prenons en charge** : Repas et cocktails pour vos équipes et vos invités · Livraison ponctuelle ou régulière · Service sur place · Organisation adaptée à vos horaires
- CTA : Devis événement professionnel → `devis?type=pro`

### 5.4 `evenements-associatifs`
- H1 : Traiteur pour banquets, fêtes et réceptions officielles
- Intro : Banquet, fête de fin d'année ou réception officielle : nous servir de grandes tablées est notre quotidien, jusqu'à 1 000 invités.
- **Sous-types** : Banquet · Fête de fin d'année · Réception officielle
- **Ce que nous prenons en charge** : Menus pour grands groupes · Logistique et service adaptés au nombre d'invités · Livraison et matériel
- CTA : Devis événement associatif → `devis?type=asso`

### 5.5 `livraison-et-materiel`
- H1 : Livraison, service sur place et location de matériel
- **Livraison** — Vos plats livrés à l'adresse et à l'heure convenues. *(zones de livraison [À CONFIRMER])*
- **Service sur place** — Une équipe pour installer, servir et débarrasser.
- **Location de matériel** — Tables, chaises, vaisselle et accessoires de réception. *(catalogue [À CONFIRMER])*
- **Comment demander** : Indiquez vos besoins dans le formulaire de devis ou écrivez-nous sur WhatsApp.
- CTA : Demander un devis

---

## 6. Menus (proposition à valider par le client)

### 6.0 Introduction de la page
- H1 : Nos menus
- Intro : Cuisine camerounaise, africaine ou européenne : composez votre menu à partir de nos plats, ou laissez-nous vous proposer une sélection adaptée à votre événement.
- Encadré « Pourquoi sur devis ? » : Chaque événement est unique : nombre d'invités, menu, lieu, service. Nous établissons donc un devis personnalisé. Sélectionnez vos plats préférés et envoyez votre demande.
- Étiquette de page : *Sélection indicative — la composition finale est confirmée dans votre devis.*

**Cours (filtres) :** Entrées · Plats · Accompagnements · Mises en bouche · Desserts · Boissons

### 6.1 Cuisine camerounaise
Intro : Des saveurs de chez nous, mijotées et partagées : l'âme de la réception camerounaise.

| id | cours | nom | description (FR) | tags |
|---|---|---|---|---|
| ndole | plat | Ndolé | Feuilles de ndolé mijotées aux arachides, avec viande, crevettes ou poisson fumé. | signature |
| poulet-dg | plat | Poulet DG | Poulet sauté aux légumes et au plantain mûr, un grand classique de fête. | signature |
| eru-waterfufu | plat | Eru & waterfufu | Feuilles d'eru cuisinées à l'huile de palme, servies avec du waterfufu. | — |
| koki | plat | Koki | Pâte de haricots parfumée, cuite à la vapeur, servie avec du plantain. | — |
| okok | plat | Okok | Feuilles d'okok aux arachides, relevées et onctueuses. | — |
| mbongo-tchobi | plat | Mbongo tchobi | Sauce noire épicée aux épices du pays, avec poisson ou viande. | — |
| poisson-braise | plat | Poisson braisé | Poisson grillé aux épices, accompagné de bâton de manioc et de piment. | signature |
| poulet-braise | plat | Poulet braisé | Poulet mariné puis grillé, parfumé et doré. | — |
| porc-braise | plat | Porc braisé | Porc mariné et grillé, tendre et savoureux. | — |
| sauce-gombo | plat | Sauce gombo | Sauce gombo veloutée, à associer à vos accompagnements préférés. | — |
| beignets-haricots | mise-en-bouche | Beignets de haricots | Petits beignets dorés de haricots, croquants dehors, moelleux dedans. | — |
| soya | mise-en-bouche | Brochettes de bœuf (soya) | Brochettes de bœuf grillées aux épices, idéales pour l'apéritif. | — |
| plantain-frit | accompagnement | Plantain mûr frit | Rondelles de plantain mûr dorées, douces et caramélisées. | — |
| miondo-bobolo | accompagnement | Miondo & bobolo | Bâtons de manioc, parfaits avec vos sauces. | — |
| igname-macabo | accompagnement | Igname & macabo | Tubercules cuits à la vapeur, simples et généreux. | — |
| puff-puff | dessert | Puff-puff | Beignets moelleux et dorés, servis tièdes. | — |

### 6.2 Cuisine africaine
Intro : Un tour d'Afrique dans l'assiette, des grandes classiques de l'Ouest aux saveurs partagées sur tout le continent.

| id | cours | nom | description (FR) | tags |
|---|---|---|---|---|
| riz-jollof | plat | Riz jollof | Riz cuit dans une sauce tomate relevée, star des grandes tablées. | signature |
| yassa-poulet | plat | Poulet yassa | Poulet mariné au citron et aux oignons fondants. | — |
| thieboudienne | plat | Thieboudienne | Riz au poisson et aux légumes, plat de partage par excellence. | — |
| mafe | plat | Mafé | Ragoût onctueux à la sauce d'arachide, avec viande au choix. | — |
| attieke-poisson | plat | Attiéké & poisson braisé | Semoule de manioc fine, poisson grillé, oignons et piment. | — |
| egusi | plat | Egusi | Sauce aux graines de courge, riche et savoureuse. | — |
| suya | mise-en-bouche | Suya | Brochettes épicées à l'arachide, grillées à la flamme. | — |
| alloco | accompagnement | Alloco | Bananes plantains frites, dorées et fondantes. | — |
| bissap | boisson | Jus de bissap | Boisson fraîche à l'hibiscus, parfumée et acidulée. | — |
| gingembre | boisson | Jus de gingembre | Boisson tonique et relevée, servie bien fraîche. | — |

### 6.3 Cuisine européenne
Intro : Des recettes classiques et raffinées pour vos réceptions élégantes, galas et repas à l'assiette.

| id | cours | nom | description (FR) | tags |
|---|---|---|---|---|
| poulet-roti | plat | Poulet rôti aux herbes | Poulet doré au four, parfumé aux herbes. | — |
| filet-boeuf | plat | Filet de bœuf, sauce au poivre | Filet tendre nappé d'une sauce crémeuse au poivre. | signature |
| poisson-creme | plat | Filet de poisson, sauce crème-citron | Filet de poisson cuit avec soin, sauce onctueuse au citron. | — |
| lasagnes | plat | Lasagnes | Pâtes gratinées, viande et sauce tomate, généreuses. | — |
| gratin | accompagnement | Gratin dauphinois | Pommes de terre fondantes, gratinées à la crème. | — |
| riz-pilaf | accompagnement | Riz pilaf | Riz parfumé, souple et léger. | — |
| legumes-rotis | accompagnement | Légumes rôtis | Sélection de légumes de saison rôtis au four. | — |
| salade-composee | entree | Salade composée | Salade fraîche et colorée, assaisonnement maison. | — |
| verrines | entree | Verrines salées | Petites verrines fraîches, pour démarrer le repas avec élégance. | — |
| samoussas | mise-en-bouche | Samoussas | Petits triangles croustillants, farcis et dorés. | — |
| nems | mise-en-bouche | Nems | Petits rouleaux croustillants à partager. | — |
| plateau-charcuterie | entree | Plateau de charcuterie | Sélection de charcuteries pour accueillir vos invités. | — |
| salade-fruits | dessert | Salade de fruits | Fruits frais de saison, légère et colorée. | — |
| verrines-sucrees | dessert | Verrines sucrées | Desserts en verrine, gourmands et faciles à servir. | — |
| gateaux | dessert | Gâteaux & pièces sucrées | Gâteaux et douceurs pour conclure votre repas. | — |
| jus-fruits | boisson | Jus de fruits | Jus de fruits variés, servis bien frais. | — |

> **Agent:** convert these tables to `data/menus.json` (schema TECH §8.2), `validated:false`, `placeholder:true` for images. Do not add dishes that are not listed here.

---

## 7. Formules (proposition à valider par le client)

- H1 : Nos formules
- Intro : Choisissez la formule qui correspond à votre événement : nous l'adaptons ensuite à votre menu, à votre lieu et à votre nombre d'invités.
- Mention : *Toutes nos formules sont sur devis. Le contenu exact est précisé dans votre proposition.*

| id | Nom | Accroche | Inclut (indicatif) | Idéal pour |
|---|---|---|---|---|
| buffet-royal | **Formule Buffet Royal** | Un buffet généreux, dressé avec soin. | Sélection de plats chauds et froids · Mise en place du buffet · Équipe de service selon la prestation | Mariages, anniversaires, grandes réceptions |
| service-table | **Formule Service à Table** | L'élégance d'un repas servi à l'assiette. | Menu en plusieurs services · Équipe de salle · Présentation soignée | Galas, mariages, réceptions officielles |
| cocktail | **Formule Cocktail & Apéritif** | Des bouchées raffinées pour accueillir vos invités. | Mises en bouche salées et sucrées · Boissons selon devis · Service sur place | Lancements, cocktails d'entreprise, vins d'honneur |
| entreprise-livraison | **Formule Entreprise & Livraison** | Des repas livrés, prêts à partager. | Repas ou plateaux · Livraison à l'adresse convenue · Organisation selon vos horaires | Séminaires, réunions, repas d'équipe |
| cle-en-main | **Formule Clé en Main** | Un seul interlocuteur, une réception sans souci. | Traiteur · Service sur place · Location de matériel · Coordination avec vous | Événements de toute taille |

CTA par carte : Demander cette formule → `devis?formule=<id>`

---

## 8. Galerie

- H1 : Galerie
- Intro : Un aperçu de nos plats, de nos buffets et des réceptions que nous avons préparées.
- Catégories (filtres) : Tout · Mariages · Cocktails · Buffets · Entreprise · Plats
- État vide (sans vraies photos) : « Notre galerie sera bientôt disponible. En attendant, contactez-nous pour voir des exemples de nos réalisations. » + boutons WhatsApp / Devis
- Légende type : `{Catégorie} — {Description courte}` (facultatif)

---

## 9. FAQ

*(FAQ à valider par le client — modalités marquées [À CONFIRMER] à ne pas afficher telles quelles.)*

| id | Catégorie | Question | Réponse |
|---|---|---|---|
| f1 | Général | Pour combien d'invités organisez-vous des événements ? | Nous accueillons des événements de 10 à 1 000 invités. |
| f2 | Général | Quels types d'événements prenez-vous en charge ? | Événements privés (mariage, anniversaire, baptême, communion, repas en famille), professionnels (séminaire, lancement de produit, cocktail d'entreprise, gala, arbre de Noël) et associatifs ou publics (banquet, fête de fin d'année, réception officielle). |
| f3 | Menus | Quelles cuisines proposez-vous ? | Cuisine camerounaise, africaine et européenne. Vous pouvez les associer dans un même menu. |
| f4 | Devis | Pourquoi vos menus n'affichent-ils pas de prix ? | Chaque événement est unique (nombre d'invités, menu, lieu, niveau de service). Nous établissons donc un devis personnalisé à partir de votre demande. |
| f5 | Devis | Comment demander un devis ? | Remplissez le formulaire de devis, écrivez-nous sur WhatsApp, appelez-nous ou envoyez-nous un e-mail. |
| f6 | Devis | Combien de temps à l'avance faut-il nous contacter ? | Le plus tôt possible, dès que la date et le nombre d'invités sont connus, surtout pour les grands événements. |
| f7 | Services | Proposez-vous la livraison ? | Oui. Indiquez l'adresse de votre événement dans votre demande. *(zones [À CONFIRMER])* |
| f8 | Services | Assurez-vous le service sur place ? | Oui, une équipe peut installer, servir et veiller au bon déroulement de votre réception. |
| f9 | Services | Louez-vous du matériel ? | Oui, nous proposons la location de matériel de réception. *(catalogue [À CONFIRMER])* |
| f10 | Menus | Pouvez-vous adapter le menu à des allergies ou à des préférences ? | Parlez-nous de vos besoins (allergies, préférences, régimes) dans votre demande ; nous adaptons le menu dans la mesure du possible. |
| f11 | Réservation | Comment confirmer ma réservation ? | Après validation du devis, la réservation est confirmée selon les conditions précisées dans votre proposition. *(acompte [À CONFIRMER])* |
| f12 | Paiement | Quels modes de paiement acceptez-vous ? | Le paiement par Mobile Money (MTN, Orange) est prévu pour les acomptes. *(afficher uniquement quand le module est activé ; autres modes [À CONFIRMER])* |

---

## 10. Contact

- H1 : Contact · Intro : Une question, une date, un projet ? Écrivez-nous ou appelez-nous : nous répondons à chaque demande.
- **Canaux** : WhatsApp · Téléphone (2 numéros) · E-mail *(masqué si vide)* · Adresse *(masquée si vide)* · Horaires *(si vides : « Sur rendez-vous — contactez-nous par WhatsApp »)*
- **Formulaire** — labels : Nom complet · Téléphone · E-mail · Sujet (Devis / Question / Autre) · Message · Case : *J'accepte que mes informations soient utilisées pour répondre à ma demande (voir la politique de confidentialité).* · Bouton : Envoyer le message
- **Messages**
  - Succès : « Merci ! Votre message a bien été envoyé. Nous revenons vers vous très vite. »
  - Erreur serveur : « Un problème est survenu. Vous pouvez nous écrire directement sur WhatsApp. »
  - Champ requis : « Ce champ est obligatoire. »
  - Téléphone : « Entrez un numéro valide (ex. 6 95 51 15 34). »
  - E-mail : « Entrez une adresse e-mail valide. »
  - Consentement : « Merci de cocher la case pour continuer. »
  - Trop de demandes : « Trop de tentatives. Réessayez dans quelques minutes ou écrivez-nous sur WhatsApp. »

---

## 11. Assistant de devis (`devis`)

- H1 : Demander un devis · Intro : Quelques questions pour préparer une proposition sur mesure. Cela prend environ 2 minutes.
- Barre de progression : Étape {n} sur 5

| Étape | Titre | Libellés & options |
|---|---|---|
| 1 | Votre événement | **Type** : Privé · Professionnel · Associatif / public. **Sous-type** privé : Mariage · Anniversaire · Baptême · Communion · Repas en famille · Autre. Pro : Séminaire · Lancement de produit · Cocktail d'entreprise · Gala · Arbre de Noël · Autre. Asso : Banquet · Fête de fin d'année · Réception officielle · Autre |
| 2 | Date & invités | **Date de l'événement** · Case « Ma date est flexible » · **Nombre d'invités** (10 à 1 000) · **Ville / lieu de l'événement** · **Lieu** : « J'ai déjà un lieu » / « Je cherche encore un lieu » |
| 3 | Vos envies | **Cuisine** : Camerounaise · Africaine · Européenne · Un mélange · **Prestations** : Repas · Cocktail · Livraison · Service sur place · Location de matériel · **Plats sélectionnés** (chips retirables) · **Allergies / régimes particuliers** |
| 4 | Détails | **Budget indicatif par personne (facultatif)** : *[fourchettes à valider par le client]* · À discuter ensemble · **Précisions** (message libre) |
| 5 | Vos coordonnées | **Nom complet** · **Téléphone** · **E-mail** (recommandé) · **Contact préféré** : WhatsApp · Appel · E-mail · **Meilleur moment** · Case consentement |

- Boutons : Précédent · Suivant · Envoyer ma demande
- Récapitulatif avant envoi : « Vérifiez votre demande » + bouton « Modifier »
- **Page de confirmation** (`merci`) : H1 « Merci, votre demande est bien reçue ! » · « Votre référence : **{ref}**. Nous vous répondons rapidement. Pour accélérer, continuez sur WhatsApp. » · Bouton : « Continuer sur WhatsApp » · Lien : « Retour à l'accueil »

---

## 12. Pages légales (squelettes — ne rien inventer)

### 12.1 Mentions légales
- **Éditeur du site** : [Raison sociale — À COMPLÉTER] — Royal Flavour by AFA · Forme juridique : [À COMPLÉTER] · Siège : [À COMPLÉTER] · RCCM : [À COMPLÉTER] · NIU : [À COMPLÉTER]
- **Directeur de la publication** : [À COMPLÉTER]
- **Contact** : +237 695 51 15 34 · +237 677 91 58 00 · [E-mail À COMPLÉTER]
- **Hébergeur** : [À COMPLÉTER]
- **Propriété intellectuelle** : Les contenus de ce site (textes, images, logos) sont protégés. Toute reproduction sans autorisation est interdite.

### 12.2 Politique de confidentialité
Sections : *Données collectées* (nom, téléphone, e-mail, détails de l'événement, message) · *Finalité* (répondre à votre demande, établir un devis, organiser la prestation) · *Base* (votre demande/consentement) · *Destinataires* (équipe Royal Flavour by AFA ; prestataires techniques d'hébergement et d'envoi d'e-mails) · *Conservation* ([durée À CONFIRMER]) · *Vos droits* (accès, rectification, suppression — contact [À COMPLÉTER]) · *Cookies* (aucun cookie de suivi par défaut ; message adapté si une mesure d'audience est activée) · *Paiement* (si activé : les paiements Mobile Money sont traités par [prestataire À COMPLÉTER] ; le site ne stocke pas de données de carte).
> Relecture juridique recommandée avant publication.

### 12.3 Conditions de réservation
Sections : *Devis* (validité [À COMPLÉTER]) · *Acompte et confirmation* ([montant/% À COMPLÉTER] ; paiement par Mobile Money ou autre mode [À COMPLÉTER]) · *Modification du nombre d'invités* ([délai À COMPLÉTER]) · *Annulation* ([conditions À COMPLÉTER]) · *Allergies et régimes* (information obligatoire à la commande) · *Livraison et service* ([créneaux/zones À COMPLÉTER]) · *Matériel loué* (état, restitution, responsabilité [À COMPLÉTER]) · *Force majeure* · *Contact*.

---

## 13. SEO metadata (titles ≤ 60 caractères · descriptions ≤ 155)

| Page | Title | Meta description |
|---|---|---|
| Accueil | Royal Flavour by AFA – Traiteur & événementiel au Cameroun | Traiteur pour mariages, cérémonies et événements d'entreprise. Cuisine camerounaise, africaine et européenne, de 10 à 1 000 invités. Devis sur demande. |
| Services | Services traiteur & événementiel – Royal Flavour by AFA | Événements privés, professionnels et associatifs : repas, cocktails, livraison, service sur place et location de matériel. Demandez votre devis. |
| Événements privés | Traiteur mariage & fêtes privées – Royal Flavour by AFA | Mariage, anniversaire, baptême, communion, repas en famille : une cuisine généreuse et un service soigné. Devis personnalisé. |
| Événements pro | Traiteur séminaire & entreprise – Royal Flavour by AFA | Séminaire, lancement de produit, cocktail d'entreprise, gala, arbre de Noël : repas, livraison et service sur place. Devis sur demande. |
| Événements asso | Traiteur banquet & réception – Royal Flavour by AFA | Banquets, fêtes de fin d'année et réceptions officielles jusqu'à 1 000 invités. Menus pour grands groupes, devis personnalisé. |
| Livraison & matériel | Livraison, service & location de matériel – Royal Flavour | Livraison de repas, service sur place et location de matériel de réception pour vos événements. Demandez un devis. |
| Menus | Menus camerounais, africains & européens – Royal Flavour | Découvrez nos menus : ndolé, poulet DG, riz jollof, plats européens et plus encore. Sélectionnez vos plats, recevez un devis. |
| Formules | Formules traiteur : buffet, table, cocktail – Royal Flavour | Buffet, service à table, cocktail, livraison entreprise ou formule clé en main : trouvez la formule adaptée à votre événement. |
| Galerie | Galerie photos – Royal Flavour by AFA | Plats, buffets et réceptions préparés par Royal Flavour by AFA. Inspirez-vous pour votre prochain événement. |
| Témoignages | Avis & témoignages clients – Royal Flavour by AFA | Découvrez les retours de nos clients après leurs événements avec Royal Flavour by AFA, traiteur & événementiel. |
| À propos | À propos – Royal Flavour by AFA, traiteur & événementiel | Découvrez Royal Flavour by AFA : une cuisine camerounaise, africaine et européenne pour des réceptions de 10 à 1 000 invités. |
| FAQ | Questions fréquentes – Royal Flavour by AFA | Capacité, événements, menus, livraison, matériel, devis : retrouvez les réponses à vos questions sur nos services de traiteur. |
| Contact | Contact & devis – Royal Flavour by AFA | Contactez Royal Flavour by AFA par WhatsApp, téléphone ou formulaire. Nous répondons à chaque demande de devis. |
| Devis | Demander un devis – Royal Flavour by AFA | Remplissez notre formulaire en 2 minutes : date, invités, menu. Recevez une proposition sur mesure. |

*(Ajouter la ville réelle dans les titres locaux uniquement quand elle est confirmée — O-01. Les titres ci-dessus seront raccourcis au besoin pour rester ≤ 60 caractères.)*

**OG par défaut** : titre = Title de la page · description = meta · image 1200×630 (placeholder sombre avec wordmark, puis vraie photo).

---

## 14. E-mails & messages

### 14.1 E-mail au client (notification)
- **Objet** : `Nouvelle demande de devis {ref} — {type} / {sousType} — {invites} invités`
- **Corps** :
```
Nouvelle demande de devis — Référence {ref}
Reçue le {dateHeure} (Africa/Douala)

ÉVÉNEMENT
Type : {type} — {sousType}
Date : {date} {dateFlexible}
Invités : {invites}
Ville / lieu : {ville} ({statutLieu})

PRESTATIONS
Cuisine(s) : {cuisines}
Services : {services}
Plats sélectionnés : {plats}
Allergies / régimes : {regimes}
Budget indicatif / pers. : {budget}

DÉTAILS : {message}

CONTACT
Nom : {nom}
Téléphone : {telephone}   (WhatsApp : {lienWhatsApp})
E-mail : {email}
Préférence : {preference} — Meilleur moment : {moment}
```

### 14.2 E-mail de confirmation au visiteur (si e-mail fourni)
- **Objet** : `Royal Flavour by AFA — Nous avons bien reçu votre demande ({ref})`
- **Corps** :
```
Bonjour {nom},

Merci de votre confiance ! Nous avons bien reçu votre demande de devis (référence {ref}).
Notre équipe l'étudie et revient vers vous très prochainement.

Récapitulatif : {type} — {sousType} · {date} · {invites} invités

Pour échanger plus vite, écrivez-nous sur WhatsApp : {lienWhatsApp}
ou appelez-nous : +237 695 51 15 34 / +237 677 91 58 00

À très bientôt,
L'équipe Royal Flavour by AFA
```

### 14.3 Messages WhatsApp (pré-remplis, URL-encodés)
- **Général (bouton flottant / en-tête)** : `Bonjour Royal Flavour by AFA 👋 Je souhaite des informations sur vos services de traiteur.`
- **Depuis un plat (menus)** : `Bonjour Royal Flavour by AFA 👋 Je suis intéressé(e) par : {plat}. Pouvez-vous me proposer un devis ?`
- **Récapitulatif devis (page merci)** : voir TECH §9.4.
- **Depuis une formule** : `Bonjour Royal Flavour by AFA 👋 Je souhaite un devis pour la {formule}.`

### 14.4 Reçu d'acompte (Phase 6)
- **Objet** : `Royal Flavour by AFA — Acompte reçu ({ref})`
- **Corps** : « Bonjour {nom}, nous confirmons la réception de votre acompte de {montant} FCFA pour l'événement du {date} (référence {ref}). Merci pour votre confiance ! »

---

## 15. Messages prêts à envoyer au client

### 15.1 Collecte des informations manquantes (WhatsApp)
```
Bonjour AFA 👋 Pour finaliser votre site Royal Flavour, j'ai besoin des éléments suivants :

1) Adresse complète et ville (pour la carte Google et le référencement local)
2) Horaires ou « sur rendez-vous »
3) Adresse e-mail professionnelle (réception des demandes de devis)
4) Quel numéro est sur WhatsApp : 695 51 15 34 ou 677 91 58 00 ?
5) Logo (fichier original) et couleurs de la marque, si vous en avez
6) Liens Facebook / Instagram / TikTok / YouTube
7) Photos professionnelles (plats, buffets, équipe, livraison, matériel) + vidéo éventuelle
8) 3 à 5 témoignages de clients avec leur accord (nom, type d'événement)
9) Nom officiel de l'entreprise, RCCM, NIU (pour les mentions légales)
10) Zones de livraison et liste du matériel que vous louez
11) Conditions : acompte (%), annulation, délais de devis
12) Compte Mobile Money marchand (MTN / Orange) pour les acomptes en ligne
13) Souhaitez-vous le site en français seulement, ou aussi en anglais ?
14) Les plats et formules proposés sur le site sont-ils corrects ? (je vous envoie la liste)

Merci !
```

### 15.2 Demande de témoignage (à envoyer aux anciens clients)
```
Bonjour {prénom} 😊 Merci encore de nous avoir confié votre {événement}. Votre avis compte beaucoup pour nous.
Pourriez-vous nous écrire 2-3 phrases sur votre expérience, et nous autoriser à les publier sur notre site avec votre prénom ?
Merci du fond du cœur !
Royal Flavour by AFA
```

---

## 16. Chaînes anglaises de base (pour la Phase 7, facultative)

| Key | EN |
|---|---|
| nav.home / services / menus / formules / gallery / testimonials / about / contact | Home / Services / Menus / Packages / Gallery / Testimonials / About / Contact |
| cta.quote | Request a quote |
| cta.whatsapp | Chat on WhatsApp |
| cta.call | Call us |
| cta.menus | Discover our menus |
| cta.talk | Let's talk about your event |
| badge.quote | Quote on request |
| hero.h1 | Royal flavours for your finest moments |
| hero.sub | Weddings, ceremonies, corporate events: Cameroonian, African and European cuisine, served with elegance, from 10 to 1,000 guests. |
| capacity.h2 | From 10 to 1,000 guests |
| services.delivery / onsite / rental | Delivery / On-site service / Equipment rental |
| form.success | Thank you! Your message has been sent. We will get back to you shortly. |

Les noms de plats restent en version originale (Ndolé, Poulet DG, etc.) avec une courte glose anglaise facultative.

---

## 17. Conventions de texte alternatif (images)

- Plat : « {Nom du plat}, présenté sur assiette » (ex. « Ndolé servi avec du plantain mûr frit »)
- Buffet : « Buffet de {type d'événement} dressé par Royal Flavour by AFA »
- Équipe : « L'équipe de service de Royal Flavour by AFA lors d'une réception »
- Livraison : « Plats préparés pour une livraison »
- Décoratif / placeholder : `alt=""` (non exposé comme contenu)
- Ne jamais écrire « image de », « photo de » en tête.

---

## 18. Microcopy d'interface (UX premium)

| Contexte | Texte |
|---|---|
| Indication de défilement (hero) | Découvrir |
| Retour en haut | Haut de page |
| Plateau de sélection — titre | Ma sélection ({n}) |
| Plateau — action principale | Voir ma demande |
| Plateau — vider | Tout retirer |
| Plateau — vide | Aucun plat sélectionné pour le moment. |
| Plat ajouté (bouton) | Ajouté ✓ |
| Plat retiré (bouton) | Ajouter à ma demande |
| Assistant — enregistrement local | Votre demande est conservée sur cet appareil jusqu'à son envoi. |
| Assistant — envoi en cours | Envoi en cours… |
| Assistant — hors ligne | Vous semblez hors ligne. Votre demande est conservée : réessayez dans un instant. |
| Assistant — étape précédente / suivante | Précédent · Suivant |
| Copier un numéro | Copier le numéro |
| Numéro copié | Numéro copié |
| Galerie — lightbox | Fermer · Précédent · Suivant · Image {n} sur {total} |
| Filtres vides | Aucun résultat pour ce filtre. |
| Chargement | Chargement… |
| Menu mobile — ouvrir / fermer | Ouvrir le menu · Fermer le menu |
| Avis de mesure d'audience *(uniquement si un outil avec cookies est activé)* | Nous utilisons un outil de mesure d'audience pour améliorer le site. · Accepter · Refuser |

---

## 19. Pages système

### 19.1 `404`
- H1 : Page introuvable
- Texte : Cette page n'existe pas ou a été déplacée. Retournez à l'accueil ou parlez-nous de votre événement.
- Boutons : Retour à l'accueil · Demander un devis · Discuter sur WhatsApp

### 19.2 Page de confirmation d'envoi du message de contact
- H1 : Message envoyé
- Texte : Merci ! Votre message a bien été envoyé. Nous revenons vers vous très vite.
- Boutons : Retour à l'accueil · Discuter sur WhatsApp

---

## 20. Options complémentaires (proposition — **masquées tant que le client ne confirme pas**, `offered: false`)

*Ces options sont des idées de prestations courantes dans le métier de traiteur. Elles ne sont publiées que si Royal Flavour by AFA les propose réellement (O-17). La « location de matériel » est déjà confirmée et n'est donc pas listée ici.*

- Titre de bloc : Options pour compléter votre réception *(affiché seulement si au moins une option est active)*
- Mention : *Chaque option est précisée dans votre devis.*

| id | Nom | Description (FR) |
|---|---|---|
| degustation | Dégustation de menu | Goûtez une sélection de plats avant de valider votre menu. |
| cocktail-accueil | Cocktail d'accueil | Un moment convivial pour recevoir vos invités dès leur arrivée. |
| gateaux-douceurs | Gâteaux & douceurs | Des pièces sucrées pour conclure votre réception en beauté. |
| decoration-table | Décoration de table | Une mise en place soignée, en harmonie avec votre événement. |
| service-boissons | Service de boissons | Des boissons fraîches et un service adaptés à votre réception. |

> **Agent:** convert to `data/addons.json` (`{ id, name, description, offered:false, image }`). Do not add options that are not listed here.

---

## 21. Hero animé & mouvement — textes d'accessibilité

| Contexte | Texte |
|---|---|
| Vidéo d'ambiance — libellé | Vidéo d'ambiance Royal Flavour by AFA |
| Bouton pause | Mettre la vidéo en pause |
| Bouton lecture | Lire la vidéo |
| Bouton « Voir notre univers en vidéo » *(masqué sans vidéo)* | Voir notre univers en vidéo |
| Diaporama du hero — pause / lecture | Mettre le diaporama en pause · Reprendre le diaporama |
| Diapositive {n} sur {total} | Diapositive {n} sur {total} |
