# Deployment Guide

## Pre-Deployment Checklist

### Security
- [ ] Change default admin password
- [ ] Generate a new SECRET_KEY
- [ ] Set FLASK_DEBUG = False
- [ ] Update database credentials (if using external DB)
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain only
- [ ] Set strong password requirements
- [ ] Review database backups

### Performance
- [ ] Optimize all images (compress to <200KB)
- [ ] Minify CSS and JavaScript
- [ ] Enable gzip compression
- [ ] Set up CDN for static files (optional)
- [ ] Configure caching headers
- [ ] Test page load time

### Content
- [ ] Add all projects with descriptions
- [ ] Add professional skills and experience
- [ ] Write compelling about section
- [ ] Update contact email
- [ ] Add social media links
- [ ] Proofread all content
- [ ] Add your avatar/photo

### SEO
- [ ] Add meta descriptions
- [ ] Set proper title tags
- [ ] Create sitemap.xml
- [ ] Add robots.txt
- [ ] Test with Google Search Console

### Testing
- [ ] Test all forms
- [ ] Test on mobile devices
- [ ] Check all links
- [ ] Test admin panel
- [ ] Test dark/light mode
- [ ] Verify database backups

---

## Deployment Options

### Option 1: Heroku (Easiest for beginners)

#### Prerequisites
- Heroku account (free)
- Heroku CLI installed
- Git installed

#### Steps

1. **Create Procfile**
```bash
cd backend
echo "web: gunicorn app:app" > Procfile
```

2. **Create requirements-prod.txt**
```bash
pip freeze > requirements-prod.txt
# Add gunicorn
echo "gunicorn==20.1.0" >> requirements-prod.txt
```

3. **Login to Heroku**
```bash
heroku login
```

4. **Create Heroku app**
```bash
heroku create your-portfolio-app
```

5. **Set environment variables**
```bash
heroku config:set SECRET_KEY=your-secret-key
heroku config:set FLASK_ENV=production
```

6. **Deploy**
```bash
git push heroku main
# Or if using master branch:
git push heroku master
```

7. **Initialize database**
```bash
heroku run python -c "from app import app, db; db.create_all()" 
```

#### Frontend Deployment (Vercel)

1. Push frontend to GitHub
2. Log in to Vercel
3. Import GitHub repository
4. Set build settings:
   - Build Command: None (static site)
   - Output Directory: frontend
5. Deploy

---

### Option 2: DigitalOcean (Affordable VPS)

#### Prerequisites
- DigitalOcean account ($5/month droplet)
- SSH access to server

#### Steps

1. **Create Ubuntu 20.04 droplet**

2. **SSH into server**
```bash
ssh root@your-droplet-ip
```

3. **Update system**
```bash
apt update && apt upgrade -y
```

4. **Install Python and dependencies**
```bash
apt install -y python3 python3-pip python3-venv
apt install -y nginx git
```

5. **Clone your repository**
```bash
cd /home
git clone your-repo.git portfolio
cd portfolio/backend
```

6. **Setup Python environment**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install gunicorn
```

7. **Create systemd service file**
```bash
sudo nano /etc/systemd/system/portfolio.service
```

Add:
```
[Unit]
Description=Portfolio Flask App
After=network.target

[Service]
User=root
WorkingDirectory=/home/portfolio/backend
Environment="PATH=/home/portfolio/backend/venv/bin"
ExecStart=/home/portfolio/backend/venv/bin/gunicorn --workers 3 --bind 127.0.0.1:5000 app:app

[Install]
WantedBy=multi-user.target
```

8. **Start service**
```bash
sudo systemctl start portfolio
sudo systemctl enable portfolio
```

9. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/portfolio
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Backend API
    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Admin
    location /admin {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Frontend
    location / {
        root /home/portfolio/frontend;
        try_files $uri $uri/ /index.html;
    }
}
```

10. **Enable site and restart Nginx**
```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo systemctl restart nginx
```

11. **Setup SSL with Let's Encrypt**
```bash
apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

### Option 3: AWS (Scalable)

#### Use Elastic Beanstalk

1. **Install AWS CLI**
2. **Configure credentials**
```bash
aws configure
```

3. **Initialize Elastic Beanstalk**
```bash
cd backend
eb init -p python-3.8 portfolio-app
```

4. **Create environment**
```bash
eb create portfolio-env
```

5. **Deploy**
```bash
eb deploy
```

6. **Deploy frontend to S3 + CloudFront**
```bash
# Create S3 bucket
aws s3 mb s3://my-portfolio-frontend

# Upload frontend
aws s3 sync frontend/ s3://my-portfolio-frontend/ --delete

# Create CloudFront distribution pointing to S3
```

---

### Option 4: Docker (Professional)

#### Create Dockerfile

```dockerfile
# backend/Dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["gunicorn", "--workers=4", "--bind=0.0.0.0:5000", "app:app"]
```

#### Create docker-compose.yml

```yaml
version: '3.8'

services:
  db:
    image: postgres:13
    environment:
      POSTGRES_DB: portfolio
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      SQLALCHEMY_DATABASE_URI: postgresql://user:password@db/portfolio
      FLASK_ENV: production
    depends_on:
      - db

  frontend:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./frontend:/usr/share/nginx/html
    depends_on:
      - backend

volumes:
  postgres_data:
```

#### Deploy

```bash
docker-compose up -d
```

---

## Post-Deployment

### Monitoring
- Set up error logging (Sentry)
- Monitor performance (DataDog)
- Setup uptime monitoring (Pingdom)

### Maintenance
- Regular database backups
- Update dependencies monthly
- Monitor server resources
- Review logs regularly

### Optimization
- Monitor page load time
- Check Core Web Vitals
- Optimize images further
- Cache static assets

---

## Domain & DNS Setup

1. **Purchase domain** (GoDaddy, Namecheap, etc.)
2. **Update DNS records**
   - A record: points to your server IP
   - CNAME: www points to main domain
3. **Setup SSL certificate** (Let's Encrypt is free)

---

## Troubleshooting Deployment

### Database migration errors
```bash
# Solution: Initialize DB on server
python3 -c "from app import app, db; app.app_context().push(); db.create_all()"
```

### Static files not loading
- Ensure STATIC_FOLDER is set correctly
- Run `collectstatic` if using Django-like setup
- Check web server configuration

### CORS errors
- Update CORS_ORIGINS in environment variables
- Allow specific domains instead of *

### High memory usage
- Reduce gunicorn workers
- Enable caching
- Optimize database queries

---

## Security Hardening

```python
# In production
app.config.update(
    SESSION_COOKIE_SECURE=True,
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE='Lax',
    PERMANENT_SESSION_LIFETIME=3600,
)
```

---

## Backup Strategy

1. **Database backups** - Daily
2. **Code backups** - Via Git
3. **Full server backup** - Weekly
4. **Test restore** - Monthly

```bash
# Example backup script
pg_dump portfolio > backup-$(date +%Y%m%d).sql
```

---

## Scaling

As your portfolio grows:

1. **Separate database** (PostgreSQL)
2. **CDN for static files** (CloudFlare)
3. **S3 for image storage**
4. **Load balancing** (multiple servers)
5. **Caching** (Redis)

---

## Contact for Support

For deployment assistance:
- Check server logs
- Test endpoints with Postman
- Verify all environment variables
- Run health checks regularly

---

**Successfully deployed! 🎉**
