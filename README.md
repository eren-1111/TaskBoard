
---

# TaskBoard - Tableau de Bord de Gestion de Tâches

## 📝 Description du Projet
[cite_start]**TaskBoard** est une application Angular professionnelle développée dans le cadre du TP N°4 à l'**ENS Meknès**[cite: 436, 439]. [cite_start]Ce projet clôture la série de 4 TPs en intégrant des concepts avancés comme l'authentification simulée, la gestion d'état avec **Signals**, les **tests unitaires**, et l'optimisation des performances[cite: 442, 458].

## 🚀 Fonctionnalités Clés
* [cite_start]**Authentification complète** : Système de Login/Register avec `AuthGuard` et persistance dans le `localStorage`[cite: 476, 721].
* [cite_start]**Gestion CRUD Réelle** : Création, lecture, mise à jour et suppression de tâches persistées via `json-server`[cite: 462, 488].
* [cite_start]**Dashboard Dynamique** : Statistiques en temps réel (taux de complétion, compteurs par statut) utilisant des `computed signals`[cite: 477, 758, 762].
* [cite_start]**Filtres Avancés** : Recherche par titre et filtrage par statut ou priorité[cite: 479, 854].
* [cite_start]**Performance Optimisée** : Utilisation du **Lazy Loading**, de la stratégie **OnPush**, et du chargement différé **@defer**[cite: 461, 829, 835].
* [cite_start]**Tests Unitaires** : Suite de tests avec **Jasmine** et **Karma** pour les services et les pipes[cite: 480, 797].

## 🛠️ Installation et Démarrage

### 1. Prérequis
* Node.js et npm installés.
* Angular CLI installé (`npm install -g @angular/cli`).

### 2. Installation des dépendances
```bash
npm install
npm install -g json-server
```

### 3. Lancement du Backend (Terminal 1)
[cite_start]L'API REST est simulée par `json-server` sur le port 3000[cite: 588].
```bash
json-server --watch db.json --port 3000
```

### 4. Lancement du Frontend (Terminal 2)
```bash
ng serve --open
```

## 🧪 Tests
[cite_start]Pour exécuter les tests unitaires[cite: 867]:
```bash
ng test
```

## 🏗️ Architecture du Projet
* [cite_start]**Composants Standalone** : Login, Register, Dashboard, TaskList, TaskForm, etc[cite: 494].
* [cite_start]**Services** : `AuthService`, `TaskService`, `ToastService`[cite: 496, 497, 498].
* [cite_start]**Guards** : `authGuard` (protection des routes) et `guestGuard`[cite: 721, 728].
* [cite_start]**Pipes** : `PriorityLabelPipe` et `DateRelativePipe`[cite: 652].

## 🌐 Déploiement
* [cite_start]**URL de l'application** : `[VOTRE_URL_ICI]` (ex: Vercel ou Netlify)[cite: 842].
* [cite_start]**Note sur l'API** : Pour la version déployée, l'API a été configurée sur `[Render/Railway/JSONPlaceholder]` car `localhost` n'est pas accessible en ligne[cite: 847].

---
**Auteur** : LAMRANI YASSIR 
**Encadré par** : Pr. ABDELLAQUI (ENS Meknès)
[cite_start]**Année Universitaire** : 2025-2026 