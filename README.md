# 📸 PhotoLiker - Challenge Technique WEB

Une application moderne et élégante construite avec **Next.js 16 (App Router)** et **LevelDB** permettant de s'authentifier, de parcourir des photos haute définition via l'API Unsplash en infinite scrolling, et d'aimer des photos.

---

## 🌟 Fonctionnalités

### 1. Authentification
Reproduction fidèle de l'interface fournie avec la gestion complète des 4 scénarios d'authentification :
* `muser1 / mpassword1` : Authentification réussie.
* `muser2 / mpassword2` : Authentification réussie.
* `muser3 / mpassword3` : Erreur : `Ce compte a été bloqué.`
* Identifiants incorrects : Erreur : `Informations de connexion invalides`

### 2. Listing Photos & Infinite Scrolling
* Intégration transparente avec l'API Unsplash.
* Infinite Scrolling réactif basé sur `IntersectionObserver`.
* Skeletons de chargement et animations fluides lors du défilement.

### 3. Likes Photos & Persistence
* Bouton cœur animé (effet pop) sur chaque photo.
* Mise à jour optimiste de l'UI (`Optimistic UI`).
* Persistance complète des likes par utilisateur dans la base de données **LevelDB**.

---

## 🛠️ Stack Technique

* **Framework** : Next.js 16 (App Router, Server Components & Route Handlers)
* **Base de données** : LevelDB (`level`)
* **Styling** : Tailwind CSS v4, Animations CSS personnalisées
* **API externe** : Unsplash API
* **Session** : Cookies HTTP-only sécurisés via `jose` (JWT)

---

## 🚀 Installation & Démarrage

### 1. Cloner le dépôt
```bash
git clone <votre-lien-repo>
cd photo-liker
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configuration des variables d'environnement
Le fichier `.env.local` est déjà préparé à la racine avec la clé Unsplash fournie :
```env
UNSPLASH_ACCESS_KEY=UVUKC9hIwH5Wjia5uSL2Pk_FrYdbpzWUK4LAGmVnrXc
SESSION_SECRET=xK8mP2nQ7vR4tY9wB3jH6fA5sL0eC1gD8uZ
```

### 4. Lancer l'application en mode développement
```bash
npm run dev
```
Rendez-vous sur `http://localhost:3000`.

---

## 📁 Structure du Projet

```
photo-liker/
├── app/
│   ├── api/
│   │   ├── auth/ (login, logout, me)
│   │   ├── likes/ (GET/POST likes)
│   │   └── photos/ (proxy API Unsplash)
│   ├── components/
│   │   ├── LikeButton.tsx
│   │   ├── LoginForm.tsx
│   │   ├── Navbar.tsx
│   │   ├── PhotoCard.tsx
│   │   └── PhotoGrid.tsx
│   ├── gallery/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── auth.ts
│   ├── db.ts (LevelDB singleton & seeding)
│   └── session.ts
├── next.config.ts
├── package.json
└── README.md
```
