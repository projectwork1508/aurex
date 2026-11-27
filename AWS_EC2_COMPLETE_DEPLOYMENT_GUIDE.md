# Complete AWS EC2 Deployment Guide for aurex Store

## Overview
This guide will help you deploy your aurex Store application on AWS EC2 with:
- **Main Website**: https://aurex.store
- **Admin Panel**: https://admin.aurex.store
- **API Backend**: https://api.aurex.store
- **Database**: MySQL on the same EC2 instance
- **Folder Structure**: /var/www/aurex/aurex

---

## Prerequisites
- AWS Account
- Domain name: aurex.store (purchased and ready)
- Basic terminal/command line knowledge
- SSH client (PuTTY for Windows or Terminal for Mac/Linux)

---

## PART 1: AWS EC2 Instance Setup

### Step 1.1: Launch EC2 Instance

1. **Login to AWS Console**
   - Go to https://aws.amazon.com/console/
   - Sign in with your AWS account

2. **Navigate to EC2**
   - In the AWS Console search bar, type "EC2"
   - Click on "EC2" service

3. **Launch Instance**
   - Click the orange "Launch Instance" button
   
4. **Configure Instance**
   
   **Name and Tags:**
   - Name: `aurex-production-server`
   
   **Application and OS Images (Amazon Machine Image):**
   - Select: **Ubuntu Server 22.04 LTS (HVM), SSD Volume Type**
   - Architecture: **64-bit (x86)**
   
   **Instance Type:**
   - Select: **t2.medium** (2 vCPU, 4 GB RAM)
   - Note: t2.small might work but t2.medium is recommended for better performance

   **Key Pair (login):**
   - Click "Create new key pair"
   - Key pair name: `aurex-key`
   - Key pair type: **RSA**
   - Private key file format: 
     - **.pem** (for Mac/Linux)
     - **.ppk** (for Windows with PuTTY)
   - Click "Create key pair"
   - **IMPORTANT**: Save this file securely! You cannot download it again
   
   **Network Settings:**
   - Click "Edit" button
   - Auto-assign public IP: **Enable**
   - Firewall (security groups): **Create security group**
   - Security group name: `aurex-security-group`
   - Description: `Security group for aurex Store`
   
   **Add Security Group Rules:**
   - Rule 1: SSH
     - Type: SSH
     - Port: 22
     - Source: My IP (or 0.0.0.0/0 for access from anywhere)
   
   - Rule 2: HTTP
     - Click "Add security group rule"
     - Type: HTTP
     - Port: 80
     - Source: 0.0.0.0/0
   
   - Rule 3: HTTPS
     - Click "Add security group rule"
     - Type: HTTPS
     - Port: 443
     - Source: 0.0.0.0/0
   
   **Configure Storage:**
   - Size: **30 GB** (minimum recommended)
   - Volume Type: **gp3** (General Purpose SSD)
   
5. **Review and Launch**
   - Review all settings
   - Click "Launch Instance"
   - Wait for instance to start (Status: Running)

6. **Note Your Instance Details**
   - Go to EC2 Dashboard > Instances
   - Select your instance
   - Note down:
     - **Public IPv4 address** (e.g., 54.123.45.67)
     - **Public IPv4 DNS** (e.g., ec2-54-123-45-67.compute-1.amazonaws.com)

---

## PART 2: Domain Configuration

### Step 2.1: Configure DNS Records

1. **Login to Your Domain Registrar**
   - Go to where you purchased aurex.store (GoDaddy, Namecheap, etc.)
   - Navigate to DNS Management

2. **Add DNS Records**
   
   Replace `YOUR_EC2_PUBLIC_IP` with your actual EC2 public IP address

   **Record 1: Main Domain**
   ```
   Type: A
   Name: @
   Value: YOUR_EC2_PUBLIC_IP
   TTL: 3600
   ```
   
   **Record 2: www Subdomain**
   ```
   Type: A
   Name: www
   Value: YOUR_EC2_PUBLIC_IP
   TTL: 3600
   ```
   
   **Record 3: Admin Subdomain**
   ```
   Type: A
   Name: admin
   Value: YOUR_EC2_PUBLIC_IP
   TTL: 3600
   ```
   
   **Record 4: API Subdomain**
   ```
   Type: A
   Name: api
   Value: YOUR_EC2_PUBLIC_IP
   TTL: 3600
   ```

