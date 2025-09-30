// Types pour les articles de blog
export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  category: string;
  tags: string[];
  publishedAt: Date;
  readTime: number; // en minutes
  featured: boolean;
  imageUrl: string;
}

// Articles de blog fictifs pour Dimouzika Club
export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "10 exercices pour améliorer votre technique piano",
    subtitle: "Libérez votre potentiel musical avec des exercices éprouvés qui transforment votre jeu",
    excerpt: "Vous adorez le piano mais vos mains se crispent et vos doigts manquent de rapidité ? Découvrez 10 exercices essentiels pour briser vos blocages techniques et retrouver le plaisir de jouer avec aisance et fluidité.",
    content: `# 10 exercices pour améliorer votre technique piano

## Problème – Le blocage qui gâche votre plaisir

Vous adorez le piano. Vous rêvez de jouer vos morceaux préférés avec aisance, de laisser vos doigts glisser naturellement sur les touches.

Mais la réalité est souvent plus dure :

- Vos mains se crispent,
- Vos doigts manquent de rapidité,
- Les passages techniques deviennent une montagne insurmontable,
- Et au lieu de ressentir de la joie, vous êtes frustré, parfois découragé.

Vous vous reconnaissez ? Rassurez-vous, vous n'êtes pas seul.

## Agitation – Quand la frustration devient votre pire ennemie

Pire encore, cette frustration peut vous pousser à :

- Abandonner certains morceaux que vous aimez,
- Jouer avec peur au lieu de jouer avec passion,
- Perdre la motivation et douter de vos capacités.

## Solution – 10 exercices qui changeront votre jeu

Mais imaginez un instant : **et si quelques exercices simples pouvaient transformer votre jeu en seulement quelques semaines ?**

C'est exactement ce que nous vous proposons aujourd'hui. 10 exercices, utilisés par les plus grands pianistes, pour libérer votre potentiel musical.

### 1. Les gammes chromatiques pour la fluidité

Les gammes chromatiques développent l'indépendance des doigts et la régularité du jeu.

**Comment faire :**
- Commencez lentement, note par note
- Utilisez tous les doigts de manière égale
- Augmentez progressivement la vitesse

### 2. Les arpèges pour l'élégance

Les arpèges donnent de la grâce et de la fluidité à votre jeu.

**Technique :**
- Gardez le poignet souple
- Anticipez les mouvements de la main
- Travaillez d'abord les accords, puis les arpèges

### 3. Les octaves pour la puissance

Les octaves développent la force et l'endurance des mains.

**Conseils :**
- Utilisez le mouvement du poignet, pas seulement les doigts
- Gardez les épaules détendues
- Travaillez par petites séquences

### 4. Les accords répétés pour la précision

Cet exercice améliore la coordination et la précision.

**Méthode :**
- Commencez par des accords simples
- Gardez les doigts proches des touches
- Variez les dynamiques (fort/doux)

### 5. Le staccato pour l'articulation

Le staccato développe la réactivité et la précision des doigts.

**Technique :**
- Mouvements courts et secs
- Rebond naturel des doigts
- Alternez avec du legato pour le contraste

### 6. Les trilles pour la virtuosité

Les trilles améliorent la rapidité et l'indépendance des doigts.

**Progressions :**
- Commencez très lentement
- Alternez deux doigts de manière égale
- Augmentez progressivement la vitesse

### 7. Les exercices de Hanon pour la force

Les exercices de Hanon renforcent tous les doigts de manière égale.

**Utilisation :**
- 15 minutes par jour suffisent
- Concentrez-vous sur la régularité
- Variez les rythmes

### 8. Les gammes en mouvement contraire

Cet exercice développe la coordination entre les deux mains.

**Technique :**
- Commencez très lentement
- Gardez les mains synchronisées
- Augmentez progressivement le tempo

### 9. Les exercices de Czerny pour la musicalité

Les études de Czerny allient technique et musicalité.

**Approche :**
- Choisissez des études adaptées à votre niveau
- Travaillez l'expression autant que la technique
- Ne négligez pas les nuances

### 10. L'improvisation pour la créativité

L'improvisation libère votre créativité et améliore votre oreille musicale.

**Méthode :**
- Commencez par des gammes simples
- Explorez différents rythmes
- Laissez-vous porter par votre instinct musical

## Conclusion – Votre transformation commence maintenant

Ces 10 exercices, pratiqués régulièrement, transformeront votre technique pianistique en quelques mois.

**Le secret ?** La régularité prime sur l'intensité. 20 minutes par jour valent mieux que 3 heures une fois par semaine.

Commencez dès aujourd'hui. Choisissez 2 ou 3 exercices qui vous attirent le plus, et pratiquez-les quotidiennement.

Votre piano vous remerciera, et surtout, vous retrouverez ce plaisir pur de jouer que vous cherchez depuis si longtemps.`,
    author: {
      name: "Sarah Martinez",
      role: "Professeure de Piano",
      avatar: "👩🏻‍🏫"
    },
    category: "Technique",
    tags: ["Piano", "Technique", "Exercices", "Débutant", "Intermédiaire"],
    publishedAt: new Date("2024-01-15"),
    readTime: 8,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=600&fit=crop"
  },
  {
    id: "2",
    title: "Comment choisir votre première guitare ?",
    subtitle: "Le guide complet pour faire le bon choix sans se ruiner",
    excerpt: "Acheter sa première guitare peut sembler compliqué. Entre les différents types, les marques, et les prix, comment s'y retrouver ? Découvrez nos conseils d'experts pour choisir l'instrument parfait selon votre style et votre budget.",
    content: `# Comment choisir votre première guitare ?

Vous avez décidé de vous lancer dans l'aventure guitaristique ? Félicitations ! Mais face à la multitude de choix disponibles, vous vous sentez peut-être un peu perdu.

## Les types de guitares

### Guitare classique
- Cordes en nylon, plus douces pour les doigts
- Manche plus large, idéal pour les débutants
- Son doux et chaleureux
- Prix abordable

### Guitare folk
- Cordes en acier, son plus brillant
- Manche plus fin que la classique
- Polyvalente pour différents styles
- Légèrement plus chère

### Guitare électrique
- Nécessite un amplificateur
- Son modulable à l'infini
- Plus facile à jouer physiquement
- Budget plus important (guitare + ampli)

## Conseils pour bien choisir

### Définissez votre style musical
- Rock/Metal → Électrique
- Folk/Country → Folk acoustique  
- Classique/Flamenco → Classique
- Jazz → Demi-caisse ou électrique

### Fixez votre budget
- Débutant : 150-300€ pour une acoustique
- Électrique complète : 300-500€ minimum
- N'oubliez pas les accessoires !

### Testez avant d'acheter
- Confort du manche
- Son qui vous plaît
- Qualité de fabrication
- Conseils du vendeur

## Marques recommandées

**Pour débuter en acoustique :**
- Yamaha (FG800, C40)
- Cort (AD810, AC120)
- Lag (T70A, T80A)

**Pour débuter en électrique :**
- Yamaha Pacifica
- Squier (Stratocaster, Telecaster)
- Epiphone Les Paul

## Les accessoires indispensables

- **Accordeur** : indispensable pour rester juste
- **Médiators** : plusieurs épaisseurs
- **Sangle** : pour jouer debout
- **Câble jack** : pour l'électrique
- **Ampli d'exercice** : 10-15W suffisent

## Erreurs à éviter

- Acheter trop bas de gamme (instrument injouable)
- Choisir selon l'apparence uniquement
- Négliger le réglage (action des cordes)
- Oublier l'entretien (changement de cordes)

## Conclusion

Choisir sa première guitare est un moment important. Prenez votre temps, testez plusieurs instruments, et n'hésitez pas à demander conseil.

L'important n'est pas d'avoir la guitare parfaite dès le début, mais un instrument qui vous donne envie de jouer tous les jours !`,
    author: {
      name: "Ahmed Ben Salem",
      role: "Professeur de Guitare",
      avatar: "👨🏽‍🏫"
    },
    category: "Guide",
    tags: ["Guitare", "Débutant", "Achat", "Conseils", "Guide"],
    publishedAt: new Date("2024-01-20"),
    readTime: 6,
    featured: true,
    imageUrl: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&h=600&fit=crop"
  },
  {
    id: "3",
    title: "L'histoire de la musique tunisienne moderne",
    subtitle: "Des années 50 à aujourd'hui : évolution et influences",
    excerpt: "Plongez dans l'évolution fascinante de la musique tunisienne moderne. Des pionniers des années 50 aux nouvelles générations d'artistes, découvrez comment la Tunisie a créé son identité musicale unique entre tradition et modernité.",
    content: `# L'histoire de la musique tunisienne moderne

La musique tunisienne a connu une évolution remarquable au cours des dernières décennies, créant un pont unique entre tradition et modernité.

## Les années fondatrices (1950-1970)

### Les pionniers
La musique tunisienne moderne trouve ses racines dans les années 50 avec des artistes visionnaires comme :

- **Anouar Brahem** : révolutionna le oud traditionnel
- **Salah Mahdi** : fusion entre musique orientale et occidentale
- **Raoul Journo** : apport de la musique classique européenne

### L'indépendance et l'identité musicale
Après 1956, la Tunisie cherche son identité musicale propre :
- Création de l'Orchestre de la Radio Tunisienne
- Développement du théâtre musical
- Émergence de la chanson tunisienne moderne

## L'âge d'or (1970-1990)

### Les grandes voix
Cette période voit naître les légendes :

**Oulaya**
- Voix emblématique de la chanson tunisienne
- Répertoire mêlant tradition et modernité
- Influence durable sur les générations suivantes

**Saber Rebaï**
- Modernisation de la chanson orientale
- Succès dans tout le monde arabe
- Innovation dans les arrangements musicaux

### Évolutions stylistiques
- Introduction d'instruments occidentaux
- Fusion avec le jazz et la world music
- Développement de la variété tunisienne

## La révolution moderne (1990-2010)

### Nouveaux genres
L'apparition de nouveaux styles transforme le paysage musical :

**Le Rap tunisien**
- Expression d'une jeunesse urbaine
- Textes engagés socialement
- Balti, précurseur du genre

**La fusion world**
- Incorporation d'influences mondiales
- Collaboration internationale
- Festival de Carthage comme catalyseur

### Technologie et diffusion
- Démocratisation de l'enregistrement
- Télévisions musicales satellites
- Premiers pas sur internet

## L'ère numérique (2010-aujourd'hui)

### La révolution et la musique
La révolution de 2011 libère l'expression artistique :
- Explosion créative
- Musiques de contestation
- Nouveaux talents émergents

### Genres contemporains
**Electro-chaâbi**
- Fusion électronique et musique populaire
- Succès international d'artistes comme Emel Mathlouthi
- Innovation dans la production

**Hip-hop conscient**
- Messages sociaux et politiques
- Reconnaissance internationale
- Impact sur la jeunesse

### Artistes de la nouvelle génération
- **Emel Mathlouthi** : voix de la révolution
- **Ghalia Benali** : fusion world reconnue
- **Dhafer Youssef** : jazz oriental innovant

## Influences et échanges

### Apports extérieurs
La musique tunisienne s'enrichit constamment :
- Musique gnawa du Maghreb
- Jazz et blues occidentaux
- Musiques électroniques contemporaines

### Rayonnement international
- Festivals mondiaux
- Collaborations avec des artistes étrangers
- Reconnaissance de l'UNESCO

## Défis et perspectives

### Préservation vs innovation
Le défi constant entre :
- Sauvegarde du patrimoine traditionnel
- Nécessité d'évoluer avec son époque
- Transmission aux nouvelles générations

### L'avenir de la musique tunisienne
- Digitalisation et streaming
- Nouvelles plateformes de diffusion
- Formation musicale moderne

## Conclusion

La musique tunisienne moderne illustre parfaitement la capacité d'une culture à se renouveler tout en préservant son âme.

Des mélodies traditionnelles du malouf aux beats contemporains du rap, la Tunisie continue d'écrire son histoire musicale avec passion et créativité.

Cette richesse fait de la scène musicale tunisienne l'une des plus dynamiques du monde arabe, promettant encore de belles découvertes pour les années à venir.`,
    author: {
      name: "Dr. Amina Sfar",
      role: "Musicologue",
      avatar: "👩🏽‍🎓"
    },
    category: "Culture",
    tags: ["Histoire", "Tunisie", "Musique moderne", "Culture", "Patrimoine"],
    publishedAt: new Date("2024-01-10"),
    readTime: 12,
    featured: false,
    imageUrl: "https://images.unsplash.com/photo-1493225384153-d6deaf52f87c?w=800&h=600&fit=crop"
  }
];

// Fonctions utilitaires
export const getAllCategories = (): string[] => {
  return Array.from(new Set(blogPosts.map(post => post.category)));
};

export const getFeaturedPosts = (limit: number = 3): BlogPost[] => {
  return blogPosts.filter(post => post.featured).slice(0, limit);
};

export const getRecentPosts = (limit: number = 5): BlogPost[] => {
  return blogPosts
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    .slice(0, limit);
};

export const getPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};

export const getPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};

export const getPostsByTag = (tag: string): BlogPost[] => {
  return blogPosts.filter(post => post.tags.includes(tag));
};