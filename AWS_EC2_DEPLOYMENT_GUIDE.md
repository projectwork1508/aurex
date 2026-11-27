# Trendora Ventures - Complete AWS EC2 Deployment Guide
## Production Deployment with Subdomain Configuration

---

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [AWS Account Setup](#aws-account-setup)
3. [EC2 Instance Creation](#ec2-instance-creation)
4. [Domain & DNS Configuration](#domain--dns-configuration)
5. [Server Initial Setup](#server-initial-setup)
6. [Install Required Software](#install-required-software)
7. [Database Setup (RDS or EC2)](#database-setup)
8. [Application Deployment](#application-deployment)
9. [SSL Certificate Setup](#ssl-certificate-setup)
10. [Service Configuration](#service-configuration)
11. [Security & Firewall](#security--firewall)
12. [Testing & Verification](#testing--verification)
13. [Monitoring & Maintenance](#monitoring--maintenance)
14. [Troubleshooting](#troubleshooting)

---

## 🎯 Deployment Architecture

**Domain Structure:**
- Main Website: `https://trendoraventures.in`
- Admin Panel: `https://admin.trendoraventures.in`
- API Backend: `https://api.trendoraventures.in`

**Infrastructure:**
- EC2 Instance (Ubuntu 22.04 LTS)
- MySQL Database (RDS or EC2-hosted)
- Nginx (Reverse Proxy & Static File Server)
- Gunicorn (Python WSGI Server)
- Let's Encrypt SSL Certificates

---

## 1. Prerequisites

### Required Accounts & Access
- [ ] AWS Account with billing enabled
- [ ] Domain registered (trendoraventures.in)
- [ ] Credit card for AWS services
- [ ] SSH client installed (PuTTY for Windows, Terminal for Mac/Linux)

### Local Development Tools
- [ ] Git installed locally
- [ ] Node.js 18+ installed locally
- [ ] Python 3.9+ installed locally

### Estimated Costs (Monthly)
- EC2 t3.medium instance: ~$30-40/month
- RDS MySQL (optional): ~$15-30/month
- Data transfer: ~$5-10/month
- **Total: ~$50-80/month**

**Reference:** [AWS Pricing Calculator](https://calculator.aws.amazon.com/)

---

## 2. AWS Account Setup

### 2.1 Create AWS Account

1. Go to [AWS Console](https://aws.amazon.com/)
2. Click "Create an AWS Account"
3. Enter email, password, and account name
4. Provide contact information
5. Add payment method (credit/debit card)
6. Verify phone number
7. Choose "Basic Support" plan (free)

**Reference:** [AWS Account Creation Guide](https://aws.amazon.com/premiumsupport/knowledge-center/create-and-activate-aws-account/)

### 2.2 Enable MFA (Multi-Factor Authentication)

1. Sign in to AWS Console
2. Click your account name → Security Credentials
3. Under "Multi-factor authentication (MFA)", click "Assign MFA device"
4. Choose "Virtual MFA device"
5. Use Google Authenticator or Authy app
6. Scan QR code and enter two consecutive codes

**Reference:** [AWS MFA Setup](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_enable_virtual.html)

### 2.3 Create IAM User (Best Practice)

1. Go to IAM Console → Users → Add users
2. Username: `trendora-admin`
3. Enable "AWS Management Console access"
4. Set custom password
5. Attach policy: `AdministratorAccess`
6. Download credentials CSV
7. **Use this IAM user instead of root account**

**Reference:** [IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

---

## 3. EC2 Instance Creation

### 3.1 Launch EC2 Instance

**Step-by-Step:**

1. **Sign in to AWS Console**
   - Go to [EC2 Dashboard](https://console.aws.amazon.com/ec2/)
   - Select your preferred region (e.g., `ap-south-1` for Mumbai)

2. **Click "Launch Instance"**

3. **Configure Instance Details:**

   **Name and Tags:**
   ```
   Name: Trendora-Production-Server
   Environment: Production
   Application: Trendora-Ventures
   ```

   **Application and OS Images (AMI):**
   - Choose: **Ubuntu Server 22.04 LTS (HVM), SSD Volume Type**
   - Architecture: **64-bit (x86)**
   - AMI ID: `ami-0f5ee92e2d63afc18` (may vary by region)

   **Instance Type:**
   - Choose: **t3.medium** (2 vCPU, 4 GB RAM)
   - Alternative: **t3.small** (2 vCPU, 2 GB RAM) for lower cost
   - For production: **t3.medium** or higher recommended

   **Key Pair (login):**
   - Click "Create new key pair"
   - Key pair name: `trendora-production-key`
   - Key pair type: **RSA**
   - Private key file format: **`.pem`** (for Mac/Linux) or **`.ppk`** (for PuTTY/Windows)
   - Click "Create key pair" and **SAVE THE FILE SECURELY**
   - ⚠️ **IMPORTANT:** You cannot download this key again!

   **Network Settings:**
   - VPC: Default VPC (or create new)
   - Subnet: No preference (or choose specific availability zone)
   - Auto-assign public IP: **Enable**
   
   **Firewall (Security Groups):**
   - Create new security group
   - Security group name: `trendora-web-server-sg`
   - Description: `Security group for Trendora web server`
   
   **Inbound Rules:**
   | Type | Protocol | Port Range | Source | Description |
   |------|----------|------------|--------|-------------|
   | SSH | TCP | 22 | My IP | SSH access |
   | HTTP | TCP | 80 | 0.0.0.0/0 | HTTP traffic |
   | HTTPS | TCP | 443 | 0.0.0.0/0 | HTTPS traffic |
   | Custom TCP | TCP | 8000 | 127.0.0.1/32 | Gunicorn (internal) |

   **Configure Storage:**
   - Root volume: **30 GB** gp3 (General Purpose SSD)
   - Delete on termination: **Yes**
   - Encrypted: **Yes** (recommended)

4. **Advanced Details (Optional but Recommended):**
   - IAM instance profile: None (or create one for CloudWatch)
   - Monitoring: Enable detailed monitoring (additional cost)
   - Termination protection: **Enable** (prevents accidental deletion)

5. **Review and Launch:**
   - Review all settings
   - Click "Launch instance"
   - Wait for instance state to become "Running" (2-3 minutes)

**Reference:** [AWS EC2 Launch Instance Guide](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html)

### 3.2 Allocate Elastic IP (Static IP)


**Why?** EC2 instances get new IP addresses when stopped/started. Elastic IP provides a permanent IP.

**Steps:**

1. In EC2 Dashboard, go to **"Elastic IPs"** (left sidebar under Network & Security)
2. Click **"Allocate Elastic IP address"**
3. Network Border Group: Select your region
4. Click **"Allocate"**
5. Select the newly allocated IP
6. Click **"Actions" → "Associate Elastic IP address"**
7. Instance: Select your `Trendora-Production-Server`
8. Private IP: Leave as default
9. Click **"Associate"**

**Note Your Elastic IP:** (e.g., `13.232.45.67`)

**Reference:** [AWS Elastic IP Documentation](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html)

### 3.3 Connect to EC2 Instance

**For Mac/Linux:**

```bash
# Set correct permissions for key file
chmod 400 ~/Downloads/trendora-production-key.pem

# Connect via SSH (replace with your Elastic IP)
ssh -i ~/Downloads/trendora-production-key.pem ubuntu@13.232.45.67
```

**For Windows (using PuTTY):**

1. Download and install [PuTTY](https://www.putty.org/)
2. Convert `.pem` to `.ppk` using PuTTYgen:
   - Open PuTTYgen
   - Click "Load" and select your `.pem` file
   - Click "Save private key" (save as `.ppk`)
3. Open PuTTY:
   - Host Name: `ubuntu@13.232.45.67`
   - Port: `22`
   - Connection → SSH → Auth → Browse and select `.ppk` file
   - Click "Open"

**For Windows (using Windows Terminal/PowerShell):**

```powershell
# Connect via SSH
ssh -i C:\Users\YourName\Downloads\trendora-production-key.pem ubuntu@13.232.45.67
```

**Reference:** [Connect to Linux Instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AccessingInstancesLinux.html)

---

## 4. Domain & DNS Configuration

### 4.1 Configure DNS Records

You need to point your domain to the EC2 Elastic IP.

**Option A: Using Route 53 (AWS DNS Service)**

1. Go to [Route 53 Console](https://console.aws.amazon.com/route53/)
2. Click "Create hosted zone"
3. Domain name: `trendoraventures.in`
4. Type: Public hosted zone
5. Click "Create hosted zone"
6. Note the 4 nameservers (e.g., `ns-123.awsdns-12.com`)
7. Update nameservers at your domain registrar
8. Create A records:


**Create Records in Route 53:**

| Record Name | Type | Value | TTL |
|-------------|------|-------|-----|
| trendoraventures.in | A | 13.232.45.67 | 300 |
| www.trendoraventures.in | A | 13.232.45.67 | 300 |
| admin.trendoraventures.in | A | 13.232.45.67 | 300 |
| api.trendoraventures.in | A | 13.232.45.67 | 300 |

**Reference:** [Route 53 Getting Started](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/getting-started.html)

**Option B: Using Your Domain Registrar's DNS**

If you registered domain elsewhere (GoDaddy, Namecheap, etc.):

1. Login to your domain registrar
2. Go to DNS Management / DNS Settings
3. Add A records:

```
Type: A Record
Host: @
Value: 13.232.45.67
TTL: 300 (or Auto)

Type: A Record
Host: www
Value: 13.232.45.67
TTL: 300

Type: A Record
Host: admin
Value: 13.232.45.67
TTL: 300

Type: A Record
Host: api
Value: 13.232.45.67
TTL: 300
```

### 4.2 Verify DNS Propagation

**Wait 5-30 minutes, then test:**

```bash
# From your local machine
nslookup trendoraventures.in
nslookup admin.trendoraventures.in
nslookup api.trendoraventures.in

# Or use online tools
# https://dnschecker.org/
```

**Expected output:**
```
Server:  8.8.8.8
Address: 8.8.8.8#53

Non-authoritative answer:
Name:    trendoraventures.in
Address: 13.232.45.67
```

**Reference:** [DNS Propagation Checker](https://www.whatsmydns.net/)

---

## 5. Server Initial Setup

### 5.1 Update System Packages

```bash
# Update package list
sudo apt update

# Upgrade all packages
sudo apt upgrade -y

# Install essential tools
sudo apt install -y curl wget git build-essential software-properties-common \
    ufw fail2ban htop unzip vim nano
```

**Expected time:** 5-10 minutes

### 5.2 Configure Timezone

```bash
# Set timezone to IST (Indian Standard Time)
sudo timedatectl set-timezone Asia/Kolkata

# Verify
timedatectl
```

### 5.3 Create Application Directory

```bash
# Create directory structure
sudo mkdir -p /var/www/trendoraventures
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures

# Create logs directory
sudo mkdir -p /var/log/trendora
sudo chown -R ubuntu:ubuntu /var/log/trendora
```

---

## 6. Install Required Software

### 6.1 Install Python 3.10+

```bash
# Check Python version
python3 --version

# If Python 3.10+ not installed:
sudo apt install -y python3 python3-pip python3-venv python3-dev

# Verify
python3 --version  # Should show 3.10.x or higher
pip3 --version
```

**Reference:** [Python Installation Guide](https://www.python.org/downloads/)

### 6.2 Install Node.js 18 LTS

```bash
# Install Node.js 18.x LTS
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version   # Should show v18.x.x
npm --version    # Should show 9.x.x or higher
```

**Reference:** [NodeSource Node.js Binary Distributions](https://github.com/nodesource/distributions)

### 6.3 Install MySQL Server

```bash
# Install MySQL 8.0
sudo apt install -y mysql-server

# Start MySQL service
sudo systemctl start mysql
sudo systemctl enable mysql

# Secure MySQL installation
sudo mysql_secure_installation
```

**During mysql_secure_installation:**
```
VALIDATE PASSWORD COMPONENT: Y
Password validation policy: 2 (STRONG)
New root password: [Enter strong password]
Re-enter password: [Confirm password]
Remove anonymous users: Y
Disallow root login remotely: Y
Remove test database: Y
Reload privilege tables: Y
```

**⚠️ IMPORTANT:** Save your MySQL root password securely!

**Reference:** [MySQL Installation on Ubuntu](https://dev.mysql.com/doc/mysql-installation-excerpt/8.0/en/linux-installation-debian.html)


### 6.4 Install Nginx

```bash
# Install Nginx
sudo apt install -y nginx

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx

# Test - visit http://YOUR_ELASTIC_IP in browser
# You should see "Welcome to nginx!" page
```

**Reference:** [Nginx Installation Guide](https://nginx.org/en/docs/install.html)

### 6.5 Install Certbot (SSL Certificates)

```bash
# Install Certbot and Nginx plugin
sudo apt install -y certbot python3-certbot-nginx

# Verify installation
certbot --version
```

**Reference:** [Certbot Documentation](https://certbot.eff.org/instructions?ws=nginx&os=ubuntufocal)

---

## 7. Database Setup

### 7.1 Create MySQL Database and User

```bash
# Login to MySQL as root
sudo mysql -u root -p
# Enter the root password you set during mysql_secure_installation
```

**In MySQL prompt, execute:**

```sql
-- Create database
CREATE DATABASE trendoraventures_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user with strong password
CREATE USER 'trendora_user'@'localhost' IDENTIFIED BY 'Trendora?12345';

-- Grant all privileges
GRANT ALL PRIVILEGES ON trendoraventures_db.* TO 'trendora_user'@'localhost';

-- Flush privileges
FLUSH PRIVILEGES;

-- Verify database
SHOW DATABASES;

-- Verify user
SELECT User, Host FROM mysql.user WHERE User = 'trendora_user';

-- Exit MySQL
EXIT;
```

**⚠️ IMPORTANT:** Replace `Tr3nd0ra!Secur3#2024` with your own strong password!

### 7.2 Test Database Connection

```bash
# Test connection with new user
mysql -u trendora_user -p trendoraventures_db
# Enter password: Tr3nd0ra!Secur3#2024

# If successful, you'll see MySQL prompt
# Type EXIT; to exit
```

**Reference:** [MySQL User Management](https://dev.mysql.com/doc/refman/8.0/en/user-account-management.html)

---

## 8. Application Deployment

### 8.1 Clone or Upload Application Code

**Option A: Clone from Git Repository**

```bash
# Navigate to web directory
cd /var/www/trendoraventures

# Clone repository (replace with your actual repo URL)
git clone https://github.com/YOUR_USERNAME/trendoraventures.git .

# If private repository, you'll need to setup SSH key or use HTTPS with token
```

**Option B: Upload via SCP (from local machine)**

```bash
# From your local machine (Mac/Linux)
cd /path/to/your/trendoraventures/project
scp -i ~/Downloads/trendora-production-key.pem -r * ubuntu@13.232.45.67:/var/www/trendoraventures/

# For Windows (PowerShell)
scp -i C:\Users\YourName\Downloads\trendora-production-key.pem -r * ubuntu@13.232.45.67:/var/www/trendoraventures/
```

**Option C: Upload via SFTP (FileZilla)**

1. Download [FileZilla](https://filezilla-project.org/)
2. Edit → Settings → SFTP → Add key file (select your .pem file)
3. Connect:
   - Host: `sftp://13.232.45.67`
   - Username: `ubuntu`
   - Port: `22`
4. Upload all project files to `/var/www/trendoraventures/`

**Reference:** [FileZilla SFTP Guide](https://wiki.filezilla-project.org/Using)

### 8.2 Setup Python Backend

```bash
# Navigate to project directory
cd /var/www/trendoraventures

# Create Python virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Upgrade pip
pip install --upgrade pip

# Install backend dependencies
cd backend
pip install -r requirements.txt

# Install Gunicorn
pip install gunicorn

# Deactivate virtual environment
deactivate
```

**Expected time:** 3-5 minutes

### 8.3 Configure Backend Environment Variables

```bash
# Navigate to backend directory
cd /var/www/trendoraventures/backend

python3 -c "import secrets; print('SECRET_KEY=' + secrets.token_hex(32))"
python3 -c "import secrets; print('JWT_SECRET_KEY=' + secrets.token_hex(32))"

# Create production .env file
nano .env
```

**Add the following configuration:**

```bash
# Flask Configuration
FLASK_ENV=production
FLASK_DEBUG=False
SECRET_KEY=41962ab447ccacab4df981bbb96f41f59ead460f68e8d893ef9f9dba9d36f6af
JWT_SECRET_KEY=da37c6425c9400082c1897a5f85915c5f9c1af08509c3a8b8ff35edb361acfbd

# Database Configuration
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=trendoraventures_db
DB_USER=trendora_user
DB_PASSWORD=Trendora?12345
DB_CHARSET=utf8mb4

# Domain Configuration
MAIN_DOMAIN=trendoraventures.in
MAIN_URL=https://trendoraventures.in
ADMIN_DOMAIN=admin.trendoraventures.in
ADMIN_URL=https://admin.trendoraventures.in
API_DOMAIN=api.trendoraventures.in
API_URL=https://api.trendoraventures.in

# CORS Configuration
CORS_ORIGINS=https://trendoraventures.in,https://admin.trendoraventures.in
CORS_SUPPORTS_CREDENTIALS=True

# Upload Configuration
UPLOAD_FOLDER=uploads
UPLOAD_BASE_URL=https://api.trendoraventures.in/uploads
MAX_CONTENT_LENGTH=16777216
ALLOWED_EXTENSIONS=png,jpg,jpeg,gif,webp

# PayU Payment Gateway (if using)
PAYU_MERCHANT_KEY=tuEl2H
PAYU_SALT=gBW4bsLyOyaSIUmhRrvVsLqvT7JUjSJj
PAYU_MODE=production

# Logging
LOG_LEVEL=INFO
LOG_FILE=logs/trendora.log
```

**Generate secure keys:**

```bash
# Generate SECRET_KEY
python3 -c "import secrets; print(secrets.token_urlsafe(32))"

# Generate JWT_SECRET_KEY
python3 -c "import secrets; print(secrets.token_urlsafe(32))"
```

**Copy the generated keys and paste them in .env file**

**Save and exit:** Press `CTRL+X`, then `Y`, then `ENTER`


### 8.4 Initialize Database

```bash
# Activate virtual environment
cd /var/www/trendoraventures
source venv/bin/activate

# Navigate to backend
cd backend

# Initialize database tables
python3 init_db.py

# (Optional) Seed with sample data
python3 seed_data.py

# Deactivate
deactivate
```

**Expected output:**
```
Creating database tables...
✓ Database tables created successfully!
✓ Admin user created successfully!
  Email: admin@trendoraventures.in
  Password: admin@123
```

**⚠️ IMPORTANT:** Change admin password after first login!

### 8.5 Create Required Directories

```bash
# Create logs directory
mkdir -p /var/www/trendoraventures/backend/logs

# Create uploads directories
mkdir -p /var/www/trendoraventures/backend/uploads/products
mkdir -p /var/www/trendoraventures/backend/uploads/bulk_images

# Set proper permissions
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures
chmod -R 755 /var/www/trendoraventures
chmod -R 775 /var/www/trendoraventures/backend/uploads
chmod -R 775 /var/www/trendoraventures/backend/logs
```

### 8.6 Build Frontend Applications

**Option A: Build on Local Machine (Recommended)**

```bash
# On your LOCAL machine, navigate to project
cd /path/to/your/trendoraventures

# Install dependencies and build main website
npm install
npm run build

# The 'dist' folder will be created

# Upload dist folder to server
scp -i ~/Downloads/trendora-production-key.pem -r dist ubuntu@13.232.45.67:/var/www/trendoraventures/
```

**Option B: Build on EC2 Instance**

```bash
# On EC2 instance
cd /var/www/trendoraventures

# Install dependencies
npm install

# Build production bundle
npm run build

# Verify dist folder exists
ls -la dist/
```

**Expected time:** 2-5 minutes

**Note:** Building on EC2 requires sufficient memory. For t3.small instances, you may need to add swap space:

```bash
# Add 2GB swap (if needed)
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

---

## 9. SSL Certificate Setup

### 9.1 Stop Nginx Temporarily

```bash
sudo systemctl stop nginx
```

### 9.2 Obtain SSL Certificates

**⚠️ IMPORTANT:** Ensure DNS records are propagated before running these commands!

```bash
# Obtain certificate for main domain
sudo certbot certonly --standalone -d trendoraventures.in -d www.trendoraventures.in

# Obtain certificate for admin subdomain
sudo certbot certonly --standalone -d admin.trendoraventures.in

# Obtain certificate for API subdomain
sudo certbot certonly --standalone -d api.trendoraventures.in
```

**During certificate generation:**
- Enter email address: `your-email@example.com`
- Agree to terms of service: `Y`
- Share email with EFF: `N` (optional)

**Expected output:**
```
Successfully received certificate.
Certificate is saved at: /etc/letsencrypt/live/trendoraventures.in/fullchain.pem
Key is saved at: /etc/letsencrypt/live/trendoraventures.in/privkey.pem
This certificate expires on 2024-05-15.
```

### 9.3 Verify Certificates

```bash
# List all certificates
sudo certbot certificates

# Check certificate files
sudo ls -la /etc/letsencrypt/live/
```

### 9.4 Setup Auto-Renewal

```bash
# Test renewal process (dry run)
sudo certbot renew --dry-run

# Certbot automatically creates a systemd timer for renewal
# Verify it's active
sudo systemctl list-timers | grep certbot
```

**Reference:** [Let's Encrypt Documentation](https://letsencrypt.org/getting-started/)

---

## 10. Service Configuration

### 10.1 Configure Nginx

```bash
# Copy nginx configuration
sudo cp /var/www/trendoraventures/nginx.conf /etc/nginx/sites-available/trendoraventures.conf

# Create symbolic link
sudo ln -s /etc/nginx/sites-available/trendoraventures.conf /etc/nginx/sites-enabled/

# Remove default site
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t
```

**Expected output:**
```
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

**If configuration test passes:**

```bash
# Start Nginx
sudo systemctl start nginx

# Enable Nginx to start on boot
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx
```

**Reference:** [Nginx Configuration Guide](https://nginx.org/en/docs/beginners_guide.html)

### 10.2 Configure Gunicorn Systemd Service

```bash
# Copy service file
sudo cp /var/www/trendoraventures/trendora-api.service /etc/systemd/system/

# Reload systemd daemon
sudo systemctl daemon-reload

# Enable service to start on boot
sudo systemctl enable trendora-api

# Start the service
sudo systemctl start trendora-api

# Check status
sudo systemctl status trendora-api
```

**Expected output:**
```
● trendora-api.service - Trendora Ventures API Service
   Loaded: loaded (/etc/systemd/system/trendora-api.service; enabled)
   Active: active (running) since Thu 2024-02-05 10:30:15 IST; 5s ago
 Main PID: 12345 (gunicorn)
   Tasks: 5 (limit: 4915)
   Memory: 125.3M
   CGroup: /system.slice/trendora-api.service
           ├─12345 /var/www/trendoraventures/venv/bin/python3 /var/www/trendoraventures/venv/bin/gunicorn
           ├─12346 /var/www/trendoraventures/venv/bin/python3 /var/www/trendoraventures/venv/bin/gunicorn
           └─12347 /var/www/trendoraventures/venv/bin/python3 /var/www/trendoraventures/venv/bin/gunicorn
```

**If service fails to start, check logs:**

```bash
# View service logs
sudo journalctl -u trendora-api -n 50 --no-pager

# View Gunicorn error logs
sudo tail -f /var/www/trendoraventures/backend/logs/gunicorn-error.log
```

**Reference:** [Systemd Service Management](https://www.freedesktop.org/software/systemd/man/systemctl.html)


---

## 11. Security & Firewall

### 11.1 Configure UFW Firewall

```bash
# Check UFW status
sudo ufw status

# Allow SSH (IMPORTANT: Do this first!)
sudo ufw allow 22/tcp

# Allow HTTP
sudo ufw allow 80/tcp

# Allow HTTPS
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable

# Verify rules
sudo ufw status verbose
```

**Expected output:**
```
Status: active

To                         Action      From
--                         ------      ----
22/tcp                     ALLOW       Anywhere
80/tcp                     ALLOW       Anywhere
443/tcp                    ALLOW       Anywhere
```

**Reference:** [UFW Firewall Guide](https://help.ubuntu.com/community/UFW)

### 11.2 Configure AWS Security Group

**In AWS Console:**

1. Go to EC2 → Security Groups
2. Select `trendora-web-server-sg`
3. Edit Inbound Rules:

| Type | Protocol | Port | Source | Description |
|------|----------|------|--------|-------------|
| SSH | TCP | 22 | My IP | SSH from your IP only |
| HTTP | TCP | 80 | 0.0.0.0/0, ::/0 | HTTP from anywhere |
| HTTPS | TCP | 443 | 0.0.0.0/0, ::/0 | HTTPS from anywhere |

4. **Remove** any rule allowing port 8000 from 0.0.0.0/0 (Gunicorn should only be accessible internally)

**Reference:** [AWS Security Groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security-groups.html)

### 11.3 Install and Configure Fail2Ban

```bash
# Install Fail2Ban
sudo apt install -y fail2ban

# Create local configuration
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local

# Edit configuration
sudo nano /etc/fail2ban/jail.local
```

**Find and update these settings:**

```ini
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 5

[sshd]
enabled = true
port = 22
logpath = /var/log/auth.log
```

**Save and exit, then restart:**

```bash
# Start and enable Fail2Ban
sudo systemctl start fail2ban
sudo systemctl enable fail2ban

# Check status
sudo systemctl status fail2ban

# View banned IPs
sudo fail2ban-client status sshd
```

**Reference:** [Fail2Ban Documentation](https://www.fail2ban.org/wiki/index.php/Main_Page)

### 11.4 Disable Root Login via SSH

```bash
# Edit SSH configuration
sudo nano /etc/ssh/sshd_config
```

**Find and change:**

```
PermitRootLogin no
PasswordAuthentication no
```

**Save and restart SSH:**

```bash
sudo systemctl restart sshd
```

---

## 12. Testing & Verification

### 12.1 Test API Endpoint

```bash
# Test from server
curl http://localhost:8000/api/health

# Test from internet
curl https://api.trendoraventures.in/api/health
```

**Expected response:**
```json
{"status":"ok","message":"Trendora Ventures API is running"}
```

### 12.2 Test Main Website

**Open in browser:**
```
https://trendoraventures.in
```

**Verify:**
- [ ] Website loads without SSL errors
- [ ] Images load correctly
- [ ] Navigation works
- [ ] Products display properly
- [ ] Cart functionality works

### 12.3 Test Admin Panel

**Open in browser:**
```
https://admin.trendoraventures.in/admin/login
```

**Login credentials:**
- Email: `admin@trendoraventures.in`
- Password: `admin@123`

**Verify:**
- [ ] Login works
- [ ] Dashboard displays
- [ ] Can view products
- [ ] Can upload images
- [ ] Can create/edit products

**⚠️ IMPORTANT:** Change admin password immediately!

### 12.4 Test SSL Certificates

**Check SSL rating:**
- Visit: [SSL Labs](https://www.ssllabs.com/ssltest/)
- Enter: `trendoraventures.in`
- Wait for analysis
- Target: A or A+ rating

### 12.5 Test File Uploads

1. Login to admin panel
2. Go to Products → Add Product
3. Upload a product image
4. Save product
5. View product on main website
6. Verify image displays correctly

### 12.6 Performance Testing

```bash
# Test response time
curl -w "@-" -o /dev/null -s https://api.trendoraventures.in/api/health <<'EOF'
    time_namelookup:  %{time_namelookup}\n
       time_connect:  %{time_connect}\n
    time_appconnect:  %{time_appconnect}\n
      time_redirect:  %{time_redirect}\n
   time_starttransfer:  %{time_starttransfer}\n
                     ----------\n
         time_total:  %{time_total}\n
EOF
```

**Reference:** [GTmetrix Performance Testing](https://gtmetrix.com/)

---

## 13. Monitoring & Maintenance

### 13.1 View Application Logs

```bash
# Backend API logs
sudo tail -f /var/www/trendoraventures/backend/logs/gunicorn-error.log
sudo tail -f /var/www/trendoraventures/backend/logs/gunicorn-access.log

# Nginx access logs
sudo tail -f /var/log/nginx/api.trendoraventures.in.access.log
sudo tail -f /var/log/nginx/trendoraventures.in.access.log

# Nginx error logs
sudo tail -f /var/log/nginx/api.trendoraventures.in.error.log

# System logs for API service
sudo journalctl -u trendora-api -f

# MySQL logs
sudo tail -f /var/log/mysql/error.log
```

### 13.2 Monitor System Resources

```bash
# Install monitoring tools
sudo apt install -y htop iotop nethogs

# Monitor CPU and memory
htop

# Monitor disk usage
df -h

# Monitor disk I/O
sudo iotop

# Monitor network usage
sudo nethogs

# Check service status
sudo systemctl status trendora-api nginx mysql
```

### 13.3 Setup CloudWatch Monitoring (Optional)

**Install CloudWatch Agent:**

```bash
# Download CloudWatch agent
wget https://s3.amazonaws.com/amazoncloudwatch-agent/ubuntu/amd64/latest/amazon-cloudwatch-agent.deb

# Install
sudo dpkg -i amazon-cloudwatch-agent.deb

# Configure (follow prompts)
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-config-wizard
```

**Reference:** [CloudWatch Agent Installation](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/install-CloudWatch-Agent-on-EC2-Instance.html)

### 13.4 Database Backup Script

```bash
# Create backup directory
sudo mkdir -p /var/backups/trendora

# Create backup script
sudo nano /usr/local/bin/backup-trendora-db.sh
```

**Add this content:**

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/trendora"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="trendoraventures_db"
DB_USER="trendora_user"
DB_PASS="Tr3nd0ra!Secur3#2024"

# Create backup
mysqldump -u $DB_USER -p$DB_PASS $DB_NAME | gzip > $BACKUP_DIR/trendora_$DATE.sql.gz

# Keep only last 7 days of backups
find $BACKUP_DIR -name "trendora_*.sql.gz" -mtime +7 -delete

# Upload to S3 (optional)
# aws s3 cp $BACKUP_DIR/trendora_$DATE.sql.gz s3://your-backup-bucket/

echo "Backup completed: trendora_$DATE.sql.gz"
```

**Make executable and schedule:**

```bash
# Make executable
sudo chmod +x /usr/local/bin/backup-trendora-db.sh

# Test backup
sudo /usr/local/bin/backup-trendora-db.sh

# Add to crontab (daily at 2 AM)
sudo crontab -e

# Add this line:
0 2 * * * /usr/local/bin/backup-trendora-db.sh >> /var/log/trendora/backup.log 2>&1
```

### 13.5 Restore from Backup

```bash
# List backups
ls -lh /var/backups/trendora/

# Restore from backup
gunzip < /var/backups/trendora/trendora_20240205_020000.sql.gz | mysql -u trendora_user -p trendoraventures_db
```


---

## 14. Troubleshooting

### 14.1 API Returns 502 Bad Gateway

**Symptoms:** Nginx shows 502 error when accessing API

**Solutions:**

```bash
# Check if Gunicorn is running
sudo systemctl status trendora-api

# If not running, start it
sudo systemctl start trendora-api

# Check Gunicorn logs
sudo tail -50 /var/www/trendoraventures/backend/logs/gunicorn-error.log

# Check if port 8000 is listening
sudo netstat -tlnp | grep 8000

# Restart service
sudo systemctl restart trendora-api

# Check Nginx error logs
sudo tail -50 /var/log/nginx/api.trendoraventures.in.error.log
```

### 14.2 Database Connection Failed

**Symptoms:** API returns database connection errors

**Solutions:**

```bash
# Check MySQL is running
sudo systemctl status mysql

# Test database connection
mysql -u trendora_user -p trendoraventures_db

# Check database credentials in .env
cat /var/www/trendoraventures/backend/.env | grep DB_

# Restart MySQL
sudo systemctl restart mysql

# Check MySQL error logs
sudo tail -50 /var/log/mysql/error.log
```

### 14.3 Images Not Loading

**Symptoms:** Product images return 404 errors

**Solutions:**

```bash
# Check uploads directory exists
ls -la /var/www/trendoraventures/backend/uploads/products/

# Check permissions
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures/backend/uploads/
sudo chmod -R 775 /var/www/trendoraventures/backend/uploads/

# Check Nginx configuration for uploads location
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Test direct access
curl -I https://api.trendoraventures.in/uploads/products/test.jpg
```

### 14.4 SSL Certificate Errors

**Symptoms:** Browser shows "Not Secure" or certificate errors

**Solutions:**

```bash
# Check certificate status
sudo certbot certificates

# Renew certificates
sudo certbot renew

# Check certificate files exist
sudo ls -la /etc/letsencrypt/live/trendoraventures.in/

# Test Nginx configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### 14.5 High Memory Usage

**Symptoms:** Server becomes slow or unresponsive

**Solutions:**

```bash
# Check memory usage
free -h

# Check which processes use most memory
ps aux --sort=-%mem | head -10

# Reduce Gunicorn workers (edit service file)
sudo nano /etc/systemd/system/trendora-api.service
# Change --workers 4 to --workers 2

# Reload and restart
sudo systemctl daemon-reload
sudo systemctl restart trendora-api

# Add swap space if needed (see section 8.6)
```

### 14.6 Website Not Loading

**Symptoms:** Website shows blank page or errors

**Solutions:**

```bash
# Check if dist folder exists
ls -la /var/www/trendoraventures/dist/

# Check Nginx is serving correct directory
sudo nginx -t

# Check Nginx error logs
sudo tail -50 /var/log/nginx/trendoraventures.in.error.log

# Rebuild frontend
cd /var/www/trendoraventures
npm run build

# Restart Nginx
sudo systemctl restart nginx
```

### 14.7 DNS Not Resolving

**Symptoms:** Domain doesn't point to server

**Solutions:**

```bash
# Check DNS from server
nslookup trendoraventures.in

# Check DNS from external tool
# Visit: https://dnschecker.org/

# Verify A records in Route 53 or domain registrar
# Ensure they point to your Elastic IP

# Wait for DNS propagation (can take up to 48 hours)
```

### 14.8 Service Won't Start After Reboot

**Symptoms:** Services not running after server restart

**Solutions:**

```bash
# Check if services are enabled
sudo systemctl is-enabled trendora-api
sudo systemctl is-enabled nginx
sudo systemctl is-enabled mysql

# Enable services
sudo systemctl enable trendora-api
sudo systemctl enable nginx
sudo systemctl enable mysql

# Start services
sudo systemctl start trendora-api nginx mysql

# Check status
sudo systemctl status trendora-api nginx mysql
```

---

## 15. Updating Application

### 15.1 Update Backend Code

```bash
# Navigate to project
cd /var/www/trendoraventures

# Pull latest code (if using Git)
git pull origin main

# Activate virtual environment
source venv/bin/activate

# Update dependencies
cd backend
pip install -r requirements.txt

# Run database migrations (if any)
python3 migrate_script.py

# Deactivate
deactivate

# Restart API service
sudo systemctl restart trendora-api

# Check status
sudo systemctl status trendora-api
```

### 15.2 Update Frontend Code

```bash
# On local machine, build new version
cd /path/to/trendoraventures
npm run build

# Upload to server
scp -i ~/Downloads/trendora-production-key.pem -r dist/* ubuntu@13.232.45.67:/var/www/trendoraventures/dist/

# On server, reload Nginx
sudo systemctl reload nginx
```

### 15.3 Zero-Downtime Deployment (Advanced)

```bash
# Use Gunicorn's graceful reload
sudo systemctl reload trendora-api

# Or send HUP signal
sudo kill -HUP $(cat /var/run/trendora-api.pid)
```

---

## 16. Cost Optimization

### 16.1 Use Reserved Instances

- Save up to 72% by committing to 1 or 3 years
- Go to EC2 → Reserved Instances → Purchase Reserved Instances

**Reference:** [AWS Reserved Instances](https://aws.amazon.com/ec2/pricing/reserved-instances/)

### 16.2 Setup Auto-Scaling (Optional)

For high-traffic scenarios, setup auto-scaling:

1. Create AMI from your instance
2. Create Launch Template
3. Create Auto Scaling Group
4. Setup Application Load Balancer

**Reference:** [AWS Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html)

### 16.3 Use CloudFront CDN

- Reduce bandwidth costs
- Improve global performance
- Cache static assets

**Reference:** [AWS CloudFront](https://aws.amazon.com/cloudfront/)

### 16.4 Enable S3 for File Storage

Instead of storing uploads on EC2:

```bash
# Install boto3
pip install boto3

# Configure S3 bucket for uploads
# Update backend code to use S3
```

**Reference:** [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)

---

## 17. Security Best Practices

### 17.1 Regular Security Updates

```bash
# Setup automatic security updates
sudo apt install -y unattended-upgrades

# Configure
sudo dpkg-reconfigure -plow unattended-upgrades

# Check status
sudo systemctl status unattended-upgrades
```

### 17.2 Enable AWS CloudTrail

- Track all API calls
- Monitor account activity
- Detect security issues

**Reference:** [AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)

### 17.3 Setup AWS WAF (Web Application Firewall)

- Protect against common web exploits
- Block malicious traffic
- Rate limiting

**Reference:** [AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html)

### 17.4 Regular Backups

- Database: Daily automated backups
- Files: Weekly S3 sync
- AMI: Monthly snapshots

```bash
# Create EC2 snapshot
aws ec2 create-snapshot --volume-id vol-xxxxx --description "Monthly backup"
```

---

## 18. Post-Deployment Checklist

### Essential Tasks

- [ ] Change default admin password
- [ ] Setup database backups
- [ ] Configure monitoring alerts
- [ ] Test all functionality
- [ ] Setup error tracking (Sentry, etc.)
- [ ] Configure email notifications
- [ ] Test payment gateway (if applicable)
- [ ] Setup Google Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Test mobile responsiveness
- [ ] Run security audit
- [ ] Document custom configurations
- [ ] Setup staging environment
- [ ] Create disaster recovery plan

### Performance Optimization

- [ ] Enable Gzip compression (already in nginx.conf)
- [ ] Setup CDN for static assets
- [ ] Optimize database queries
- [ ] Enable Redis caching (optional)
- [ ] Minify CSS/JS (done by Vite build)
- [ ] Optimize images
- [ ] Setup database indexing

### Monitoring Setup

- [ ] Setup uptime monitoring (UptimeRobot, Pingdom)
- [ ] Configure CloudWatch alarms
- [ ] Setup log aggregation
- [ ] Enable error tracking
- [ ] Monitor disk space
- [ ] Monitor SSL expiry
- [ ] Track API response times

---

## 19. Useful Commands Reference

### Service Management

```bash
# Restart all services
sudo systemctl restart trendora-api nginx mysql

# Check all service status
sudo systemctl status trendora-api nginx mysql

# View service logs
sudo journalctl -u trendora-api -f
```

### Log Management

```bash
# View last 100 lines of API logs
sudo tail -100 /var/www/trendoraventures/backend/logs/gunicorn-error.log

# Search for errors in logs
sudo grep -i error /var/log/nginx/api.trendoraventures.in.error.log

# Clear old logs (be careful!)
sudo truncate -s 0 /var/log/nginx/*.log
```

### Database Management

```bash
# Backup database
mysqldump -u trendora_user -p trendoraventures_db > backup.sql

# Restore database
mysql -u trendora_user -p trendoraventures_db < backup.sql

# Check database size
mysql -u trendora_user -p -e "SELECT table_schema AS 'Database', ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'Size (MB)' FROM information_schema.tables WHERE table_schema = 'trendoraventures_db';"
```

### System Maintenance

```bash
# Check disk space
df -h

# Check memory usage
free -h

# Check running processes
ps aux | grep gunicorn

# Check open ports
sudo netstat -tlnp

# Check system load
uptime
```

---

## 20. Support Resources

### AWS Documentation
- [EC2 User Guide](https://docs.aws.amazon.com/ec2/)
- [Route 53 Documentation](https://docs.aws.amazon.com/route53/)
- [AWS Support](https://aws.amazon.com/support/)

### Application Stack
- [Flask Documentation](https://flask.palletsprojects.com/)
- [Gunicorn Documentation](https://docs.gunicorn.org/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [React Documentation](https://react.dev/)

### Security & SSL
- [Let's Encrypt Documentation](https://letsencrypt.org/docs/)
- [SSL Labs Testing](https://www.ssllabs.com/ssltest/)
- [OWASP Security Guide](https://owasp.org/)

### Monitoring Tools
- [UptimeRobot](https://uptimerobot.com/)
- [Pingdom](https://www.pingdom.com/)
- [New Relic](https://newrelic.com/)
- [Datadog](https://www.datadoghq.com/)

---

## 🎉 Congratulations!

Your Trendora Ventures application is now successfully deployed on AWS EC2!

**Your live URLs:**
- Main Website: https://trendoraventures.in
- Admin Panel: https://admin.trendoraventures.in
- API Backend: https://api.trendoraventures.in

**Next Steps:**
1. Change default admin password immediately
2. Test all functionality thoroughly
3. Setup monitoring and alerts
4. Configure regular backups
5. Optimize performance
6. Plan for scaling

---

**Document Version:** 1.0  
**Last Updated:** February 5, 2026  
**Maintained By:** Trendora Ventures Team

**Need Help?** Refer to the troubleshooting section or AWS documentation links above.