3. **Wait for DNS Propagation**
   - DNS changes can take 5 minutes to 48 hours
   - Usually takes 15-30 minutes
   - Check propagation: https://dnschecker.org

---

## PART 3: Connect to Your EC2 Instance

### Step 3.1: Connect via SSH

**For Windows Users (using PuTTY):**

1. **Download PuTTY**
   - Download from: https://www.putty.org/
   - Install PuTTY

2. **Convert .pem to .ppk (if needed)**
   - Open PuTTYgen
   - Click "Load"
   - Select your .pem file
   - Click "Save private key"
   - Save as `aurex-key.ppk`

3. **Connect with PuTTY**
   - Open PuTTY
   - Host Name: `ubuntu@YOUR_EC2_PUBLIC_IP`
   - Port: 22
   - Connection type: SSH
   - Go to Connection > SSH > Auth
   - Browse and select your .ppk file
   - Click "Open"
   - Click "Yes" to trust the host

**For Mac/Linux Users:**

1. **Set Key Permissions**
   ```bash
   chmod 400 ~/Downloads/aurex-key.pem
   ```

2. **Connect via SSH**
   ```bash
   ssh -i ~/Downloads/aurex-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
   ```
   
   Replace `YOUR_EC2_PUBLIC_IP` with your actual IP
   
3. **Type "yes" when prompted** to trust the host

---

## PART 4: Server Initial Setup

### Step 4.1: Update System Packages

Once connected to your server, run these commands:

```bash
# Update package list
sudo apt update

# Upgrade all packages
sudo apt upgrade -y

# This may take 5-10 minutes
```

### Step 4.2: Install Required Software

```bash
# Install Python 3 and pip
sudo apt install python3 python3-pip python3-venv -y

# Install Node.js and npm (for building frontend)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install nodejs -y

# Verify installations
python3 --version  # Should show Python 3.10+
node --version     # Should show v20.x
npm --version      # Should show 10.x

# Install Nginx (web server)
sudo apt install nginx -y

# Install MySQL Server
sudo apt install mysql-server -y

# Install Git
sudo apt install git -y

# Install certbot (for SSL certificates)
sudo apt install certbot python3-certbot-nginx -y
```

---

## PART 5: MySQL Database Setup

### Step 5.1: Secure MySQL Installation

```bash
# Run MySQL secure installation
sudo mysql_secure_installation
```

**Answer the prompts as follows:**
- Validate Password Component? **N** (No)
- Set root password? **Y** (Yes)
  - Enter password: `YourStrongRootPassword123!`
  - Re-enter password: `YourStrongRootPassword123!`
- Remove anonymous users? **Y** (Yes)
- Disallow root login remotely? **Y** (Yes)
- Remove test database? **Y** (Yes)
- Reload privilege tables? **Y** (Yes)

### Step 5.2: Create Database and User

```bash
# Login to MySQL as root
sudo mysql -u root -p
# Enter the root password you just set
```

**Inside MySQL prompt, run these commands:**

```sql
-- Create database
CREATE DATABASE aurex_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create database user
CREATE USER 'aurex_user'@'localhost' IDENTIFIED BY 'aurex?123';

-- Grant privileges
GRANT ALL PRIVILEGES ON aurex_db.* TO 'aurex_user'@'localhost';

-- Flush privileges
FLUSH PRIVILEGES;

-- Verify database was created
SHOW DATABASES;

-- Exit MySQL
EXIT;
```

**Note down these credentials:**
- Database Name: `aurex_db`
- Database User: `aurex_user`
- Database Password: `aurex@2024!Secure`

---

## PART 6: Application Deployment

### Step 6.1: Create Directory Structure

```bash
# Create main directory
sudo mkdir -p /var/www/aurex

# Set ownership to ubuntu user
sudo chown -R ubuntu:ubuntu /var/www/aurex

# Navigate to directory
cd /var/www/aurex
```

### Step 6.2: Upload Your Code

**Option A: Using Git (Recommended if you have a repository)**

```bash
# Clone your repository
git clone YOUR_REPOSITORY_URL aurex

# Navigate to project
cd aurex
```

**Option B: Using SCP/SFTP (If uploading from local machine)**

**On your local machine (not on server):**

**For Windows (using WinSCP):**
1. Download WinSCP: https://winscp.net/
2. Connect using:
   - Host: YOUR_EC2_PUBLIC_IP
   - Username: ubuntu
   - Private key: aurex-key.ppk
