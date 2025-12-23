# 🎯 Regex Tester - Testeur d'Expressions Régulières

<div align="center">

![Regex Tester](https://img.shields.io/badge/React-18.2.0-61dafb?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)

**Testez et analysez vos expressions régulières en temps réel avec une interface élégante**

[Demo](#) • [Fonctionnalités](#-fonctionnalités) • [Installation](#-installation) • [Utilisation](#-utilisation)

</div>


## ✨ Fonctionnalités

### 🔍 Test en Temps Réel
- ✅ Validation instantanée de vos regex
- ✅ Surlignage des correspondances dans le texte
- ✅ Affichage des erreurs de syntaxe
- ✅ Support des flags (g, i, m)

### 🎨 Interface Moderne
- 🌙 Design dark élégant pour le code
- 📝 Cards pour une meilleure lisibilité
- 🎭 Highlights colorés (jaune pour les matchs)
- ⚡ Animations fluides et transitions

### 📊 Analyse Détaillée
- 🔢 Compteur de correspondances
- 📍 Position de chaque match (index)
- 👥 Groupes capturés avec badges
- 📋 Copie rapide des résultats

### 💾 Gestion des Patterns
- 💿 Sauvegarde locale (localStorage)
- 📂 Liste de patterns sauvegardés
- 🔄 Chargement rapide d'un pattern
- 🗑️ Suppression facile

### 📚 Aide-Mémoire Intégré
- 📖 Cheatsheet complète des regex
- 🔤 Caractères spéciaux
- 🔢 Quantificateurs
- 📦 Groupes et captures
- 🎯 Classes de caractères

### 🚀 Exemples Rapides
- 📧 Email
- 📱 Téléphone
- 🌐 URL
- 📅 Date

### 📤 Export des Résultats
- 💾 Export JSON et CSV des résultats
- 📋 Copie rapide de chaque match
- 📊 Statistiques du texte (caractères, lignes, mots)

---

## 🚀 Installation

### Prérequis

- **Node.js** v14.0.0 ou supérieur
- **npm** v6.0.0 ou supérieur

### Étapes d'installation
```bash
# 1. Cloner le repository
git clone https://github.com/bryanyaobd/regex-tester.git

# 2. Accéder au dossier
cd regex-tester

# 3. Installer les dépendances
npm install

# 4. Lancer l'application
npm start
```

L'application sera accessible sur **http://localhost:3000**

---

## 🛠️ Technologies Utilisées

| Technologie | Description |
|------------|-------------|
| **React 18.2** | Framework UI |
| **Lucide React** | Bibliothèque d'icônes |
| **LocalStorage API** | Sauvegarde locale |
| **CSS3** | Animations et styles |

---

## 📖 Utilisation

### 1️⃣ Entrer votre Regex
```
/\d{3}-\d{3}-\d{4}/g
```

- Entrez votre expression régulière dans le champ principal
- Sélectionnez les flags : **g** (global), **i** (insensible à la casse), **m** (multi-ligne)

### 2️⃣ Tester avec du Texte
```
Mon numéro est 123-456-7890
Appelez-moi au 098-765-4321
```

- Entrez le texte à tester
- Les correspondances seront surlignées en jaune
- Utilisez les exemples rapides pour tester rapidement

### 3️⃣ Analyser les Résultats

- **Nombre de correspondances** : Badge violet en haut
- **Position** : Index de chaque match
- **Groupes capturés** : Badges colorés avec les valeurs
- **Copie** : Cliquez sur l'icône pour copier un match

### 4️⃣ Sauvegarder

- Cliquez sur **"Sauvegarder"** pour enregistrer votre pattern
- Donnez-lui un nom descriptif
- Retrouvez-le dans la sidebar "Patterns Sauvegardés"

### 5️⃣ Exporter

- Cliquez sur **"Exporter"** pour télécharger les résultats en JSON ou CSV pour télécharger les résultats en CSV
- Le fichier contiendra : pattern, flags, texte de test, et tous les matchs

---

## 🎨 Exemples de Regex

### Email
```regex
[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}
```

### Téléphone (FR)
```regex
0[1-9](?:[0-9]{2}){4}
```

### URL
```regex
https?://[\w\-]+(\.[\w\-]+)+[/#?]?.*$
```

### Date (JJ/MM/AAAA)
```regex
\d{2}/\d{2}/\d{4}
```

### Code Postal (FR)
```regex
\d{5}
```

### Mot de Passe Fort
```regex
^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$
```

## 🎯 Fonctionnalités à Venir

- [ ] Mode sombre complet (pas seulement les code blocks)
- [ ] Plus d'exemples de regex
- [ ] Historique des tests
- [ ] Partage de patterns via URL
- [ ] Suggestions de regex basées sur le texte
- [ ] Tests unitaires automatiques
- [ ] Performance metrics
- [ ] Support de regex avancés (lookahead, lookbehind)

---

## 🤝 Contribution

Les contributions sont les bienvenues ! 

1. **Fork** le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une **Pull Request**

---

## 🐛 Signaler un Bug

Ouvrez une [issue](https://github.com/bryanyaobd/regex-tester/issues) avec :
- Description du problème
- Étapes pour reproduire
- Screenshots si possible
- Navigateur et version

## 👨‍💻 Auteur

**Votre Nom**

- Email: yaobryan22@gmail.com

---

## 🙏 Remerciements

- [React](https://reactjs.org/) - Framework UI
- [Lucide Icons](https://lucide.dev/) - Icônes élégantes
- [MDN Web Docs](https://developer.mozilla.org/) - Documentation regex
- Tous les contributeurs

---

## 📊 Statistiques

![GitHub stars](https://img.shields.io/github/stars/votre-username/regex-tester?style=social)
![GitHub forks](https://img.shields.io/github/forks/votre-username/regex-tester?style=social)

---

<div align="center">

**⭐ N'oubliez pas de mettre une étoile si ce projet vous aide ! ⭐**

Made with ❤️ and ☕

</div>