# Docker pour DevOps — Africa Tech Up Tour 2025 🐳

Ce dépôt accompagne la formation **Docker pour DevOps** proposée dans le cadre de l'**Africa Tech Up Tour (ATUT) 2025**.
L'objectif est de maîtriser Docker, depuis les concepts fondamentaux jusqu'aux bonnes pratiques en production, en passant par Docker Compose et l'optimisation d'images.

[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📋 Table des matières

- [Pourquoi Docker ?](#-pourquoi-docker-)
- [Contexte historique](#-contexte-historique)
- [Objectifs pédagogiques](#-objectifs-pédagogiques)
- [Prérequis](#-prérequis)
- [Installation Docker](#-installation-docker)
- [Concepts clés](#-concepts-clés)
  - [Images et Containers](#1️⃣-images-et-containers)
  - [Volumes et Stockage](#2️⃣-volumes-et-stockage)
  - [Réseaux Docker](#3️⃣-réseaux-docker)
  - [Registry et Repositories](#4️⃣-registry-et-repositories)
- [Commandes Docker essentielles](#-commandes-docker-essentielles)
- [Dockerfile : Créer vos propres images](#-dockerfile--créer-vos-propres-images)
- [Multistage builds et optimisation](#-multistage-builds-et-optimisation)
- [Docker Compose](#-docker-compose)
- [Sécurité et bonnes pratiques](#-sécurité-et-bonnes-pratiques)
- [Cheat Sheet](#-cheat-sheet)
- [Exercices pratiques](#-exercices-pratiques)
- [Ressources](#-ressources)
- [Contact](#-contact)

---

## 🚀 Pourquoi Docker ?

Avant Docker, le déploiement d'applications était complexe et source d'erreurs :

❌ **Problèmes du déploiement traditionnel** :
- Machines virtuelles lourdes et lentes à démarrer
- Configuration manuelle des serveurs (risque d'inconsistances)
- Dépendances installées directement sur l'hôte
- Difficulté à reproduire les environnements
- Overhead mémoire important
- Scaling complexe

✅ **Ce que Docker apporte** :
- **Isolation légère** : containers partagent le kernel de l'OS hôte
- **Reproductibilité** : "build once, run anywhere"
- **Portabilité** : même image sur dev, staging et production
- **Rapidité** : démarrage en quelques secondes
- **Immutabilité** : images immuables et versionnées
- **DevOps friendly** : CI/CD accéléré, microservices facilités, tests isolés

---

## 📜 Contexte historique

### Évolution de la containerisation

```
1979: chroot         → Isolation du système de fichiers
2000: FreeBSD Jails  → Isolation de processus
2008: LXC            → Linux Containers
2013: Docker         → Standardisation et démocratisation
```

**Docker** a été lancé par **dotCloud** (devenu Docker Inc.) en 2013, s'appuyant sur des technologies Linux existantes :
- **Namespaces** : isolation des processus (PID, NET, MNT, UTS, IPC, USER)
- **Cgroups** : limitation des ressources (CPU, RAM, I/O)
- **OverlayFS** : système de fichiers en couches

Docker a révolutionné le déploiement en créant un **écosystème standardisé** et facile à utiliser.

---

## 🎯 Objectifs pédagogiques

À l'issue de cette formation, vous serez capable de :

✅ **Comprendre** l'architecture Docker et son fonctionnement interne  
✅ **Manipuler** les containers, images, volumes et réseaux  
✅ **Créer** des Dockerfiles optimisés avec multistage builds  
✅ **Utiliser** Docker Compose pour orchestrer des applications multi-containers  
✅ **Appliquer** les bonnes pratiques de sécurité et d'optimisation  
✅ **Intégrer** Docker dans un pipeline CI/CD  

---

## ⏱️ Durée recommandée

**Total : 3-4 heures**

| Section | Durée | Contenu |
|---------|-------|---------|
| Introduction & Contexte | 20 min | Historique, problématiques résolues |
| Concepts fondamentaux | 30 min | Images, containers, architecture |
| Commandes Docker | 40 min | CLI, manipulation de containers |
| Dockerfile | 40 min | Écriture, optimisation, best practices |
| Docker Compose | 30 min | Multi-containers, orchestration locale |
| Sécurité & Performance | 30 min | Scanning, optimisation, production |
| Exercices pratiques | 40 min | Hands-on avec applications réelles |
| Q&A & Conclusion | 20 min | Questions, récapitulatif |

---

## 📦 Prérequis

### Logiciels requis
- **Docker** (version 20.10+) — [Voir la section Installation Docker](#-installation-docker)
- **Docker Compose** (v2+) — inclus dans Docker Desktop
- Un éditeur de code (VS Code recommandé)
- Terminal / ligne de commande

### Connaissances recommandées
- Bases de Linux/Unix (ligne de commande)
- Concepts de réseau (ports, IP)
- Aucune expérience Docker requise

---

## 🐳 Installation Docker

Docker est disponible sur toutes les plateformes principales.

### Windows

**Docker Desktop (recommandé)**

1. Téléchargez [Docker Desktop pour Windows](https://www.docker.com/products/docker-desktop/)
2. Exécutez l'installateur
3. Redémarrez votre ordinateur
4. Vérifiez l'installation :
   ```bash
   docker --version
   docker compose version
   ```

**Prérequis** : Windows 10/11 64-bit avec WSL 2

### macOS

**Docker Desktop**

1. Téléchargez [Docker Desktop pour Mac](https://www.docker.com/products/docker-desktop/)
2. Glissez Docker.app dans Applications
3. Lancez Docker Desktop
4. Vérifiez l'installation :
   ```bash
   docker --version
   docker compose version
   ```

### Linux (Ubuntu/Debian)

```bash
# Mise à jour des paquets
sudo apt-get update

# Installation des dépendances
sudo apt-get install ca-certificates curl gnupg lsb-release

# Ajout de la clé GPG officielle Docker
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

# Ajout du repository Docker
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Installation Docker
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Ajouter votre utilisateur au groupe docker (optionnel)
sudo usermod -aG docker $USER
newgrp docker

# Vérification
docker --version
docker compose version
```

### Test de l'installation

```bash
# Test avec le container hello-world
docker run hello-world

# Si vous voyez "Hello from Docker!", l'installation est réussie !
```

---

## 🔑 Concepts clés

### Architecture Docker

```
┌─────────────────────────────────────────┐
│           Docker Client (CLI)           │
│         docker build, run, pull         │
└────────────────┬────────────────────────┘
                 │ REST API
                 ▼
┌─────────────────────────────────────────┐
│          Docker Daemon (dockerd)        │
│    Gestion des images et containers     │
└────────────────┬────────────────────────┘
                 │
       ┌─────────┴─────────┐
       ▼                   ▼
┌─────────────┐    ┌──────────────┐
│   Images    │    │  Containers  │
└─────────────┘    └──────────────┘
       │
       ▼
┌─────────────────────┐
│  Registry (Hub)     │
│  docker.io, ghcr.io │
└─────────────────────┘
```

### 1️⃣ Images et Containers

#### **Image Docker**
- **Template read-only** contenant l'application et ses dépendances
- Composée de **couches** (layers) empilées
- **Immuable** : une fois créée, elle ne change pas
- Identifiée par : `repository:tag` (ex: `nginx:1.21-alpine`)

#### **Container Docker**
- **Instance exécutable** d'une image
- Possède une **couche writable** au-dessus de l'image
- Isolé des autres containers et de l'hôte
- Léger et éphémère (peut être détruit sans affecter l'image)

```
┌────────────────────────────────────┐
│     Container (writable layer)     │  ← Modifications
├────────────────────────────────────┤
│     Image Layer 3: App code        │
├────────────────────────────────────┤
│     Image Layer 2: Dependencies    │
├────────────────────────────────────┤
│     Image Layer 1: Base OS         │
└────────────────────────────────────┘
```

#### **Layer Caching**
Docker utilise un **système de cache** intelligent :
- Si une couche n'a pas changé, elle est réutilisée
- Accélère les builds et économise de l'espace disque
- Optimisation : placer les instructions qui changent rarement en premier

---

### 2️⃣ Volumes et Stockage

Docker offre trois types de stockage persistant :

#### **Volumes nommés** (recommandé)
```bash
docker volume create my-data
docker run -v my-data:/data myapp
```
- Gérés par Docker
- Persistent même après suppression du container
- Partageable entre containers
- Backups faciles

#### **Bind mounts**
```bash
docker run -v /host/path:/container/path myapp
```
- Monte un dossier/fichier de l'hôte dans le container
- Utile pour le développement (hot reload)
- Attention aux permissions

#### **tmpfs mounts**
```bash
docker run --tmpfs /tmp myapp
```
- Stockage en mémoire (RAM)
- Non persistant
- Rapide, pour données temporaires sensibles

**Commandes utiles** :
```bash
docker volume ls                # Liste les volumes
docker volume create my-vol     # Créer un volume
docker volume inspect my-vol    # Inspecter un volume
docker volume rm my-vol         # Supprimer un volume
docker volume prune             # Nettoyer volumes non utilisés
```

---

### 3️⃣ Réseaux Docker

Docker crée des réseaux virtuels pour isoler et connecter les containers.

#### **Types de réseaux**

| Type | Description | Usage |
|------|-------------|-------|
| **bridge** | Réseau par défaut, NAT | Applications standalone |
| **host** | Partage le réseau de l'hôte | Performance maximale |
| **none** | Aucun réseau | Isolation complète |
| **overlay** | Multi-hôtes (Swarm/K8s) | Orchestration distribuée |

#### **Port mapping**
```bash
# Mapper port 8080 de l'hôte vers port 80 du container
docker run -p 8080:80 nginx

# Tous les ports exposés
docker run -P nginx
```

#### **DNS interne**
Les containers sur le même réseau peuvent se parler par leur nom :
```bash
docker network create my-net
docker run --name web --network my-net nginx
docker run --name app --network my-net myapp
# Dans 'app', on peut faire: curl http://web
```

**Commandes utiles** :
```bash
docker network ls                    # Liste les réseaux
docker network create my-net         # Créer un réseau
docker network inspect my-net        # Inspecter un réseau
docker network connect my-net cont1  # Connecter un container
docker network disconnect my-net c1  # Déconnecter
docker network prune                 # Nettoyer réseaux non utilisés
```

---

### 4️⃣ Registry et Repositories

#### **Registry**
Serveur de stockage d'images Docker (ex: Docker Hub, GitHub Container Registry, AWS ECR)

#### **Repository**
Collection d'images avec le même nom mais des tags différents
- Exemple : `nginx` (repository) avec tags `1.21`, `1.22`, `latest`

#### **Tag**
Version ou variante d'une image
- Convention : `repository:tag`
- `latest` n'est pas toujours la dernière version !
- Meilleures pratiques : **toujours spécifier une version**

```bash
# ❌ Éviter en production
docker pull nginx:latest

# ✅ Préférer
docker pull nginx:1.21-alpine
```

---

## 💻 Commandes Docker essentielles

### Gestion des images

```bash
# Télécharger une image
docker pull nginx:1.21-alpine

# Lister les images locales
docker images
docker image ls

# Construire une image depuis un Dockerfile
docker build -t myapp:1.0 .
docker build -t myapp:1.0 -f Dockerfile.prod .

# Historique des couches d'une image
docker history myapp:1.0

# Supprimer une image
docker rmi myapp:1.0
docker image rm myapp:1.0

# Nettoyer les images non utilisées
docker image prune
docker image prune -a  # Toutes les images non utilisées
```

### Gestion des containers

```bash
# Lancer un container
docker run nginx                          # Au premier plan
docker run -d nginx                       # En arrière-plan (detached)
docker run -d --name web nginx            # Avec un nom
docker run -d -p 8080:80 nginx            # Avec mapping de port
docker run -d -p 8080:80 -v data:/data nginx  # Avec volume
docker run -it ubuntu /bin/bash           # Interactif avec terminal

# Flags utiles
# -d : detached (arrière-plan)
# -it : interactive + tty (terminal)
# --rm : supprimer le container à l'arrêt
# --name : donner un nom au container
# -p : mapper un port (host:container)
# -v : monter un volume
# --network : spécifier un réseau
# -e : définir une variable d'environnement
# --restart : politique de redémarrage (no, on-failure, always, unless-stopped)

# Lister les containers
docker ps              # Containers en cours d'exécution
docker ps -a           # Tous les containers (y compris arrêtés)
docker ps -q           # Seulement les IDs

# Arrêter un container
docker stop web        # Arrêt gracieux (SIGTERM puis SIGKILL après 10s)
docker stop -t 30 web  # Attendre 30 secondes avant SIGKILL
docker kill web        # Arrêt immédiat (SIGKILL)

# Redémarrer un container
docker restart web

# Supprimer un container
docker rm web          # Container doit être arrêté
docker rm -f web       # Forcer la suppression (arrête puis supprime)

# Nettoyer les containers arrêtés
docker container prune
```

### Logs et débogage

```bash
# Voir les logs d'un container
docker logs web
docker logs -f web        # Suivre les logs en temps réel (follow)
docker logs --tail 100 web  # Dernières 100 lignes
docker logs --since 10m web # Logs des 10 dernières minutes

# Exécuter une commande dans un container en cours
docker exec web ls -la
docker exec -it web /bin/bash   # Ouvrir un shell interactif
docker exec -it web sh          # Pour Alpine Linux (pas de bash)

# Attacher au container (voir stdout/stderr)
docker attach web

# Copier des fichiers
docker cp web:/app/logs/app.log ./app.log    # Du container vers l'hôte
docker cp ./config.yml web:/app/config.yml   # De l'hôte vers le container

# Inspecter un container (JSON détaillé)
docker inspect web
docker inspect web | grep IPAddress  # Trouver l'IP

# Voir les ressources utilisées
docker stats              # Tous les containers
docker stats web          # Container spécifique

# Voir les processus d'un container
docker top web
```

### Nettoyage global

```bash
# Nettoyer TOUT ce qui n'est pas utilisé (prudence !)
docker system prune        # Containers, networks, images dangling
docker system prune -a     # + toutes les images non utilisées
docker system prune --volumes  # + volumes non utilisés

# Nettoyer spécifiquement
docker container prune     # Containers arrêtés
docker image prune         # Images dangling (<none>)
docker image prune -a      # Toutes images non utilisées
docker volume prune        # Volumes non utilisés
docker network prune       # Réseaux non utilisés

# Voir l'espace disque utilisé
docker system df
docker system df -v        # Détaillé
```

---

## 📝 Dockerfile : Créer vos propres images

Un **Dockerfile** est un script qui définit comment construire une image Docker.

### Structure de base

```dockerfile
# Image de base
FROM python:3.11-slim

# Métadonnées
LABEL maintainer="votre.email@example.com"
LABEL version="1.0"
LABEL description="Application Python exemple"

# Variables d'environnement
ENV APP_HOME=/app \
    PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

# Répertoire de travail
WORKDIR $APP_HOME

# Copier les dépendances et installer
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copier le code source
COPY . .

# Exposer le port (documentation, pas d'effet réel)
EXPOSE 8000

# Utilisateur non-root (sécurité)
RUN useradd -m appuser && chown -R appuser:appuser $APP_HOME
USER appuser

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1

# Commande par défaut
CMD ["python", "app.py"]
```

### Mots-clés Dockerfile

| Instruction | Description | Exemple |
|-------------|-------------|---------|
| **FROM** | Image de base | `FROM ubuntu:22.04` |
| **WORKDIR** | Définir le répertoire de travail | `WORKDIR /app` |
| **COPY** | Copier fichiers (local → image) | `COPY . /app` |
| **ADD** | Comme COPY + extraction tar + URL | `ADD app.tar.gz /app` |
| **RUN** | Exécuter une commande (build time) | `RUN apt-get update && apt-get install -y curl` |
| **CMD** | Commande par défaut (runtime) | `CMD ["python", "app.py"]` |
| **ENTRYPOINT** | Point d'entrée fixe | `ENTRYPOINT ["python"]` |
| **ENV** | Variable d'environnement | `ENV PORT=8000` |
| **ARG** | Variable de build | `ARG VERSION=1.0` |
| **EXPOSE** | Port documenté | `EXPOSE 8000` |
| **VOLUME** | Point de montage | `VOLUME /data` |
| **USER** | Utilisateur d'exécution | `USER appuser` |
| **LABEL** | Métadonnées | `LABEL version="1.0"` |
| **HEALTHCHECK** | Commande de santé | `HEALTHCHECK CMD curl -f http://localhost/health` |
| **SHELL** | Shell par défaut | `SHELL ["/bin/bash", "-c"]` |

### CMD vs ENTRYPOINT

```dockerfile
# CMD : peut être remplacé
CMD ["python", "app.py"]
# docker run myapp python other.py  ← remplace CMD

# ENTRYPOINT : fixe, CMD devient des arguments
ENTRYPOINT ["python"]
CMD ["app.py"]
# docker run myapp other.py  ← exécute "python other.py"
```

### Bonnes pratiques Dockerfile

#### 1. Utiliser `.dockerignore`
```
# .dockerignore
.git
.gitignore
node_modules
__pycache__
*.pyc
.env
.vscode
README.md
tests/
```

#### 2. Minimiser le nombre de couches
```dockerfile
# ❌ Mauvais : 3 couches
RUN apt-get update
RUN apt-get install -y curl
RUN apt-get clean

# ✅ Bon : 1 couche
RUN apt-get update && \
    apt-get install -y curl && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*
```

#### 3. Ordre des instructions (cache)
```dockerfile
# ✅ Bon ordre (changements peu fréquents en haut)
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .        # Change rarement
RUN pip install -r requirements.txt
COPY . .                       # Change souvent
CMD ["python", "app.py"]
```

#### 4. Utiliser des images slim/distroless
```dockerfile
# ✅ Image alpine (petite)
FROM python:3.11-alpine

# ✅ Image slim (plus grande qu'alpine, plus compatible)
FROM python:3.11-slim

# ✅ Distroless (minimale, production)
FROM gcr.io/distroless/python3
```

#### 5. Pinning des versions
```dockerfile
# ❌ Éviter
FROM python:latest
RUN pip install flask

# ✅ Spécifier les versions
FROM python:3.11.7-slim
RUN pip install flask==3.0.0
```

#### 6. Ne pas exécuter en root
```dockerfile
# Créer un utilisateur non-root
RUN useradd -m -u 1000 appuser
USER appuser
```

#### 7. Nettoyer dans la même couche
```dockerfile
# ✅ Installation + nettoyage dans la même instruction RUN
RUN apt-get update && \
    apt-get install -y --no-install-recommends curl && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*
```

---

## 🏗️ Multistage builds et optimisation

Les **multistage builds** permettent de créer des images de production légères en séparant la phase de build et la phase runtime.

### Exemple : Application Go

```dockerfile
# ═══════════════════════════════════════════════
# Stage 1 : BUILD
# ═══════════════════════════════════════════════
FROM golang:1.21 AS builder

WORKDIR /src

# Copier les fichiers de dépendances
COPY go.mod go.sum ./
RUN go mod download

# Copier le code source et compiler
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o app .

# ═══════════════════════════════════════════════
# Stage 2 : RUNTIME (image finale)
# ═══════════════════════════════════════════════
FROM gcr.io/distroless/static-debian11

# Copier uniquement le binaire depuis le stage builder
COPY --from=builder /src/app /app

# Port et commande
EXPOSE 8080
ENTRYPOINT ["/app"]
```

**Avantages** :
- ✅ Image finale ultra-légère (quelques MB)
- ✅ Pas d'outils de build en production
- ✅ Meilleure sécurité (surface d'attaque réduite)
- ✅ Pas d'artefacts de build inutiles

### Exemple : Application Node.js

```dockerfile
# ═══════════════════════════════════════════════
# Stage 1 : DEPENDENCIES
# ═══════════════════════════════════════════════
FROM node:18-alpine AS deps

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# ═══════════════════════════════════════════════
# Stage 2 : BUILD
# ═══════════════════════════════════════════════
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ═══════════════════════════════════════════════
# Stage 3 : RUNTIME
# ═══════════════════════════════════════════════
FROM node:18-alpine

WORKDIR /app

# Copier node_modules depuis deps
COPY --from=deps /app/node_modules ./node_modules

# Copier les fichiers de build
COPY --from=builder /app/dist ./dist
COPY package*.json ./

# Utilisateur non-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001
USER nodejs

EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Comparaison de tailles

| Type d'image | Taille | Commentaire |
|--------------|--------|-------------|
| `node:18` | ~900 MB | Image complète avec tous les outils |
| `node:18-slim` | ~200 MB | Sans outils de build |
| `node:18-alpine` | ~170 MB | Basée sur Alpine Linux |
| Multistage optimisé | ~50 MB | Uniquement runtime + app |

---

## 🎼 Docker Compose

**Docker Compose** permet de définir et gérer des applications multi-containers via un fichier YAML.

### Exemple : Application Web + Base de données

```yaml
version: "3.8"

services:
  # ═══════════════════════════════════════════════
  # Service Frontend (React/Vue)
  # ═══════════════════════════════════════════════
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - REACT_APP_API_URL=http://localhost:8000
    depends_on:
      - backend
    networks:
      - app-network

  # ═══════════════════════════════════════════════
  # Service Backend (FastAPI/Flask)
  # ═══════════════════════════════════════════════
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app
    environment:
      - DATABASE_URL=postgresql://user:password@db:5432/mydb
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    networks:
      - app-network
    restart: unless-stopped

  # ═══════════════════════════════════════════════
  # Service Base de données (PostgreSQL)
  # ═══════════════════════════════════════════════
  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=mydb
    volumes:
      - db-data:/var/lib/postgresql/data
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "5432:5432"
    networks:
      - app-network
    restart: unless-stopped

  # ═══════════════════════════════════════════════
  # Service Cache (Redis)
  # ═══════════════════════════════════════════════
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - app-network
    restart: unless-stopped

# ═══════════════════════════════════════════════
# Volumes persistants
# ═══════════════════════════════════════════════
volumes:
  db-data:
    driver: local
  redis-data:
    driver: local

# ═══════════════════════════════════════════════
# Réseaux
# ═══════════════════════════════════════════════
networks:
  app-network:
    driver: bridge
```

### Commandes Docker Compose

```bash
# Lancer tous les services (détaché)
docker compose up -d

# Lancer avec rebuild des images
docker compose up -d --build

# Voir les services en cours
docker compose ps

# Voir les logs
docker compose logs
docker compose logs -f           # Suivre les logs
docker compose logs -f backend   # Logs d'un service spécifique

# Arrêter les services
docker compose stop

# Arrêter et supprimer les containers
docker compose down

# Arrêter et supprimer containers + volumes
docker compose down -v

# Rebuild les images
docker compose build
docker compose build backend     # Rebuild un service spécifique

# Exécuter une commande dans un service
docker compose exec backend /bin/bash
docker compose exec backend python manage.py migrate

# Lancer une commande ponctuelle (crée un nouveau container)
docker compose run backend python manage.py createsuperuser

# Redémarrer un service
docker compose restart backend

# Voir les ressources utilisées
docker compose top

# Valider le fichier docker-compose.yml
docker compose config
```

### Compose vs Orchestrateurs

| | Docker Compose | Kubernetes | Docker Swarm |
|---|----------------|------------|--------------|
| **Usage** | Dev/Test local | Production scale | Production simple |
| **Multi-hôtes** | ❌ Non | ✅ Oui | ✅ Oui |
| **Auto-scaling** | ❌ Non | ✅ Oui | ✅ Limité |
| **Auto-healing** | ❌ Non | ✅ Oui | ✅ Oui |
| **Complexité** | 🟢 Simple | 🔴 Élevée | 🟡 Moyenne |
| **Idéal pour** | Développement | Production complexe | Production simple |

**💡 Conseil** : Utilisez Compose pour dev/test, Kubernetes/Swarm pour production.

---

## 🔒 Sécurité et bonnes pratiques

### 1. Ne pas stocker de secrets dans les images

```dockerfile
# ❌ DANGER : Le secret reste dans l'image !
ENV API_KEY=super_secret_key

# ✅ Utiliser des variables d'environnement au runtime
docker run -e API_KEY=super_secret_key myapp

# ✅ Utiliser un fichier de secrets
docker run --env-file .env myapp

# ✅ Utiliser Docker secrets (Swarm) ou Kubernetes secrets
```

### 2. Scanner les vulnérabilités

```bash
# Avec Docker Scout (intégré)
docker scout cves myapp:1.0

# Avec Trivy (open-source)
trivy image myapp:1.0

# Avec Snyk
snyk container test myapp:1.0
```

### 3. Limiter les ressources

```bash
# Limiter la mémoire
docker run -m 512m myapp

# Limiter le CPU
docker run --cpus 1.5 myapp

# Dans docker-compose.yml (Docker Compose v3)
services:
  backend:
    mem_limit: 512m
    cpus: 1.5
    
# Ou avec deploy (Swarm mode uniquement)
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '1.5'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

### 4. Utiliser des images officielles et vérifiées

```bash
# ✅ Images officielles (vérifiées par Docker)
docker pull nginx
docker pull postgres

# ✅ Vérifier la signature (Content Trust)
export DOCKER_CONTENT_TRUST=1
docker pull nginx:1.21
```

### 5. User namespaces et read-only

```bash
# Filesystem read-only
docker run --read-only myapp

# Volumes tmpfs pour les fichiers temporaires
docker run --read-only --tmpfs /tmp myapp
```

### 6. Bonnes pratiques résumées

#### ✅ Checklist de sécurité

- [ ] Utiliser des images slim/distroless
- [ ] Pinning des versions (pas de `latest`)
- [ ] Ne pas exécuter en root (`USER`)
- [ ] Pas de secrets dans l'image
- [ ] Scanner les vulnérabilités
- [ ] Utiliser `.dockerignore`
- [ ] Limiter les ressources
- [ ] Healthcheck configuré
- [ ] Multistage builds
- [ ] Nettoyer les caches dans la même couche RUN
- [ ] Filesystem read-only si possible
- [ ] Logs centralisés
- [ ] Monitoring (Prometheus, Grafana)

---

## 📋 Cheat Sheet

### Images

```bash
docker pull <image>:<tag>           # Télécharger une image
docker build -t <name>:<tag> .      # Construire une image
docker images                       # Lister les images
docker rmi <image>                  # Supprimer une image
docker tag <source> <target>        # Tagger une image
docker push <image>:<tag>           # Pousser vers un registry
docker history <image>              # Historique des couches
docker image prune                  # Nettoyer images non utilisées
```

### Containers

```bash
docker run [OPTIONS] <image>        # Créer et lancer un container
  -d                                # Détaché (arrière-plan)
  -it                               # Interactif avec terminal
  --rm                              # Supprimer à l'arrêt
  --name <name>                     # Nom du container
  -p <host>:<container>             # Mapper un port
  -v <host>:<container>             # Monter un volume
  -e KEY=VALUE                      # Variable d'environnement
  --network <network>               # Réseau spécifique
  --restart <policy>                # Politique de redémarrage

docker ps                           # Containers actifs
docker ps -a                        # Tous les containers
docker stop <container>             # Arrêter
docker start <container>            # Démarrer
docker restart <container>          # Redémarrer
docker rm <container>               # Supprimer
docker logs -f <container>          # Logs en temps réel
docker exec -it <container> sh      # Ouvrir un shell
docker cp <src> <dest>              # Copier des fichiers
docker inspect <container>          # Inspecter (JSON)
docker stats                        # Ressources utilisées
docker container prune              # Nettoyer containers arrêtés
```

### Volumes

```bash
docker volume create <name>         # Créer un volume
docker volume ls                    # Lister les volumes
docker volume inspect <name>        # Inspecter un volume
docker volume rm <name>             # Supprimer un volume
docker volume prune                 # Nettoyer volumes non utilisés
```

### Réseaux

```bash
docker network create <name>        # Créer un réseau
docker network ls                   # Lister les réseaux
docker network inspect <name>       # Inspecter un réseau
docker network connect <net> <cont> # Connecter un container
docker network disconnect <net> <c> # Déconnecter
docker network prune                # Nettoyer réseaux non utilisés
```

### Docker Compose

```bash
docker compose up -d                # Lancer tous les services
docker compose down                 # Arrêter et supprimer
docker compose ps                   # Services actifs
docker compose logs -f              # Logs en temps réel
docker compose build                # Rebuild les images
docker compose exec <svc> <cmd>     # Exécuter une commande
docker compose restart <service>    # Redémarrer un service
```

### Nettoyage

```bash
docker system prune                 # Nettoyer tout (sauf volumes)
docker system prune -a              # + images non utilisées
docker system prune --volumes       # + volumes
docker system df                    # Espace disque utilisé
```

---

## 🧪 Exercices pratiques

### Exercice 1 : Containeriser une application Flask

**Objectif** : Créer un Dockerfile pour une application Flask simple.

```python
# app.py
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello from Docker!'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

```
# requirements.txt
flask==3.0.0
```

**Instructions** :
1. Créer un `Dockerfile` optimisé
2. Construire l'image : `docker build -t flask-app:1.0 .`
3. Lancer le container : `docker run -d -p 5000:5000 flask-app:1.0`
4. Tester : `curl http://localhost:5000`

**Points bonus** :
- Utiliser une image slim
- Ajouter un utilisateur non-root
- Ajouter un healthcheck

---

### Exercice 2 : Application multi-containers avec Compose

**Objectif** : Créer une application web + Redis avec Docker Compose.

**Structure** :
```
.
├── docker-compose.yml
├── app.py
├── requirements.txt
└── Dockerfile
```

**Instructions** :
1. Application Flask qui compte les visites avec Redis
2. Créer le `docker-compose.yml` avec 2 services : `web` et `redis`
3. Lancer avec `docker compose up -d`
4. Vérifier que le compteur fonctionne

---

### Exercice 3 : Optimiser un Dockerfile existant

**Objectif** : Réduire la taille d'une image Docker.

**Dockerfile initial** (à optimiser) :
```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "index.js"]
```

**Techniques à appliquer** :
1. Utiliser une image alpine
2. Multistage build
3. Copier `package.json` avant le code
4. Utiliser `npm ci` au lieu de `npm install`
5. Ajouter `.dockerignore`

**Objectif** : Réduire de ~900 MB à ~100 MB

---

## 📚 Ressources

### Documentation officielle
- [Documentation Docker](https://docs.docker.com/)
- [Dockerfile Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Docker Hub](https://hub.docker.com/)

### Outils de sécurité
- [Trivy](https://github.com/aquasecurity/trivy) - Scanner de vulnérabilités
- [Docker Scout](https://docs.docker.com/scout/) - Analyse de sécurité intégrée
- [Snyk](https://snyk.io/) - Sécurité des containers

### Guides et tutoriels
- [Play with Docker](https://labs.play-with-docker.com/) - Environnement de test gratuit
- [Docker Curriculum](https://docker-curriculum.com/) - Tutoriel complet
- [Awesome Docker](https://github.com/veggiemonk/awesome-docker) - Liste de ressources

### Registries publics
- [Docker Hub](https://hub.docker.com/) - Registry officiel
- [GitHub Container Registry](https://ghcr.io/) - Registry GitHub
- [Quay.io](https://quay.io/) - Registry Red Hat

### CI/CD avec Docker
- [GitHub Actions](https://docs.github.com/en/actions/publishing-packages/publishing-docker-images)
- [GitLab CI](https://docs.gitlab.com/ee/ci/docker/)
- [Jenkins with Docker](https://www.jenkins.io/doc/book/pipeline/docker/)

---

## 📞 Contact

### Formateur

**Abraham KOLOBOE**
- 📧 Email : [abklb27@gmail.com](mailto:abklb27@gmail.com)
- 💼 LinkedIn : [Abraham KOLOBOE](https://www.linkedin.com/in/abraham-zacharie-koloboe-data-science-ia-generative-llms-machine-learning/)
- 🐱 GitHub : [@abrahamkoloboe27](https://github.com/abrahamkoloboe27)

### À propos de cette formation

Cette formation fait partie du programme **Africa Tech Up Tour (ATUT) 2025**, une initiative visant à renforcer les compétences DevOps et Cloud en Afrique.

**Support de présentation** : Consultez le fichier `docs/Docker-pour-DevOps.pdf` pour les slides complets.

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

## 🙏 Remerciements

Merci aux participants d'ATUT 2025 et à la communauté Docker pour leur contribution à l'écosystème DevOps.

**Bon apprentissage et happy containerization ! 🐳**
