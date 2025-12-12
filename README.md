📝 **To-Do List – Projet JavaScript**

Ce projet est une petite application web permettant de gérer une liste de tâches. Il a été réalisé dans le cadre d’un exercice d’apprentissage du JavaScript DOM et de la manipulation d’éléments HTML.

🎯 **Objectif du projet**

**L’objectif est d’apprendre à :**

- Manipuler le DOM en JavaScript

- Cloner des éléments HTML dynamiquement

- Ajouter et supprimer des tâches

- Mettre à jour un compteur de tâches

- Gérer les événements utilisateur (click, suppression…)

📌 **Fonctionnalités**

➕ **Ajouter une tâche**

Un bouton Add a task permet d’ajouter une nouvelle carte contenant une zone de texte.
Chaque nouvelle tâche est clonée à partir d’un modèle existant.

🗑️ **Supprimer une tâche**

Chaque carte possède une icône de suppression.
Un clic dessus retire la tâche du DOM.

🔢 **Compteur de tâches**

Un compteur affiche en temps réel le nombre total de tâches présentes dans la liste.

💬 **Zone de texte modifiable**

Chaque tâche contient un <textarea> dont le texte peut être modifié librement (200 caractères maximum).

🛠️ **Technologies utilisées**

HTML5 – Structure de la page

CSS3 – Mise en forme et layout

JavaScript Vanilla – Gestion des interactions (DOM, events, suppression, duplication)

Font Awesome – Icône de poubelle pour la suppression

📂 **Structure du projet**

todolist/

│── index.html

│── style.css

│── script.js

│── README.md

🧠 **Ce que ce projet m’a appris**

- Utiliser querySelector() et manipuler des éléments du DOM

- Comprendre cloneNode() pour dupliquer un élément HTML avec ses enfants

- Ajouter des événements avec addEventListener()

- Modifier le contenu du DOM et mettre à jour dynamiquement une interface utilisateur

- Gérer un compteur et des suppressions d’éléments
