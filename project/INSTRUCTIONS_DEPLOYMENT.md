# Guide de déploiement sur Vercel - AIPORTFOLIO

## Méthode 1 : Via l'interface Vercel (LA PLUS SIMPLE)

1. **Allez sur https://vercel.com/new**

2. **Cliquez sur "Deploy from an existing project"**

3. **Au lieu d'importer un repo GitHub, faites un glisser-déposer :**
   - Téléchargez TOUT le dossier de votre projet
   - Faites glisser le dossier directement dans la fenêtre Vercel
   - Vercel va automatiquement détecter Vite et configurer tout

4. **Cliquez sur "Deploy"**

C'est tout ! Pas besoin de GitHub.

---

## Méthode 2 : Via GitHub (si vous préférez)

### Étape 1 : Pousser vers GitHub depuis votre ordinateur

Ouvrez un terminal dans le dossier de votre projet et exécutez :

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/MrPaotop/AIPORTFOLIO.git
git branch -M main
git push -u origin main
```

Quand GitHub demande vos identifiants :
- **Username** : MrPaotop
- **Password** : Utilisez un Personal Access Token (pas votre mot de passe)

Pour créer un token :
1. Allez sur https://github.com/settings/tokens
2. Cliquez "Generate new token (classic)"
3. Cochez "repo"
4. Générez et copiez le token
5. Utilisez ce token comme mot de passe

### Étape 2 : Déployer sur Vercel

1. Allez sur https://vercel.com/new
2. Sélectionnez "Import Git Repository"
3. Choisissez votre repo "AIPORTFOLIO"
4. Cliquez "Deploy"

---

## Variables d'environnement (IMPORTANT)

Votre projet utilise Supabase. Après le déploiement, ajoutez ces variables dans Vercel :

1. Allez dans les settings de votre projet Vercel
2. Section "Environment Variables"
3. Ajoutez :
   - `VITE_SUPABASE_URL` : (votre URL Supabase)
   - `VITE_SUPABASE_ANON_KEY` : (votre clé anonyme Supabase)

---

## Support

Si vous rencontrez des problèmes :
- La Méthode 1 (glisser-déposer) est la plus simple et fonctionne à tous les coups
- Aucune configuration git nécessaire
- Déploiement en 2 minutes
