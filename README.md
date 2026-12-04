# TP4 - CampusBudget

## Description

CampusBudget est une application mobile développée avec React Native et Expo dans le cadre du TP4 de développement mobile.

L'application permet à un étudiant de gérer ses dépenses quotidiennes, de suivre son budget et de consulter les statistiques de ses dépenses.

Le budget initial est fixé à **200 MAD**.

## Objectifs du projet

- Ajouter une nouvelle dépense.
- Modifier une dépense existante.
- Supprimer une dépense.
- Valider ou annuler la validation d'une dépense.
- Filtrer les dépenses en attente.
- Afficher les statistiques du budget.

## Technologies utilisées

- React Native
- Expo
- TypeScript
- JavaScript
- React Hooks (`useState`)

## Fonctionnalités

### Gestion des dépenses

Chaque dépense contient :

- Un identifiant unique
- Un libellé
- Un montant
- Une catégorie
- Un état de validation

Les catégories disponibles sont :

- Cours
- Transport
- Vie

### Gestion du budget

L'application affiche :

- Le nombre total de dépenses
- Le montant total des dépenses
- Le montant des dépenses validées
- Le montant des dépenses en attente
- Le budget restant ou dépassé

### Validation des données

Le formulaire vérifie :

- Le libellé ne doit pas être vide.
- Le montant doit être numérique et positif.
- Le montant peut contenir au maximum deux chiffres après la virgule.

Les nouvelles dépenses sont ajoutées avec l'état **En attente**.

### Filtrage

L'utilisateur peut afficher :

- Toutes les dépenses
- Les dépenses en attente

Le filtrage concerne uniquement la liste affichée. Les statistiques sont calculées à partir de toutes les dépenses.

## Installation et lancement

Cloner le dépôt :

```bash
git clone https://github.com/namriayoub-io/tp4-campus-budget.git
```

Entrer dans le dossier du projet :

```bash
cd tp4-campus-budget
```

Installer les dépendances :

```bash
npm install
```

Lancer le projet :

```bash
npx expo start
```

Scanner le QR code avec **Expo Go** pour ouvrir l'application sur un téléphone.

## Stockage des données

Les dépenses sont conservées uniquement en mémoire avec `useState`.

Les données ne sont pas enregistrées dans une base de données. Elles sont réinitialisées lorsque l'application est relancée.

## Auteur

Ayoub Namri

Étudiant en Intelligence Artificielle et Ingénierie Logicielle

GitHub : [namriayoub-io](https://github.com/namriayoub-io)

## Contexte

Projet réalisé dans le cadre du TP4 de développement mobile.
