# CV Builder Application

Une application web moderne pour créer des CV professionnels avec des templates premium, intégration de paiement Campay, et génération PDF.

## 🚀 Fonctionnalités

- **Authentification sécurisée** avec Supabase
- **Formulaire de CV complet** avec validation
- **Templates premium** avec designs modernes
- **Génération PDF** avec Puppeteer
- **Paiement mobile** via Campay (MTN/Orange Money)
- **Backoffice administrateur** complet
- **Sécurité avancée** avec RLS et middleware
- **Déploiement Docker** prêt pour la production

## 🛠️ Technologies

- **Frontend**: Next.js 14, React 19, TypeScript
- **UI**: Tailwind CSS, Radix UI, Shadcn/ui
- **Backend**: Next.js API Routes, Supabase
- **Base de données**: PostgreSQL (Supabase)
- **Authentification**: Supabase Auth
- **PDF**: Puppeteer
- **Paiement**: Campay API
- **Déploiement**: Docker, Nginx

## 📦 Installation

### Prérequis

- Node.js 18+
- Docker & Docker Compose
- Compte Supabase
- Compte Campay (pour les paiements)

### Installation locale

1. **Cloner le projet**
\`\`\`bash
git clone <repository-url>
cd cv-builder
\`\`\`

2. **Installer les dépendances**
\`\`\`bash
npm install
\`\`\`

3. **Configuration environnement**
\`\`\`bash
cp .env.example .env
# Éditer .env avec vos configurations
\`\`\`

4. **Lancer en développement**
\`\`\`bash
npm run dev
\`\`\`

### Déploiement Docker

1. **Déploiement automatique**
\`\`\`bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
\`\`\`

2. **Déploiement manuel**
\`\`\`bash
docker-compose up -d
\`\`\`

## 🔧 Configuration

### Variables d'environnement

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Campay
CAMPAY_USERNAME=your_campay_username
CAMPAY_PASSWORD=your_campay_password

# Développement
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

### Base de données

Exécuter les scripts SQL dans l'ordre :
1. `scripts/001_create_tables.sql`
2. `scripts/002_seed_templates.sql`
3. `scripts/003_profile_trigger.sql`
4. `scripts/004_admin_setup.sql`

## 🏗️ Architecture

\`\`\`
cv-builder/
├── app/                    # Pages Next.js
│   ├── api/               # API Routes
│   ├── auth/              # Authentification
│   ├── admin/             # Backoffice
│   ├── cv/                # Gestion CV
│   └── dashboard/         # Dashboard utilisateur
├── components/            # Composants React
│   ├── ui/               # Composants UI
│   ├── cv-templates/     # Templates CV
│   └── ...
├── lib/                  # Utilitaires
│   ├── supabase/        # Configuration Supabase
│   ├── campay.ts        # Intégration Campay
│   └── pdf-generator.ts # Génération PDF
├── scripts/             # Scripts SQL
└── docker-compose.yml   # Configuration Docker
\`\`\`

## 🔐 Sécurité

- **RLS (Row Level Security)** sur toutes les tables
- **Middleware d'authentification** Next.js
- **Validation des données** avec Zod
- **Rate limiting** avec Nginx
- **Headers de sécurité** configurés
- **SSL/TLS** obligatoire en production

## 📊 Administration

Accès admin : `/admin`

Fonctionnalités :
- Gestion des utilisateurs
- Gestion des templates
- Suivi des paiements
- Statistiques détaillées

## 🚀 Déploiement Production

1. **Serveur requis**
   - Ubuntu 20.04+
   - Docker & Docker Compose
   - 2GB RAM minimum
   - SSL certificate

2. **Configuration CI/CD**
   - GitHub Actions configuré
   - Variables secrets requises
   - Déploiement automatique

## 📝 Licence

MIT License - voir LICENSE file

## 🤝 Support

Pour le support technique :
- Créer une issue GitHub
- Documentation Supabase
- Documentation Campay
# cv-builder
