# Lernportal Programmübertragungstechnik

Interaktives Lernportal zur Klausurvorbereitung für das Modul **Programmübertragungstechnik (H.74639)** an der Hochschule Mittweida.

---

## Inhalt

- 8 Kapitel (MPEG-TS, CDN, HTTP Streaming, SRT, SMPTE ST 2110, SNG, Komprimierung, Glasfasertechnik)
- 57 Übungsfragen aus echten Klausuren (2023–2025)
- Interaktive Übungsklausur mit Timer und Auswertung
- Anonyme Lehrveranstaltungsevaluation mit Admin-Dashboard
- Zugangscode-Schutz (Nutzername + Passwort)
- Impressum

---

## Stack

| Komponente | Technologie |
|---|---|
| Frontend | Vanilla HTML/CSS/JS, nginx (Alpine) |
| Backend | Python 3, Flask, Flask-Limiter, Flask-CORS |
| Deployment | Docker Compose (2 Container) |
| Daten | JSON-Dateien in Docker Volume |

---

## Lokale Entwicklung

### Voraussetzungen

- Docker & Docker Compose
- Git

### Setup

```bash
git clone https://github.com/MarcusMa-dotcom/lernwebseite.git
cd lernwebseite

# Umgebungsvariablen anlegen
cp .env.example .env
# .env öffnen und ADMIN_PASSWORD setzen

# PDFs manuell in downloads/ ablegen (nicht im Repo, urheberrechtlich geschützt)
# Klausur_2023_final.pdf, Klausur_2024_erwartungsH.pdf, Modulprüfung.pdf, script.pdf, handout-sng.pdf

# Container starten
docker compose up -d --build
```

Die Seite ist dann unter **http://localhost:80** erreichbar.

---

## Deployment auf Proxmox (Produktion)

### Einmalige Einrichtung auf dem Server

```bash
# Auf dem Proxmox-Server (Debian, VM "klausur")
ssh root@<SERVER-IP>

mkdir -p /opt/lernportal
cd /opt/lernportal

# Repo klonen
git clone https://github.com/MarcusMa-dotcom/lernwebseite.git .

# Umgebungsvariablen anlegen
cp .env.example .env
nano .env
# ADMIN_PASSWORD=<sicheres-passwort> eintragen

# PDFs manuell hochladen (z.B. per scp)
# scp *.pdf root@<SERVER-IP>:/opt/lernportal/downloads/

# Container starten
docker compose up -d --build
```

Die Seite ist dann unter **http://\<SERVER-IP\>** (Port 80) erreichbar.

---

### Updates deployen

Von deinem lokalen Rechner:

```bash
# Änderungen committen und pushen
git add .
git commit -m "Beschreibung der Änderung"
git push

# Auf dem Server: Pull + Neustart
ssh root@<SERVER-IP> "cd /opt/lernportal && git pull && docker compose up -d --build"
```

Alternativ mit dem lokalen `deploy.sh`-Skript (rsync, kein Git nötig auf dem Server):

```bash
./deploy.sh
# Bei Backend-Änderungen zusätzlich:
ssh root@<SERVER-IP> "cd /opt/lernportal && docker compose up -d --build"
```

---

## Zugänge

| Seite | Nutzername | Passwort |
|---|---|---|
| Gesamte Webseite | `student` | *(beim Dozenten erfragen)* |
| Admin-Dashboard (`/evaluation-admin.html`) | – | *(in `.env` gesetzt)* |

> **Hinweis:** Zugangsdaten werden **nicht** im Repository gespeichert.

---

## Containerstruktur

```
lernportal-programmuebert   nginx:alpine  Port 80
└── /usr/share/nginx/html   → ./  (Volume-Mount, live)
    └── /api/*              → Proxy zu Backend

lernportal-backend          Python/Flask  Port 5000 (intern)
└── /data                   → evaluation_data (Docker Volume)
```

---

## Wichtige Dateien

| Datei | Beschreibung |
|---|---|
| `nginx.conf` | nginx-Konfiguration (Proxy, Security-Header, Caching) |
| `backend/app.py` | Flask-Backend (Evaluation-API, Rate-Limiting, Admin-Auth) |
| `docker-compose.yml` | Container-Konfiguration |
| `.env` | Secrets (nicht in Git) – aus `.env.example` erstellen |
| `deploy.sh` | Lokales Deploy-Skript (rsync auf Server) |
| `assets/js/questions.js` | Alle 57 Übungsfragen |
| `assets/js/nav.js` | Navigation, Fortschritts-Tracking |
| `login.html` | Zugangscode-Gate (SHA-256-basiert) |

---

## Sicherheitshinweise

- Die `.env`-Datei **niemals** committen (ist in `.gitignore`)
- PDFs sind nicht im Repo (urheberrechtlich geschützt)
- Admin-Passwort nur über Umgebungsvariable setzen – kein Default-Passwort
- HTTPS sollte aktiviert werden sobald ein Zertifikat vorliegt (HSTS in `nginx.conf` vorbereitet)

---

## Dozent

Marcus Mathy – Hochschule Mittweida  
mathy@hs-mittweida.de
