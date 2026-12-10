# ISMAGI — Gestion commerciale (TP06 à TP13)

## Architecture
- backend-laravel : API REST Laravel
- frontend-react : React + Vite
- Base : MySQL/MariaDB

## Premier démarrage
1. Vérifier que MySQL/MariaDB est démarré dans XAMPP.
2. Dans backend-laravel : `php artisan migrate --seed`
3. Terminal 1 : `cd backend-laravel` puis `php artisan serve --host=127.0.0.1 --port=8000`
4. Terminal 2 : `cd frontend-react` puis `npm run dev`
5. Ouvrir http://localhost:5173

## TP couverts
- TP06 : installation Vite/React et première interface
- TP07 : composants, navigation et affichage de quatre rubriques
- TP08 : API REST Laravel, routes et contrôleurs
- TP09 : connexion React/API avec fetch et proxy Vite
- TP10 : création et consultation (POST/GET)
- TP11 : modification et suppression (PUT/DELETE)
- TP12 : CRUD fournisseurs, articles, clients et commandes
- TP13 : accès sur le réseau local (Vite écoute sur 0.0.0.0)

## API
- GET/POST `/api/fournisseurs`, PUT/DELETE `/api/fournisseurs/{id}`
- GET/POST `/api/articles`, PUT/DELETE `/api/articles/{id}`
- GET/POST `/api/clients`, PUT/DELETE `/api/clients/{id}`
- GET/POST `/api/commandes`, PUT/DELETE `/api/commandes/{id}`

## Réseau local (TP13)
- Backend : `php artisan serve --host=127.0.0.1 --port=8000`
- Frontend : `npm run dev -- --host 0.0.0.0`
- Depuis un autre PC du même réseau : `http://IP_DU_PC:5173`
- Autoriser Node.js dans le pare-feu Windows uniquement sur un réseau privé de confiance.
- Ne pas exposer cette application pédagogique sur Internet : aucune authentification n'est configurée.

## Important
Les identifiants MySQL sont dans `backend-laravel/.env`. Adapte-les si nécessaire.
Le script ne supprime aucun projet existant : il crée un nouveau dossier `ISMAGI-Gestion-Commerciale`.