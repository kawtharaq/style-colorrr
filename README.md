# StylePalette v2.0

> Votre palette de couleurs personnelle basée sur votre morphologie, la couleur de vos yeux et votre teinte de peau.

## 🚀 Installation & Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm start

# 3. Build production
npm run build
```

## 📁 Structure du projet

```
src/
├── App.jsx                   # Routeur principal
├── App.css                   # Styles globaux
├── index.js                  # Point d'entrée React
├── data/
│   └── constants.js          # Données (yeux, peaux, morphologies, garde-robe)
├── hooks/
│   └── useAuth.js            # Authentification (localStorage)
├── pages/
│   ├── LandingPage.jsx       # Page d'accueil marketing
│   ├── HomePage.jsx          # Page de saisie des mesures
│   ├── ResultPage.jsx        # Page résultat + conseils IA
│   ├── AuthPage.jsx          # Modal connexion / inscription
│   └── AccountPage.jsx       # Panel compte utilisateur
└── utils/
    └── colorUtils.js         # Algorithmes couleurs + export
```

## ✨ Fonctionnalités

| Feature | Description |
|---------|-------------|
| 🏠 Landing page | Page d'accueil avec présentation des fonctionnalités |
| ⏳ Détection morphologie | Sablier, Pomme, Poire, Rectangle, Triangle inversé |
| 🎨 Palette IA | 8 couleurs générées selon morphologie + yeux + peau |
| 👗 Recommandations | Tenues par occasion (Casual, Bureau, Soirée, Sport) |
| ✨ Conseils IA | Conseils personnalisés générés par Claude (API Anthropic) |
| 📤 Export | PNG, JSON, Variables CSS |
| 👤 Compte | Inscription, connexion, historique, favoris |
| ✦ Surprise me | Génération aléatoire pour explorer |

## 🔑 API Anthropic

L'application utilise l'API Claude pour générer des conseils personnalisés.
Assurez-vous que la clé API est configurée dans votre environnement.

> Si vous utilisez `create-react-app`, ajoutez dans un fichier `.env` :
> ```
> REACT_APP_ANTHROPIC_KEY=sk-ant-...
> ```
> Puis dans `ResultPage.jsx`, remplacez l'en-tête par :
> ```js
> 'x-api-key': process.env.REACT_APP_ANTHROPIC_KEY,
> 'anthropic-version': '2023-06-01',
> 'anthropic-dangerous-direct-browser-access': 'true',
> ```

## 🎨 Design

- **Fonts** : Playfair Display (titres) + DM Sans (corps)
- **Palette** : Beige chaud `#F5F3EF`, Or `#B8945A`, Noir `#1A1A1A`
- **Style** : Luxe minimal, cartes blanches, animations douces