3. Navigate to `/var/www/aurex/`
4. Upload your entire project folder as `aurex`

**For Mac/Linux:**
```bash
# From your local project directory
scp -i ~/Downloads/aurex-key.pem -r ./* ubuntu@YOUR_EC2_PUBLIC_IP:/var/www/aurex/aurex/
```

**After uploading, SSH back to server:**
```bash
ssh -i ~/Downloads/aurex-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
cd /var/www/aurex/aurex
```

### Step 6.3: Setup Backend

```bash
# Navigate to backend directory
cd /var/www/aurex/aurex/backend

# Create Python virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install Python dependencies
pip install -r requirements.txt

# This may take 3-5 minutes
```

### Step 6.4: Configure Backend Environment

```bash
# Create production environment file
nano .env.production
```

**Copy and paste this configuration (press Ctrl+Shift+V to paste):**

```env
# Flask Settings
SECRET_KEY=8bfdeeb5c81e76a74b164f872ea32f1860fd9925741ad6834b847da30acf2730
FLASK_DEBUG=False
FLASK_ENV=production

# JWT Settings
JWT_SECRET_KEY=4dca10587ae2d825eef5dcc658e9f0a233c032541b7a0881010efd0b1388979c
JWT_ACCESS_TOKEN_EXPIRES=24
JWT_REFRESH_TOKEN_EXPIRES=720

# Database Settings
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=aurex_db
DB_USER=aurex_user
DB_PASSWORD=aurex?123
DB_CHARSET=utf8mb4

# Database Pool Settings
DB_POOL_SIZE=10
DB_POOL_RECYCLE=3600
DB_POOL_TIMEOUT=30
DB_MAX_OVERFLOW=20

# Domain Configuration
MAIN_DOMAIN=aurextrading.shop
MAIN_URL=https://aurextrading.shop
ADMIN_DOMAIN=admin.aurextrading.shop
ADMIN_URL=https://admin.aurextrading.shop
API_DOMAIN=api.aurextrading.shop
API_URL=https://api.aurextrading.shop

# Upload Configuration
UPLOAD_FOLDER=uploads
UPLOAD_BASE_URL=https://api.aurextrading.shop/uploads
MAX_CONTENT_LENGTH=16777216
ALLOWED_EXTENSIONS=png,jpg,jpeg,gif,webp

# CORS Settings
CORS_ORIGINS=https://aurextrading.shop,https://admin.aurextrading.shop,https://www.aurextrading.shop
CORS_SUPPORTS_CREDENTIALS=True
CORS_MAX_AGE=3600

# Application Settings
ITEMS_PER_PAGE=100
SESSION_TIMEOUT=60

# Logging Settings
LOG_LEVEL=INFO
LOG_FILE=logs/aurex.log
LOG_SQL_QUERIES=False

# PayU Payment Gateway (Add your credentials)
PAYU_MERCHANT_KEY=your_payu_merchant_key
PAYU_SALT=your_payu_salt
PAYU_MODE=production

# MoneyOne Payment Gateway (Add your credentials)
MONEYONE_MERCHANT_ID=your_moneyone_merchant_id
MONEYONE_PASSWORD=your_moneyone_password
MONEYONE_AUTH_KEY=your_moneyone_auth_key
MONEYONE_MODULE_SECRET=your_moneyone_module_secret
```

**Save and exit:**
- Press `Ctrl + X`
- Press `Y` to confirm
- Press `Enter` to save

### Step 6.5: Initialize Database

```bash
# Make sure virtual environment is activated
source venv/bin/activate

# Create database tables
python3 init_db.py

# You should see: "Database initialized successfully!"
```

### Step 6.6: Create Admin User

```bash
# Create a Python script to add admin user
nano create_admin.py
```

**Copy and paste this script:**

```python
from app import create_app
from models import db, User
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # Check if admin already exists
    existing_admin = User.query.filter_by(email='admin@aurex.store').first()
    
    if existing_admin:
        print("Admin user already exists!")
    else:
        # Create admin user
        admin = User(
            email='admin@aurex.store',
            password=generate_password_hash('admin@123'),
            name='Admin User',
            is_admin=True
        )
        
        db.session.add(admin)
        db.session.commit()
        
        print("Admin user created successfully!")
        print("Email: admin@aurex.store")
        print("Password: admin@123")
```

