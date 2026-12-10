# EduVision Store

Boutique numérique en français, conçue pour mobile, avec :
- Catalogue public d'ebooks et de formations.
- Boutons d'achat qui redirigent vers Chariow.
- Tableau de bord administrateur à l'adresse `/admin`.
- Ajout, modification, suppression, publication et dépublication des produits.
- Téléversement des couvertures dans Supabase Storage.

## 1. Configurer les clés Supabase

À la racine du projet, crée un fichier `.env` en copiant `.env.example`, puis renseigne :

- `VITE_SUPABASE_URL` : Project URL de Supabase.
- `VITE_SUPABASE_ANON_KEY` : clé Publishable (`sb_publishable_...`).

La clé Publishable est prévue pour le navigateur. **N'ajoute jamais une clé `secret` ou `service_role` dans ce projet.**

## 2. Installer et tester

```bash
npm install
npm run dev
```

## 3. Déployer sur Netlify

1. Envoie le contenu de ce projet dans le dépôt GitHub `eduvision-store`.
2. Dans Netlify, importe ce dépôt.
3. Build command : `npm run build`
4. Publish directory : `dist`
5. Dans Netlify > Site configuration > Environment variables, ajoute :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Redéploie le site après l'ajout des variables.

Le fichier `netlify.toml` configure le routage de `/admin`.

## 4. Utiliser l'administration

Ouvre `https://TON-SITE.netlify.app/admin`, puis connecte-toi avec l'adresse e-mail et le mot de passe créés dans Supabase Authentication.

Seul un compte dont l'identifiant est présent dans `public.admins` peut gérer les produits. Les visiteurs ne voient que les produits publiés.

## 5. Ajouter un produit

Dans le tableau de bord :
- Renseigne le titre, la catégorie, le prix en FCFA et la description.
- Ajoute une couverture.
- Colle le lien de paiement/commande Chariow.
- Choisis de publier immédiatement ou de garder le produit en brouillon.
- Enregistre.

## Notes

- Les paiements et la livraison numérique restent gérés par Chariow.
- Les couvertures du bucket `product-covers` sont publiques ; les opérations d'ajout, modification et suppression sont réservées aux administrateurs par les politiques Storage déjà créées.
- Vérifie que les politiques RLS des tables `products` et `admins` restent activées.
