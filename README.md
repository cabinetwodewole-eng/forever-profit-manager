# Forever Profit Manager (FPM)

Application de gestion financière pour partenaires Forever Living. 
> "Le profit transforme les vies."

## Fonctionnalités

- 📊 **Tableau de bord** — Vue d'ensemble, bénéfice réel, alertes stock
- 💰 **Ventes** — Enregistrement, calcul marges, workflow Encaisser→Charges→Bénéfice
- 💸 **Charges** — Système 2 caisses (Caisse Forever / Caisse Maison)
- 📦 **Produits** — Catalogue, stock, prix, promotions
- 👥 **Agents** — Réseau commercial, commissions, partage WhatsApp
- 🛒 **Commandes** — Suivi Payée→Préparée→Livrée
- 📚 **Formation** — Leçons, badges, discipline financière

## Déploiement sur Vercel

1. Fork ce repo sur GitHub
2. Connecte ton compte Vercel à GitHub
3. Importe le projet (sélectionne le dossier `fpm` comme racine)
4. Configure les variables d'environnement :
   - `BASE44_SERVICE_TOKEN` → ton token Base44
   - `VITE_BASE44_APP_ID` → `69ed968385255b33d2bfa61d`
5. Déploie !

## Variables d'environnement requises

```env
VITE_BASE44_BACKEND_URL=https://base44.app
VITE_BASE44_APP_ID=69ed968385255b33d2bfa61d
BASE44_SERVICE_TOKEN=your_token_here
```

## Développement local

```bash
cd fpm
npm install
cp .env.example .env.local
# Remplir BASE44_SERVICE_TOKEN dans .env.local
npm run dev
```

## Stack technique

- **Framework** : Next.js 16 (App Router)
- **UI** : Tailwind CSS + Lucide React
- **Graphiques** : Recharts
- **Backend** : Base44 (API REST + entités)