**Save and exit** (Ctrl+X, Y, Enter)

**Run the script:**
```bash
python3 create_admin.py
```

You should see: "Admin user created successfully!"

### Step 6.7: Setup Gunicorn (Python Application Server)

```bash
# Test if gunicorn works
gunicorn --bind 0.0.0.0:5000 wsgi:app

# You should see: "Listening at: http://0.0.0.0:5000"
# Press Ctrl+C to stop
```

**Create Gunicorn systemd service:**

```bash
# Exit virtual environment first
deactivate

# Create systemd service file
sudo nano /etc/systemd/system/aurex-api.service
```

**Copy and paste this configuration:**

```ini
[Unit]
Description=aurex API Gunicorn Service
After=network.target

[Service]
User=ubuntu
Group=ubuntu
WorkingDirectory=/var/www/aurex/aurex/backend
Environment="PATH=/var/www/aurex/aurex/backend/venv/bin"
ExecStart=/var/www/aurex/aurex/backend/venv/bin/gunicorn \
    --workers 4 \
    --bind 127.0.0.1:5000 \
    --timeout 120 \
    --access-logfile /var/www/aurex/aurex/backend/logs/access.log \
    --error-logfile /var/www/aurex/aurex/backend/logs/error.log \
    wsgi:app

Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

**Save and exit** (Ctrl+X, Y, Enter)

**Create logs directory:**
```bash
mkdir -p /var/www/aurex/aurex/backend/logs
```

**Start and enable the service:**
```bash
# Reload systemd
sudo systemctl daemon-reload

# Start the service
sudo systemctl start aurex-api

# Enable service to start on boot
sudo systemctl enable aurex-api

# Check status
sudo systemctl status aurex-api

# You should see "active (running)" in green
# Press 'q' to exit
```

---

## PART 7: Frontend Build and Deployment

### Step 7.1: Build Frontend

```bash
# Navigate to project root
cd /var/www/aurex/aurex

# Install dependencies
npm install

# This may take 5-10 minutes
```

### Step 7.2: Create Production Environment File

```bash
# Create .env.production file
nano .env.production
```

**Copy and paste:**

```env
VITE_API_URL=https://api.aurex.store
VITE_MAIN_URL=https://aurex.store
VITE_ADMIN_URL=https://admin.aurex.store
```

**Save and exit** (Ctrl+X, Y, Enter)

### Step 7.3: Build the Application

```bash
# Build for production
npm run build

