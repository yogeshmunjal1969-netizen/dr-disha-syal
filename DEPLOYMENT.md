# Deployment Guide — Dr. Disha Syal Website

This guide covers everything you need to deploy the website on an Ubuntu server using Docker.
No prior server knowledge assumed.

---

## What Was Changed in the Code

Three existing files were modified and six new files were added to make the app Docker-ready.

### Modified files

| File | What changed and why |
|------|----------------------|
| `next.config.ts` | Added `output: 'standalone'` — this makes the Docker image ~150 MB instead of ~1 GB by bundling only what is needed to run the site |
| `src/lib/prisma.ts` | The database path is now read from an environment variable (`DATABASE_URL`) instead of being hardcoded. In development it still uses the local `dev.db` file automatically |
| `prisma.config.ts` | Removed a line that loaded `.env` using dotenv. The Prisma tool loads `.env` automatically on its own; on Docker the variables are passed in directly |

### New files

| File | Purpose |
|------|---------|
| `Dockerfile` | Instructions Docker uses to build the image (install packages → compile code → create lean final image) |
| `entrypoint.sh` | A startup script that runs automatically when the container starts. It fixes folder permissions, updates the database structure, then starts the website |
| `docker-compose.yml` | Defines how to run the container: which port to use, which folders to keep permanently, and which environment variables to pass in |
| `.dockerignore` | Tells Docker which files to ignore when building (like `node_modules`, `.env`, database files) so they don't end up inside the image |
| `.env.example` | A template showing what environment variables are needed. You copy this to `.env` and fill in your values |
| `nginx.conf` | A ready-to-use config file for the Nginx web server that routes your subdomain to the Docker container |

---

## What You Need on the Ubuntu Server

### 1. A server with Ubuntu 22.04 or 24.04

Any VPS provider works: DigitalOcean, Hetzner, Linode, AWS, etc.
Minimum recommended: 1 vCPU, 1 GB RAM, 20 GB disk.

### 2. A domain with a subdomain pointing to your server

In your domain registrar (GoDaddy, Namecheap, etc.), add a DNS record:

| Type | Name | Value |
|------|------|-------|
| A | `clinic` | `your server's IP address` |

After saving, wait 5–30 minutes for it to take effect.

### 3. Software to install on the server

Run these commands once after you first log into the server:

```bash
# Update the server
sudo apt update && sudo apt upgrade -y

# Install Docker
sudo apt install -y docker.io docker-compose-plugin

# Allow Docker to run without sudo
sudo usermod -aG docker $USER
newgrp docker

# Install Nginx and Certbot (for HTTPS)
sudo apt install -y nginx certbot python3-certbot-nginx

# Open the firewall
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

---

## Step-by-Step Deployment

### Step 1 — Clone the repository onto the server

```bash
git clone https://github.com/YOUR_USERNAME/dr-disha-syal.git
cd dr-disha-syal
```

### Step 2 — Create the environment file

```bash
cp .env.example .env
nano .env
```

This opens a text editor. Change the `NEXTAUTH_SECRET` to a long random string.
To generate a strong secret, run:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and paste it as the value of `NEXTAUTH_SECRET`. Save and close (`Ctrl+X`, then `Y`, then `Enter`).

Your `.env` file should look like:

```
DATABASE_URL="file:/data/app.db"
NEXTAUTH_SECRET="paste-your-generated-secret-here"
```

> **Important:** Never share this file or commit it to Git. It contains your secret key.

### Step 3 — Build and start the Docker container

```bash
docker compose up -d --build
```

This will:
- Download Node.js and Alpine Linux base images
- Install all dependencies (takes 3–5 minutes the first time)
- Build the Next.js app
- Start the container in the background

To check that it started correctly:

```bash
docker compose logs -f
```

You should see `Starting Next.js server...` near the end. Press `Ctrl+C` to stop watching logs.

### Step 4 — Set up the admin account

Visit this URL once in your browser to create the admin user:

```
http://YOUR_SERVER_IP:3000/api/admin/seed
```

### Step 5 — Set up Nginx

Copy the nginx config file to the right place:

```bash
sudo cp nginx.conf /etc/nginx/sites-available/clinic.drdishasyal.com
```

Open the file and replace `clinic.drdishasyal.com` with your actual subdomain if it is different:

```bash
sudo nano /etc/nginx/sites-available/clinic.drdishasyal.com
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/clinic.drdishasyal.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Step 6 — Add HTTPS (free SSL certificate)

```bash
sudo certbot --nginx -d clinic.drdishasyal.com
```

Follow the prompts. Certbot will:
- Verify you own the domain
- Get a free certificate from Let's Encrypt
- Automatically update your Nginx config for HTTPS
- Set up auto-renewal

Your site is now live at `https://clinic.drdishasyal.com`.

---

## How Data is Stored (Important)

The database and uploaded patient files live **outside** the Docker container in permanent storage called volumes. This means:

- If the container is restarted, updated, or rebuilt — your data is **not lost**
- The database is stored at `/var/lib/docker/volumes/dr-disha-syal_db-data/`
- Patient report uploads are stored at `/var/lib/docker/volumes/dr-disha-syal_uploads/`

### Backing up your data

Run this on the server to back up the database:

```bash
docker run --rm \
  -v dr-disha-syal_db-data:/data \
  -v $(pwd):/backup \
  alpine tar czf /backup/db-backup-$(date +%Y%m%d).tar.gz -C /data .
```

This creates a file like `db-backup-20260613.tar.gz` in your current folder.

---

## Updating the Website

When you push new code changes to GitHub and want to update the live site:

```bash
cd dr-disha-syal
git pull
docker compose up -d --build
```

Docker will rebuild the image with the new code and restart the container. Your data is preserved.

---

## Useful Commands

| What you want to do | Command |
|---------------------|---------|
| Start the container | `docker compose up -d` |
| Stop the container | `docker compose down` |
| Restart the container | `docker compose restart` |
| View live logs | `docker compose logs -f` |
| Rebuild after code changes | `docker compose up -d --build` |
| Open a shell inside the container | `docker compose exec app sh` |
| Check container status | `docker compose ps` |

---

## Troubleshooting

### "Site not loading" after deploy
1. Check the container is running: `docker compose ps`
2. Check for errors: `docker compose logs`
3. Check Nginx is running: `sudo systemctl status nginx`

### "502 Bad Gateway" on the website
The Docker container is not running. Run `docker compose up -d`.

### Database errors on startup
The database migrations may have failed. Check logs with `docker compose logs`.
If needed, open a shell and run migrations manually:
```bash
docker compose exec app node /app/node_modules/prisma/build/index.js migrate deploy
```

### SSL certificate expired
Certbot auto-renews certificates. To manually renew:
```bash
sudo certbot renew
```

---

## Architecture Summary

```
User's browser
      │
      ▼ HTTPS (port 443)
   Nginx on Ubuntu server
      │ proxies to
      ▼ port 3000
   Docker container
      │
      ├── Next.js app (the website)
      ├── Prisma (database layer)
      │
      ├── /data/app.db          ← SQLite database (Docker volume)
      └── /app/public/uploads/  ← Patient files (Docker volume)
```

---

## Files Added to the Repository

```
dr-disha-syal/
├── Dockerfile          ← How to build the Docker image
├── docker-compose.yml  ← How to run the container
├── entrypoint.sh       ← Startup script inside the container
├── .dockerignore       ← Files excluded from the Docker build
├── .env.example        ← Template — copy to .env and fill in values
├── nginx.conf          ← Copy to your server's Nginx config
└── DEPLOYMENT.md       ← This file
```
