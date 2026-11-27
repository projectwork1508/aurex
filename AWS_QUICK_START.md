# AWS EC2 Quick Start Guide - Trendora Ventures
## Fast Track Deployment (30-60 minutes)

This is a condensed version for experienced developers. For detailed explanations, see `AWS_EC2_DEPLOYMENT_GUIDE.md`.

---

## Prerequisites
- AWS account with billing enabled
- Domain: trendoraventures.in
- SSH client
- Local: Node.js 18+, Python 3.9+, Git

---

## Step 1: Create EC2 Instance (5 min)

```bash
# AWS Console → EC2 → Launch Instance
# Name: Trendora-Production-Server
# AMI: Ubuntu 22.04 LTS
# Instance Type: t3.medium
# Key Pair: Create new → trendora-production-key.pem (SAVE IT!)
# Security Group: Allow 22, 80, 443
# Storage: 30GB gp3
# Launch Instance
```

**Allocate Elastic IP:**
```bash
# EC2 → Elastic IPs → Allocate → Associate with instance
# Note your IP: ___________________
```

---

## Step 2: Configure DNS (5 min)

Add A records pointing to your Elastic IP:
```
@ → YOUR_ELASTIC_IP
www → YOUR_ELASTIC_IP
admin → YOUR_ELASTIC_IP
api → YOUR_ELASTIC_IP
```

Wait 5-10 minutes for propagation.

---

## Step 3: Connect to Server (2 min)

```bash
chmod 400 trendora-production-key.pem
ssh -i trendora-production-key.pem ubuntu@YOUR_ELASTIC_IP
```

---

## Step 4: Install Software (10 min)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install essentials
sudo apt install -y curl wget git build-essential python3 python3-pip python3-venv \
    python3-dev mysql-server nginx certbot python3-certbot-nginx ufw fail2ban

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify
python3 --version  # 3.10+
node --version     # v18.x
mysql --version    # 8.0+
nginx -v           # 1.18+
```

---

## Step 5: Setup MySQL (3 min)

```bash
# Secure MySQL
sudo mysql_secure_installation
# Set root password, answer Y to all

# Create database
sudo mysql -u root -p
```

```sql
CREATE DATABASE trendoraventures_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'trendora_user'@'localhost' IDENTIFIED BY 'YOUR_STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON trendoraventures_db.* TO 'trendora_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## Step 6: Deploy Application (10 min)

```bash
# Create directory
sudo mkdir -p /var/www/trendoraventures
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures
cd /var/www/trendoraventures

# Upload your code (from local machine)
# scp -i trendora-production-key.pem -r /path/to/project/* ubuntu@YOUR_IP:/var/www/trendoraventures/

# Or clone from Git
# git clone YOUR_REPO_URL .

# Setup Python backend
python3 -m venv venv
source venv/bin/activate
cd backend
pip install -r requirements.txt
pip install gunicorn
deactivate

# Create .env file
cd /var/www/trendoraventures/backend
nano .env
```

**Paste this in .env:**
```bash
FLASK_ENV=production
FLASK_DEBUG=False
SECRET_KEY=$(python3 -c "import secrets; print(secrets.token_urlsafe(32))")
JWT_SECRET_KEY=$(python3 -c "import secrets; print(secrets.token_urlsafe(32))")

DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=trendoraventures_db
DB_USER=trendora_user
DB_PASSWORD=YOUR_STRONG_PASSWORD

MAIN_URL=https://trendoraventures.in
ADMIN_URL=https://admin.trendoraventures.in
API_URL=https://api.trendoraventures.in

CORS_ORIGINS=https://trendoraventures.in,https://admin.trendoraventures.in

PAYU_MERCHANT_KEY=your_key
PAYU_SALT=your_salt
PAYU_MODE=production
```

```bash
# Initialize database
source /var/www/trendoraventures/venv/bin/activate
python3 init_db.py
python3 seed_data.py  # Optional
deactivate

# Create directories
mkdir -p /var/www/trendoraventures/backend/logs
mkdir -p /var/www/trendoraventures/backend/uploads/products
chmod -R 775 /var/www/trendoraventures/backend/uploads
chmod -R 775 /var/www/trendoraventures/backend/logs

# Build frontend (on local machine, then upload)
# npm install && npm run build
# scp -i key.pem -r dist ubuntu@IP:/var/www/trendoraventures/
```

---

## Step 7: SSL Certificates (5 min)