# This creates a 'dist' folder with optimized files
# Takes 2-5 minutes
```

---

## PART 8: Nginx Configuration

### Step 8.1: Configure Nginx for Main Website

```bash
# Create Nginx configuration for main site
sudo nano /etc/nginx/sites-available/aurex.store
```

**Copy and paste this configuration:**

```nginx
server {
    listen 80;
    server_name aurextrading.shop www.aurextrading.shop;
    
    root /var/www/aurex/aurex/dist;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # Main location
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Static files caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Logs
    access_log /var/log/nginx/aurex-access.log;
    error_log /var/log/nginx/aurex-error.log;
}
```

**Save and exit** (Ctrl+X, Y, Enter)

### Step 8.2: Configure Nginx for Admin Panel

```bash
sudo nano /etc/nginx/sites-available/admin.aurextrading.shop
```

**Copy and paste:**

```nginx
server {
    listen 80;
    server_name admin.aurextrading.shop;
    
    root /var/www/aurex/aurex/dist;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # Main location
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Static files caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Logs
    access_log /var/log/nginx/admin-aurex-access.log;
    error_log /var/log/nginx/admin-aurex-error.log;
}
```

**Save and exit** (Ctrl+X, Y, Enter)

### Step 8.3: Configure Nginx for API

```bash
sudo nano /etc/nginx/sites-available/api.aurextrading.shop
```

**Copy and paste:**

```nginx
server {
    listen 80;
    server_name api.aurextrading.shop;
    
    client_max_body_size 16M;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # API proxy
    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_redirect off;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # Serve uploaded files directly
    location /uploads/ {
        alias /var/www/aurex/aurex/backend/uploads/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Logs
    access_log /var/log/nginx/api-aurex-access.log;
    error_log /var/log/nginx/api-aurex-error.log;
}
```

**Save and exit** (Ctrl+X, Y, Enter)

### Step 8.4: Enable Sites and Test Configuration

```bash
# Remove default Nginx site
sudo rm /etc/nginx/sites-enabled/default

# Enable your sites
sudo ln -s /etc/nginx/sites-available/aurextrading.shop /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/admin.aurextrading.shop /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/api.aurextrading.shop /etc/nginx/sites-enabled/

# Test Nginx configuration
sudo nginx -t

# You should see: "syntax is ok" and "test is successful"

# Restart Nginx
sudo systemctl restart nginx

# Check Nginx status
sudo systemctl status nginx

# Should show "active (running)"
# Press 'q' to exit
```

---

## PART 9: SSL Certificate Setup (HTTPS)

### Step 9.1: Install SSL Certificates with Certbot

**IMPORTANT**: Wait for DNS propagation before running these commands. Check if your domains resolve to your EC2 IP:

```bash
# Test DNS resolution
ping aurex.store
ping admin.aurex.store
ping api.aurex.store

# Press Ctrl+C to stop each ping
# All should show your EC2 IP address
```

**If DNS is working, proceed:**

```bash
# Get SSL certificate for main domain
sudo certbot --nginx -d aurextrading.shop -d www.aurextrading.shop

# Follow the prompts:
# - Enter email address: your-email@example.com
# - Agree to terms: Y
# - Share email with EFF: N (optional)
# - Redirect HTTP to HTTPS: 2 (Yes, recommended)
```

```bash
# Get SSL certificate for admin subdomain
sudo certbot --nginx -d admin.aurextrading.shop

# Follow the same prompts
```

```bash
# Get SSL certificate for API subdomain
sudo certbot --nginx -d api.aurextrading.shop

# Follow the same prompts
```

### Step 9.2: Test Auto-Renewal

```bash
# Test certificate renewal
sudo certbot renew --dry-run

# Should show: "Congratulations, all simulated renewals succeeded"
```

### Step 9.3: Setup Auto-Renewal Cron Job

```bash
# Certbot usually sets this up automatically, but verify:
sudo systemctl status certbot.timer

# Should show "active (waiting)"
```

---

## PART 10: Final Configuration and Testing

### Step 10.1: Update Frontend Environment Variables

Since we now have HTTPS, update the frontend build:

```bash
cd /var/www/aurex/aurex

# Rebuild with production environment
npm run build
```

### Step 10.2: Restart All Services

```bash
# Restart backend API
sudo systemctl restart aurex-api

# Restart Nginx
sudo systemctl restart nginx

# Check all services are running
sudo systemctl status aurex-api
sudo systemctl status nginx
```

### Step 10.3: Test Your Websites

Open your browser and test:

1. **Main Website**: https://aurex.store
   - Should load your homepage
   - Check if products display correctly

2. **Admin Panel**: https://admin.aurex.store
   - Should show admin login page
   - Login with:
     - Email: `admin@aurex.store`
     - Password: `admin@123`

3. **API Health Check**: https://api.aurex.store/api/health
   - Should show: `{"status":"ok","message":"Trendora Ventures API is running"}`

---

## PART 11: Post-Deployment Tasks

### Step 11.1: Change Default Admin Password

**IMPORTANT**: Change the default admin password immediately!

1. Login to admin panel: https://admin.aurex.store
2. Go to Settings or Profile
3. Change password from `admin@123` to a strong password

### Step 11.2: Setup Firewall (UFW)

```bash
# Enable UFW firewall
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable

# Type 'y' to confirm

# Check firewall status
sudo ufw status

# Should show: Status: active
```

### Step 11.3: Setup Automatic Backups

**Create backup script:**

```bash
# Create backup directory
mkdir -p /home/ubuntu/backups

# Create backup script
nano /home/ubuntu/backup.sh
```

**Copy and paste:**

```bash
#!/bin/bash

# Configuration
BACKUP_DIR="/home/ubuntu/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="aurex_db"
DB_USER="aurex_user"
DB_PASS="aurex@2024!Secure"

# Create backup directory if not exists
mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u $DB_USER -p$DB_PASS $DB_NAME > $BACKUP_DIR/db_backup_$DATE.sql

# Backup uploads folder
tar -czf $BACKUP_DIR/uploads_backup_$DATE.tar.gz /var/www/aurex/aurex/backend/uploads

# Delete backups older than 7 days
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup completed: $DATE"
```

**Save and exit** (Ctrl+X, Y, Enter)

**Make script executable:**
```bash
chmod +x /home/ubuntu/backup.sh
```

**Setup daily backup cron job:**
```bash
# Edit crontab
crontab -e

# If asked to choose editor, select nano (usually option 1)
```

**Add this line at the end:**
```
0 2 * * * /home/ubuntu/backup.sh >> /home/ubuntu/backups/backup.log 2>&1
```

This runs backup daily at 2 AM

**Save and exit** (Ctrl+X, Y, Enter)

### Step 11.4: Monitor Logs

**Useful commands to monitor your application:**

```bash
# View API logs (real-time)
sudo journalctl -u aurex-api -f

# View Nginx access logs
sudo tail -f /var/log/nginx/api-aurex-access.log

# View Nginx error logs
sudo tail -f /var/log/nginx/api-aurex-error.log

# View application error logs
tail -f /var/www/aurex/aurex/backend/logs/error.log

# Press Ctrl+C to stop viewing logs
```

---

## PART 12: Troubleshooting Guide

### Issue 1: Website Not Loading

**Check Nginx:**
```bash
sudo systemctl status nginx
sudo nginx -t
```

**Check DNS:**
```bash
ping aurex.store
```

### Issue 2: API Not Working

**Check API service:**
```bash
sudo systemctl status aurex-api
sudo journalctl -u aurex-api -n 50
```

**Restart API:**
```bash
sudo systemctl restart aurex-api
```

### Issue 3: Database Connection Error

**Check MySQL:**
```bash
sudo systemctl status mysql
```

**Test database connection:**
```bash
mysql -u aurex_user -p aurex_db
# Enter password: aurex@2024!Secure
```

### Issue 4: SSL Certificate Issues

**Check certificates:**
```bash
sudo certbot certificates
```

**Renew certificates:**
```bash
sudo certbot renew
```

### Issue 5: Images Not Loading

**Check uploads directory permissions:**
```bash
ls -la /var/www/aurex/aurex/backend/uploads/
sudo chown -R ubuntu:ubuntu /var/www/aurex/aurex/backend/uploads/
sudo chmod -R 755 /var/www/aurex/aurex/backend/uploads/
```

---

## PART 13: Useful Commands Reference

### Service Management

```bash
# Start services
sudo systemctl start aurex-api
sudo systemctl start nginx
sudo systemctl start mysql

# Stop services
sudo systemctl stop aurex-api
sudo systemctl stop nginx
sudo systemctl stop mysql

# Restart services
sudo systemctl restart aurex-api
sudo systemctl restart nginx
sudo systemctl restart mysql

# Check service status
sudo systemctl status aurex-api
sudo systemctl status nginx
sudo systemctl status mysql

# Enable service on boot
sudo systemctl enable aurex-api
sudo systemctl enable nginx
sudo systemctl enable mysql
```

### Update Application

```bash
# Navigate to project
cd /var/www/aurex/aurex

# Pull latest code (if using Git)
git pull origin main

# Update backend
cd backend
source venv/bin/activate
pip install -r requirements.txt
deactivate

# Update frontend
cd ..
npm install
npm run build

# Restart services
sudo systemctl restart aurex-api
sudo systemctl restart nginx
```

### Database Management

```bash
# Login to MySQL
mysql -u aurex_user -p aurex_db

# Backup database
mysqldump -u aurex_user -p aurex_db > backup.sql

# Restore database
mysql -u aurex_user -p aurex_db < backup.sql
```

---

## PART 14: Security Best Practices

### 14.1: Change Default Passwords

✅ Change admin@123 password immediately after first login
✅ Use strong database passwords
✅ Update SECRET_KEY and JWT_SECRET_KEY in .env.production

### 14.2: Regular Updates

```bash
# Update system packages monthly
sudo apt update && sudo apt upgrade -y

# Update Python packages
cd /var/www/aurex/aurex/backend
source venv/bin/activate
pip list --outdated
pip install --upgrade package-name
```

### 14.3: Monitor Server Resources

```bash
# Check disk space
df -h

# Check memory usage
free -h

# Check CPU usage
top
# Press 'q' to exit

# Check running processes
ps aux | grep python
ps aux | grep nginx
```

### 14.4: Setup Fail2Ban (Optional but Recommended)

```bash
# Install fail2ban
sudo apt install fail2ban -y

# Start and enable
sudo systemctl start fail2ban
sudo systemctl enable fail2ban

# Check status
sudo fail2ban-client status
```

---

## PART 15: Performance Optimization

### 15.1: Enable Nginx Caching

```bash
sudo nano /etc/nginx/nginx.conf
```

Add inside `http` block:

```nginx
# Cache settings
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=api_cache:10m max_size=100m inactive=60m;
proxy_cache_key "$scheme$request_method$host$request_uri";
```

### 15.2: Optimize MySQL

```bash
sudo nano /etc/mysql/mysql.conf.d/mysqld.cnf
```

Add these lines under `[mysqld]`:

```ini
# Performance tuning
max_connections = 100
innodb_buffer_pool_size = 512M
innodb_log_file_size = 128M
query_cache_size = 32M
query_cache_type = 1
```

**Restart MySQL:**
```bash
sudo systemctl restart mysql
```

---

## PART 16: Monitoring Setup (Optional)

### 16.1: Setup Basic Monitoring Script

```bash
nano /home/ubuntu/monitor.sh
```

**Copy and paste:**

```bash
#!/bin/bash

echo "=== System Status Report ==="
echo "Date: $(date)"
echo ""

echo "=== Disk Usage ==="
df -h | grep -E '^/dev/'
echo ""

echo "=== Memory Usage ==="
free -h
echo ""

echo "=== Service Status ==="
systemctl is-active aurex-api && echo "API: Running" || echo "API: Stopped"
systemctl is-active nginx && echo "Nginx: Running" || echo "Nginx: Stopped"
systemctl is-active mysql && echo "MySQL: Running" || echo "MySQL: Stopped"
echo ""

echo "=== Recent API Errors ==="
tail -n 5 /var/www/aurex/aurex/backend/logs/error.log
```

**Make executable:**
```bash
chmod +x /home/ubuntu/monitor.sh
```

**Run anytime:**
```bash
/home/ubuntu/monitor.sh
```

---

## PART 17: Quick Reference

### Important File Locations

```
Application Root:     /var/www/aurex/aurex
Backend:              /var/www/aurex/aurex/backend
Frontend Build:       /var/www/aurex/aurex/dist
Uploads:              /var/www/aurex/aurex/backend/uploads
Backend Logs:         /var/www/aurex/aurex/backend/logs
Nginx Logs:           /var/log/nginx/
Nginx Config:         /etc/nginx/sites-available/
Service File:         /etc/systemd/system/aurex-api.service
Backups:              /home/ubuntu/backups
```

### Important URLs

```
Main Website:         https://aurex.store
Admin Panel:          https://admin.aurex.store
API:                  https://api.aurex.store
API Health:           https://api.aurex.store/api/health
```

### Default Credentials

```
Admin Login:
  Email:              admin@aurex.store
  Password:           admin@123 (CHANGE THIS!)

Database:
  Name:               aurex_db
  User:               aurex_user
  Password:           aurex@2024!Secure
  Host:               localhost
```

---

## PART 18: Next Steps

After successful deployment:

1. ✅ Login to admin panel and change default password
2. ✅ Add your products and categories
3. ✅ Configure payment gateway credentials (PayU/MoneyOne)
4. ✅ Test complete order flow
5. ✅ Setup Google Analytics (if needed)
6. ✅ Configure email notifications (if needed)
7. ✅ Test on mobile devices
8. ✅ Setup monitoring and alerts
9. ✅ Create regular backup schedule
10. ✅ Document any custom configurations

---

## Support and Maintenance

### Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review logs for error messages
3. Verify all services are running
4. Check DNS and SSL certificates
5. Ensure firewall rules are correct

### Regular Maintenance Tasks

**Weekly:**
- Check disk space
- Review error logs
- Verify backups are working

**Monthly:**
- Update system packages
- Review security updates
- Check SSL certificate expiry
- Optimize database

**Quarterly:**
- Review and update dependencies
- Security audit
- Performance optimization
- Backup testing

---

## Congratulations! 🎉

Your aurex Store is now live on AWS EC2!

- Main Website: https://aurex.store
- Admin Panel: https://admin.aurex.store  
- API: https://api.aurex.store

Remember to:
- Change default passwords
- Setup regular backups
- Monitor your application
- Keep software updated

Happy selling! 🛒
