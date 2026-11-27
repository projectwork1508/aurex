# AWS EC2 Troubleshooting Guide - Trendora Ventures
## Common Issues and Solutions

---

## Table of Contents
1. [Connection Issues](#connection-issues)
2. [SSL Certificate Issues](#ssl-certificate-issues)
3. [Service Issues](#service-issues)
4. [Database Issues](#database-issues)
5. [File Upload Issues](#file-upload-issues)
6. [Performance Issues](#performance-issues)
7. [DNS Issues](#dns-issues)
8. [Security Issues](#security-issues)

---

## 1. Connection Issues

### Issue 1.1: Cannot SSH to EC2 Instance

**Symptoms:**
```
ssh: connect to host 13.232.45.67 port 22: Connection refused
```

**Possible Causes & Solutions:**

**A. Security Group not configured**
```bash
# Check AWS Console → EC2 → Security Groups
# Ensure port 22 is allowed from your IP
# Add rule: Type=SSH, Port=22, Source=My IP
```

**B. Wrong key file**
```bash
# Verify you're using the correct .pem file
# Check permissions
chmod 400 trendora-production-key.pem

# Try with verbose mode to see error
ssh -v -i trendora-production-key.pem ubuntu@13.232.45.67
```

**C. Instance not running**
```bash
# Check AWS Console → EC2 → Instances
# Ensure instance state is "running"
# If stopped, select instance → Actions → Start instance
```

**D. Wrong username**
```bash
# For Ubuntu AMI, username is 'ubuntu', not 'ec2-user' or 'root'
ssh -i key.pem ubuntu@IP  # Correct
ssh -i key.pem ec2-user@IP  # Wrong for Ubuntu
```

**Reference:** [AWS SSH Connection Troubleshooting](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html)

---

### Issue 1.2: Website Not Loading (Timeout)

**Symptoms:**
- Browser shows "This site can't be reached"
- Connection timeout error

**Solutions:**

**A. Check Security Group**
```bash
# AWS Console → EC2 → Security Groups
# Ensure ports 80 and 443 are open to 0.0.0.0/0
```

**B. Check Nginx is running**
```bash
sudo systemctl status nginx

# If not running
sudo systemctl start nginx
```

**C. Check UFW firewall**
```bash
sudo ufw status

# If ports not allowed
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

**D. Check DNS resolution**
```bash
nslookup trendoraventures.in
# Should return your Elastic IP
```

---

## 2. SSL Certificate Issues

### Issue 2.1: SSL Certificate Not Valid

**Symptoms:**
- Browser shows "Your connection is not private"
- NET::ERR_CERT_AUTHORITY_INVALID

**Solutions:**

**A. Certificate not obtained**
```bash
# Check if certificates exist
sudo ls -la /etc/letsencrypt/live/

# If missing, obtain certificates
sudo systemctl stop nginx
sudo certbot certonly --standalone -d trendoraventures.in -d www.trendoraventures.in
sudo certbot certonly --standalone -d admin.trendoraventures.in
sudo certbot certonly --standalone -d api.trendoraventures.in
sudo systemctl start nginx
```

**B. DNS not propagated**
```bash
# Verify DNS points to your server
nslookup trendoraventures.in

# Wait for DNS propagation (up to 48 hours)
# Use: https://dnschecker.org/
```

**C. Nginx configuration incorrect**
```bash
# Test Nginx configuration
sudo nginx -t

# Check certificate paths in nginx.conf
sudo nano /etc/nginx/sites-available/trendoraventures.conf

# Ensure paths match:
ssl_certificate /etc/letsencrypt/live/trendoraventures.in/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/trendoraventures.in/privkey.pem;

# Reload Nginx
sudo systemctl reload nginx
```

**Reference:** [Let's Encrypt Troubleshooting](https://letsencrypt.org/docs/faq/)

---

### Issue 2.2: SSL Certificate Expired

**Symptoms:**
- Browser shows "Certificate expired"
- NET::ERR_CERT_DATE_INVALID

**Solutions:**

```bash
# Check certificate expiry
sudo certbot certificates

# Renew certificates
sudo certbot renew

# If renewal fails, force renew
sudo certbot renew --force-renewal

# Reload Nginx
sudo systemctl reload nginx

# Verify auto-renewal is working
sudo systemctl list-timers | grep certbot
```

---

## 3. Service Issues

### Issue 3.1: API Returns 502 Bad Gateway

**Symptoms:**
- API requests return 502 error
- Nginx error: "connect() failed (111: Connection refused)"

**Solutions:**

**A. Gunicorn not running**
```bash
# Check service status
sudo systemctl status trendora-api

# If inactive/failed, check logs
sudo journalctl -u trendora-api -n 50

# Common errors and fixes:

# Error: ModuleNotFoundError
# Fix: Install missing dependencies
source /var/www/trendoraventures/venv/bin/activate
pip install -r /var/www/trendoraventures/backend/requirements.txt
deactivate

# Error: Permission denied
# Fix: Check file permissions
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures
chmod -R 755 /var/www/trendoraventures

# Error: Port already in use
# Fix: Kill process using port 8000
sudo lsof -ti:8000 | xargs sudo kill -9

# Restart service
sudo systemctl restart trendora-api
```

**B. Virtual environment issues**
```bash
# Verify virtual environment path in service file
sudo nano /etc/systemd/system/trendora-api.service

# Ensure path is correct:
ExecStart=/var/www/trendoraventures/venv/bin/gunicorn ...

# Reload and restart
sudo systemctl daemon-reload
sudo systemctl restart trendora-api
```

**C. Application errors**
```bash
# Check Gunicorn error logs
sudo tail -100 /var/www/trendoraventures/backend/logs/gunicorn-error.log

# Check for Python errors
# Fix syntax errors, import errors, etc.
```

---

### Issue 3.2: Service Won't Start After Reboot

**Symptoms:**
- After server restart, services are not running
- Website and API not accessible

**Solutions:**

```bash
# Check if services are enabled
sudo systemctl is-enabled trendora-api
sudo systemctl is-enabled nginx
sudo systemctl is-enabled mysql

# If not enabled, enable them
sudo systemctl enable trendora-api
sudo systemctl enable nginx
sudo systemctl enable mysql

# Start services
sudo systemctl start trendora-api nginx mysql

# Verify status
sudo systemctl status trendora-api nginx mysql
```

---

## 4. Database Issues

### Issue 4.1: Database Connection Failed

**Symptoms:**
- API returns "Database connection error"
- Error: "Can't connect to MySQL server"

**Solutions:**

**A. MySQL not running**
```bash
# Check MySQL status
sudo systemctl status mysql

# If not running
sudo systemctl start mysql

# Check MySQL error log
sudo tail -50 /var/log/mysql/error.log
```

**B. Wrong credentials**
```bash
# Test database connection
mysql -u trendora_user -p trendoraventures_db

# If fails, check .env file
cat /var/www/trendoraventures/backend/.env | grep DB_

# Verify credentials match MySQL user
sudo mysql -u root -p
```

```sql
SELECT User, Host FROM mysql.user WHERE User = 'trendora_user';
SHOW GRANTS FOR 'trendora_user'@'localhost';
EXIT;
```

**C. Database doesn't exist**
```bash
sudo mysql -u root -p
```

```sql
SHOW DATABASES;
-- If trendoraventures_db missing, create it
CREATE DATABASE trendoraventures_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON trendoraventures_db.* TO 'trendora_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

```bash
# Re-initialize database
cd /var/www/trendoraventures
source venv/bin/activate
cd backend
python3 init_db.py
deactivate
```

---

### Issue 4.2: Database Tables Missing

**Symptoms:**
- API returns "Table doesn't exist"
- Error: "Table 'trendoraventures_db.products' doesn't exist"

**Solutions:**

```bash
# Re-run database initialization
cd /var/www/trendoraventures
source venv/bin/activate
cd backend
python3 init_db.py
deactivate

# Restart API service
sudo systemctl restart trendora-api
```

---

## 5. File Upload Issues

### Issue 5.1: Images Not Loading (404 Error)

**Symptoms:**
- Product images return 404
- URL: https://api.trendoraventures.in/uploads/products/image.jpg

**Solutions:**

**A. Upload directory doesn't exist**
```bash
# Create directories
mkdir -p /var/www/trendoraventures/backend/uploads/products
mkdir -p /var/www/trendoraventures/backend/uploads/bulk_images

# Set permissions
sudo chown -R ubuntu:ubuntu /var/www/trendoraventures/backend/uploads
chmod -R 775 /var/www/trendoraventures/backend/uploads
```

**B. Nginx configuration issue**
```bash
# Check Nginx config for uploads location
sudo nano /etc/nginx/sites-available/trendoraventures.conf

# Ensure this block exists:
location /uploads/ {
    alias /var/www/trendoraventures/backend/uploads/;
    expires 30d;
    add_header Cache-Control "public, immutable";
}

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
```

**C. File doesn't exist**
```bash
# Check if file exists
ls -la /var/www/trendoraventures/backend/uploads/products/

# If missing, re-upload through admin panel
```

---

### Issue 5.2: Cannot Upload Files (413 Error)

**Symptoms:**
- Upload fails with "413 Request Entity Too Large"

**Solutions:**

```bash
# Increase Nginx upload limit
sudo nano /etc/nginx/sites-available/trendoraventures.conf

# Add or update:
client_max_body_size 16M;

# Test and reload
sudo nginx -t
sudo systemctl reload nginx

# Also check Flask config
nano /var/www/trendoraventures/backend/.env

# Ensure:
MAX_CONTENT_LENGTH=16777216  # 16MB in bytes

# Restart API
sudo systemctl restart trendora-api
```

---

## 6. Performance Issues

### Issue 6.1: High Memory Usage

**Symptoms:**
- Server becomes slow
- Out of memory errors

**Solutions:**

**A. Check memory usage**
```bash
free -h
htop

# Check which processes use most memory
ps aux --sort=-%mem | head -10
```

**B. Reduce Gunicorn workers**
```bash
# Edit service file
sudo nano /etc/systemd/system/trendora-api.service

# Change from:
--workers 4

# To:
--workers 2

# Reload and restart
sudo systemctl daemon-reload
sudo systemctl restart trendora-api
```

**C. Add swap space**
```bash
# Create 2GB swap file
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile

# Make permanent
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# Verify
free -h
```

**D. Upgrade instance type**
```bash
# AWS Console → EC2 → Instances
# Select instance → Actions → Instance Settings → Change Instance Type
# Choose t3.medium or larger
# Stop instance → Change type → Start instance
```

---

### Issue 6.2: Slow API Response

**Symptoms:**
- API requests take >2 seconds
- Website feels sluggish

**Solutions:**

**A. Check database queries**
```bash
# Enable MySQL slow query log
sudo nano /etc/mysql/mysql.conf.d/mysqld.cnf

# Add:
slow_query_log = 1
slow_query_log_file = /var/log/mysql/slow-query.log
long_query_time = 1

# Restart MySQL
sudo systemctl restart mysql

# Monitor slow queries
sudo tail -f /var/log/mysql/slow-query.log
```

**B. Add database indexes**
```bash
sudo mysql -u root -p trendoraventures_db
```

```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_products_section ON products(section_id);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
EXIT;
```

**C. Enable caching (Redis - Optional)**
```bash
# Install Redis
sudo apt install -y redis-server

# Install Python Redis client
source /var/www/trendoraventures/venv/bin/activate
pip install redis flask-caching
deactivate

# Configure caching in Flask app
# (Requires code changes)
```

---

## 7. DNS Issues

### Issue 7.1: Domain Not Resolving

**Symptoms:**
- nslookup returns "server can't find"
- Domain doesn't point to server

**Solutions:**

**A. Check DNS records**
```bash
# Verify A records exist
nslookup trendoraventures.in
nslookup admin.trendoraventures.in
nslookup api.trendoraventures.in

# Use online tool
# https://dnschecker.org/
```

**B. Wait for propagation**
```bash
# DNS changes can take 1-48 hours
# Check TTL value (lower = faster propagation)
# Typical TTL: 300 seconds (5 minutes)
```

**C. Verify nameservers**
```bash
# Check which nameservers are authoritative
dig trendoraventures.in NS

# Ensure they match your DNS provider
```

**D. Clear local DNS cache**
```bash
# Windows
ipconfig /flushdns

# Mac
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

# Linux
sudo systemd-resolve --flush-caches
```

---

## 8. Security Issues

### Issue 8.1: Fail2Ban Not Banning IPs

**Symptoms:**
- Brute force attacks continue
- IPs not being banned

**Solutions:**

```bash
# Check Fail2Ban status
sudo systemctl status fail2ban

# Check SSH jail status
sudo fail2ban-client status sshd

# View banned IPs
sudo fail2ban-client status sshd

# Check Fail2Ban log
sudo tail -50 /var/log/fail2ban.log

# Manually ban an IP
sudo fail2ban-client set sshd banip 1.2.3.4

# Unban an IP
sudo fail2ban-client set sshd unbanip 1.2.3.4

# Restart Fail2Ban
sudo systemctl restart fail2ban
```

---

### Issue 8.2: Unauthorized Access Attempts

**Symptoms:**
- Suspicious login attempts in logs
- Unknown IPs accessing admin panel

**Solutions:**

**A. Review access logs**
```bash
# Check Nginx access logs
sudo tail -100 /var/log/nginx/admin.trendoraventures.in.access.log

# Look for suspicious patterns
sudo grep "POST /api/auth/login" /var/log/nginx/api.trendoraventures.in.access.log

# Check SSH auth log
sudo tail -100 /var/log/auth.log
```

**B. Restrict admin access by IP (if needed)**
```bash
# Edit Nginx config
sudo nano /etc/nginx/sites-available/trendoraventures.conf

# Add to admin server block:
location / {
    allow YOUR_IP_ADDRESS;
    deny all;
    try_files $uri $uri/ /index.html;
}

# Reload Nginx
sudo systemctl reload nginx
```

**C. Enable rate limiting**
```bash
# Edit Nginx config
sudo nano /etc/nginx/sites-available/trendoraventures.conf

# Add before server blocks:
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;

# Add to API location:
location /api/ {
    limit_req zone=api_limit burst=20 nodelay;
    proxy_pass http://127.0.0.1:8000;
}

# Reload Nginx
sudo systemctl reload nginx
```

---

## Emergency Recovery Procedures

### Complete Service Restart

```bash
# Stop all services
sudo systemctl stop trendora-api nginx mysql

# Wait 5 seconds
sleep 5

# Start MySQL first
sudo systemctl start mysql

# Wait for MySQL to be ready
sleep 3

# Start Nginx and API
sudo systemctl start nginx trendora-api

# Check status
sudo systemctl status trendora-api nginx mysql
```

### Restore from Backup

```bash
# Stop API service
sudo systemctl stop trendora-api

# Restore database
gunzip < /var/backups/trendora/trendora_YYYYMMDD_HHMMSS.sql.gz | mysql -u trendora_user -p trendoraventures_db

# Start API service
sudo systemctl start trendora-api

# Verify
curl https://api.trendoraventures.in/api/health
```

### Rebuild Application

```bash
# Backup current state
sudo cp -r /var/www/trendoraventures /var/www/trendoraventures.backup

# Pull latest code
cd /var/www/trendoraventures
git pull

# Reinstall dependencies
source venv/bin/activate
cd backend
pip install -r requirements.txt
deactivate

# Rebuild frontend
npm install
npm run build

# Restart services
sudo systemctl restart trendora-api nginx
```

---

## Useful Diagnostic Commands

### System Health Check

```bash
# CPU and memory
htop

# Disk space
df -h

# Disk I/O
sudo iotop

# Network connections
sudo netstat -tlnp

# Check all services
sudo systemctl status trendora-api nginx mysql

# System load
uptime

# Recent errors
sudo journalctl -p err -n 50
```

### Application Health Check

```bash
# Test API
curl https://api.trendoraventures.in/api/health

# Test database connection
mysql -u trendora_user -p -e "SELECT 1"

# Check Gunicorn workers
ps aux | grep gunicorn

# Check Nginx processes
ps aux | grep nginx

# Test Nginx config
sudo nginx -t

# Check open files
sudo lsof | wc -l
```

### Log Analysis

```bash
# Last 100 API errors
sudo tail -100 /var/www/trendoraventures/backend/logs/gunicorn-error.log

# Last 100 Nginx errors
sudo tail -100 /var/log/nginx/api.trendoraventures.in.error.log

# Search for specific error
sudo grep -i "error" /var/log/nginx/*.log

# Count requests by IP
sudo awk '{print $1}' /var/log/nginx/api.trendoraventures.in.access.log | sort | uniq -c | sort -rn | head -10

# Count 404 errors
sudo grep " 404 " /var/log/nginx/*.access.log | wc -l
```

---

## Getting Help

### AWS Support
- Console: https://console.aws.amazon.com/support/
- Documentation: https://docs.aws.amazon.com/
- Forums: https://forums.aws.amazon.com/

### Community Resources
- Stack Overflow: https://stackoverflow.com/
- Server Fault: https://serverfault.com/
- Reddit: r/aws, r/sysadmin

### Documentation
- Flask: https://flask.palletsprojects.com/
- Nginx: https://nginx.org/en/docs/
- MySQL: https://dev.mysql.com/doc/
- Ubuntu: https://help.ubuntu.com/

---

**Document Version:** 1.0  
**Last Updated:** February 5, 2026  
**Maintained By:** Trendora Ventures Team