```bash
# Stop Nginx
sudo systemctl stop nginx

# Get certificates
sudo certbot certonly --standalone -d trendoraventures.in -d www.trendoraventures.in
sudo certbot certonly --standalone -d admin.trendoraventures.in
sudo certbot certonly --standalone -d api.trendoraventures.in

# Enter email, agree to terms
```

---

## Step 8: Configure Services (5 min)

```bash
# Copy Nginx config
sudo cp /var/www/trendoraventures/nginx.conf /etc/nginx/sites-available/trendoraventures.conf
sudo ln -s /etc/nginx/sites-available/trendoraventures.conf /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test and start Nginx
sudo nginx -t
sudo systemctl start nginx
sudo systemctl enable nginx

# Setup Gunicorn service
sudo cp /var/www/trendoraventures/trendora-api.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable trendora-api
sudo systemctl start trendora-api

# Check status
sudo systemctl status trendora-api nginx
```

---

## Step 9: Configure Firewall (2 min)

```bash
# Setup UFW
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable

# Start Fail2Ban
sudo systemctl start fail2ban
sudo systemctl enable fail2ban
```

---

## Step 10: Test Everything (5 min)

```bash
# Test API
curl https://api.trendoraventures.in/api/health
# Should return: {"status":"ok",...}

# Test in browser:
# https://trendoraventures.in - Main website
# https://admin.trendoraventures.in - Admin panel
# https://api.trendoraventures.in/api/health - API

# Login to admin:
# Email: admin@trendoraventures.in
# Password: admin@123
# CHANGE PASSWORD IMMEDIATELY!
```

---

## Step 11: Setup Backups (3 min)

```bash
# Create backup script
sudo nano /usr/local/bin/backup-trendora-db.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/trendora"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
mysqldump -u trendora_user -pYOUR_PASSWORD trendoraventures_db | gzip > $BACKUP_DIR/trendora_$DATE.sql.gz
find $BACKUP_DIR -name "trendora_*.sql.gz" -mtime +7 -delete
```

```bash
sudo chmod +x /usr/local/bin/backup-trendora-db.sh

# Schedule daily backup
sudo crontab -e
# Add: 0 2 * * * /usr/local/bin/backup-trendora-db.sh
```

---

## Quick Commands Reference

### Restart Services
```bash
sudo systemctl restart trendora-api nginx mysql
```

### View Logs
```bash
# API logs
sudo tail -f /var/www/trendoraventures/backend/logs/gunicorn-error.log

# Nginx logs
sudo tail -f /var/log/nginx/api.trendoraventures.in.error.log

# System logs
sudo journalctl -u trendora-api -f
```

### Update Application
```bash
cd /var/www/trendoraventures
git pull
source venv/bin/activate
cd backend && pip install -r requirements.txt
deactivate
sudo systemctl restart trendora-api
```

---

## Troubleshooting

**502 Bad Gateway:**
```bash
sudo systemctl status trendora-api
sudo systemctl restart trendora-api
sudo tail -50 /var/www/trendoraventures/backend/logs/gunicorn-error.log
```

**Database Connection Error:**
```bash
mysql -u trendora_user -p trendoraventures_db
sudo systemctl restart mysql
```

**Images Not Loading:**
```bash
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures/backend/uploads/
sudo chmod -R 775 /var/www/trendoraventures/backend/uploads/
sudo systemctl restart nginx
```

---

## Security Checklist

- [ ] Change admin password
- [ ] Update SSH config (disable root login)
- [ ] Configure AWS Security Group (restrict SSH to your IP)
- [ ] Enable automatic security updates
- [ ] Setup monitoring alerts
- [ ] Test SSL rating (ssllabs.com)
- [ ] Review firewall rules

---

## Cost Estimate

- EC2 t3.medium: ~$35/month
- Elastic IP: Free (when attached)
- Data transfer: ~$5-10/month
- **Total: ~$40-45/month**

---

## Next Steps

1. **Change admin password immediately**
2. Test all functionality
3. Setup monitoring (UptimeRobot, CloudWatch)
4. Configure payment gateway
5. Add Google Analytics
6. Submit sitemap to Google
7. Run security audit
8. Optimize performance

---

## Support

- **Detailed Guide:** See `AWS_EC2_DEPLOYMENT_GUIDE.md`
- **Checklist:** See `AWS_DEPLOYMENT_CHECKLIST.md`
- **AWS Docs:** https://docs.aws.amazon.com/
- **Troubleshooting:** Section 14 in detailed guide

---

**🎉 Deployment Complete!**

Your application is now live at:
- https://trendoraventures.in
- https://admin.trendoraventures.in
- https://api.trendoraventures.in

**Version:** 1.0  
**Last Updated:** February 5, 2026
