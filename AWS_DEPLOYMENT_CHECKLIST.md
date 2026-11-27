# AWS EC2 Deployment Checklist - Trendora Ventures
## Quick Reference Guide

---

## 📋 Pre-Deployment Checklist

### AWS Account Setup
- [ ] AWS account created and verified
- [ ] MFA enabled on root account
- [ ] IAM user created with admin access
- [ ] Billing alerts configured
- [ ] Region selected (e.g., ap-south-1 Mumbai)

### Domain & DNS
- [ ] Domain registered (trendoraventures.in)
- [ ] DNS provider access confirmed
- [ ] Nameservers ready to update

### Local Environment
- [ ] Git installed
- [ ] Node.js 18+ installed
- [ ] Python 3.9+ installed
- [ ] SSH client available
- [ ] Code repository ready

---

## 🚀 EC2 Instance Setup

### Instance Creation
- [ ] EC2 instance launched (t3.medium recommended)
- [ ] Ubuntu 22.04 LTS selected
- [ ] Key pair created and downloaded (.pem file saved securely)
- [ ] Security group configured:
  - [ ] Port 22 (SSH) - Your IP only
  - [ ] Port 80 (HTTP) - 0.0.0.0/0
  - [ ] Port 443 (HTTPS) - 0.0.0.0/0
- [ ] 30GB storage allocated
- [ ] Termination protection enabled
- [ ] Instance running and accessible

### Elastic IP
- [ ] Elastic IP allocated
- [ ] Elastic IP associated with instance
- [ ] Elastic IP noted: `___________________`

### SSH Connection
- [ ] Successfully connected via SSH
- [ ] Key file permissions set (chmod 400)
- [ ] Connection stable

---

## 🌐 DNS Configuration

### DNS Records Created
- [ ] A record: @ → Elastic IP
- [ ] A record: www → Elastic IP
- [ ] A record: admin → Elastic IP
- [ ] A record: api → Elastic IP
- [ ] TTL set to 300 seconds
- [ ] DNS propagation verified (nslookup)

### Verification
```bash
# Run these commands to verify:
nslookup trendoraventures.in
nslookup admin.trendoraventures.in
nslookup api.trendoraventures.in
```

---

## 💻 Server Software Installation

### System Updates
- [ ] `sudo apt update` completed
- [ ] `sudo apt upgrade -y` completed
- [ ] Essential tools installed (curl, wget, git, etc.)
- [ ] Timezone set to Asia/Kolkata

### Python Setup
- [ ] Python 3.10+ installed
- [ ] pip3 installed
- [ ] python3-venv installed
- [ ] Virtual environment created

### Node.js Setup
- [ ] Node.js 18.x installed
- [ ] npm installed
- [ ] Versions verified

### MySQL Setup
- [ ] MySQL 8.0 installed
- [ ] MySQL secured (mysql_secure_installation)
- [ ] Root password set and saved
- [ ] MySQL service running

### Nginx Setup
- [ ] Nginx installed
- [ ] Nginx service running
- [ ] Default page accessible via HTTP

### Certbot Setup
- [ ] Certbot installed
- [ ] python3-certbot-nginx installed

---

## 🗄️ Database Configuration

### Database Creation
- [ ] Database created: `trendoraventures_db`
- [ ] User created: `trendora_user`
- [ ] Strong password set
- [ ] Privileges granted
- [ ] Connection tested

### Database Credentials
```
Database: trendoraventures_db
User: trendora_user
Password: _____________________ (save securely!)
Host: localhost
Port: 3306
```

---

## 📦 Application Deployment

### Code Deployment
- [ ] Application code uploaded/cloned
- [ ] Directory: `/var/www/trendoraventures`
- [ ] Permissions set correctly

### Backend Setup
- [ ] Virtual environment created
- [ ] Requirements installed
- [ ] Gunicorn installed
- [ ] .env file configured with:
  - [ ] SECRET_KEY generated
  - [ ] JWT_SECRET_KEY generated
  - [ ] Database credentials
  - [ ] Domain URLs
  - [ ] CORS origins
  - [ ] PayU credentials (if applicable)

### Database Initialization
- [ ] `init_db.py` executed successfully
- [ ] Tables created
- [ ] Admin user created
- [ ] Seed data loaded (optional)

### Directory Structure
- [ ] Logs directory created
- [ ] Uploads directory created
- [ ] Products upload folder created
- [ ] Permissions set (775 for uploads)

### Frontend Build
- [ ] Dependencies installed (`npm install`)
- [ ] Production build created (`npm run build`)
- [ ] dist folder uploaded to server
- [ ] Static files accessible

---

## 🔒 SSL Certificates

### Certificate Generation
- [ ] Nginx stopped temporarily
- [ ] Certificate for trendoraventures.in obtained
- [ ] Certificate for admin.trendoraventures.in obtained
- [ ] Certificate for api.trendoraventures.in obtained
- [ ] Email address provided
- [ ] Certificates verified in /etc/letsencrypt/live/

### Auto-Renewal
- [ ] Certbot renewal tested (dry-run)
- [ ] Systemd timer verified
- [ ] Renewal scheduled

---

## ⚙️ Service Configuration

### Nginx Configuration
- [ ] nginx.conf copied to sites-available
- [ ] Symbolic link created in sites-enabled
- [ ] Default site removed
- [ ] Configuration tested (`nginx -t`)
- [ ] Nginx restarted
- [ ] All domains accessible via HTTPS

### Gunicorn Service
- [ ] Service file copied to /etc/systemd/system/
- [ ] Systemd daemon reloaded
- [ ] Service enabled
- [ ] Service started
- [ ] Service status verified (active/running)
- [ ] Logs accessible

---

## 🔐 Security Configuration

### Firewall (UFW)
- [ ] UFW installed
- [ ] Port 22 allowed
- [ ] Port 80 allowed
- [ ] Port 443 allowed
- [ ] UFW enabled
- [ ] Rules verified

### AWS Security Group
- [ ] SSH restricted to your IP
- [ ] HTTP/HTTPS open to all
- [ ] Port 8000 NOT exposed publicly
- [ ] Rules reviewed

### Fail2Ban
- [ ] Fail2Ban installed
- [ ] Configuration customized
- [ ] Service running
- [ ] SSH jail enabled

### SSH Hardening
- [ ] Root login disabled
- [ ] Password authentication disabled
- [ ] SSH service restarted

---

## ✅ Testing & Verification

### API Testing
- [ ] Health endpoint responds: `curl https://api.trendoraventures.in/api/health`
- [ ] Returns: `{"status":"ok",...}`
- [ ] Response time acceptable

### Main Website Testing
- [ ] https://trendoraventures.in loads
- [ ] No SSL errors
- [ ] Images load correctly
- [ ] Navigation works
- [ ] Products display
- [ ] Cart functionality works
- [ ] Mobile responsive

### Admin Panel Testing
- [ ] https://admin.trendoraventures.in loads
- [ ] Login page accessible
- [ ] Can login with admin credentials
- [ ] Dashboard displays
- [ ] Can view products
- [ ] Can upload images
- [ ] Can create/edit products
- [ ] Can view orders

### SSL Testing
- [ ] All domains use HTTPS
- [ ] No mixed content warnings
- [ ] SSL Labs test: A or A+ rating
- [ ] Certificate valid for 90 days

### Performance Testing
- [ ] Page load time < 3 seconds
- [ ] API response time < 500ms
- [ ] Images optimized
- [ ] Gzip compression working

---

## 🔧 Post-Deployment Tasks

### Security
- [ ] Default admin password changed
- [ ] Strong passwords enforced
- [ ] Admin email updated
- [ ] Security headers verified

### Monitoring
- [ ] CloudWatch agent installed (optional)
- [ ] Uptime monitoring configured
- [ ] Error tracking setup
- [ ] Log rotation configured

### Backups
- [ ] Database backup script created
- [ ] Backup cron job scheduled
- [ ] Backup tested and verified
- [ ] Backup retention policy set (7 days)
- [ ] S3 backup configured (optional)

### Documentation
- [ ] Server credentials documented
- [ ] Database credentials saved
- [ ] API keys documented
- [ ] Deployment process documented
- [ ] Emergency contacts listed

### Optimization
- [ ] Database indexes created
- [ ] Static assets cached
- [ ] CDN configured (optional)
- [ ] Redis caching setup (optional)
- [ ] Image optimization enabled

---

## 📊 Monitoring Setup

### Application Monitoring
- [ ] Application logs accessible
- [ ] Error logs monitored
- [ ] Access logs reviewed
- [ ] Disk space monitored
- [ ] Memory usage tracked
- [ ] CPU usage tracked

### Alerts Configuration
- [ ] High CPU alert
- [ ] High memory alert
- [ ] Disk space alert (>80%)
- [ ] SSL expiry alert (30 days)
- [ ] Service down alert
- [ ] Database connection alert

### Tools Installed
- [ ] htop (system monitoring)
- [ ] iotop (disk I/O)
- [ ] nethogs (network)
- [ ] Uptime monitoring service

---

## 🚨 Emergency Procedures

### Service Restart Commands
```bash
# Restart API
sudo systemctl restart trendora-api

# Restart Nginx
sudo systemctl restart nginx

# Restart MySQL
sudo systemctl restart mysql

# Restart all
sudo systemctl restart trendora-api nginx mysql
```

### Log Locations
```
API Logs: /var/www/trendoraventures/backend/logs/
Nginx Logs: /var/log/nginx/
MySQL Logs: /var/log/mysql/
System Logs: /var/log/syslog
```

### Backup Restore
```bash
# Restore database
gunzip < /var/backups/trendora/backup.sql.gz | mysql -u trendora_user -p trendoraventures_db
```

---

## 📝 Important Information

### Server Details
```
Instance ID: _____________________
Elastic IP: _____________________
Region: _____________________
Instance Type: _____________________
Key Pair Name: _____________________
```

### Database Credentials
```
Host: localhost
Port: 3306
Database: trendoraventures_db
User: trendora_user
Password: _____________________ (KEEP SECURE!)
```

### Admin Credentials
```
Email: admin@trendoraventures.in
Password: _____________________ (CHANGE IMMEDIATELY!)
```

### Domain URLs
```
Main: https://trendoraventures.in
Admin: https://admin.trendoraventures.in
API: https://api.trendoraventures.in
```

---

## ✨ Success Criteria

### All Green Checks Mean:
- ✅ Application is live and accessible
- ✅ SSL certificates are valid
- ✅ All services are running
- ✅ Security is configured
- ✅ Backups are scheduled
- ✅ Monitoring is active
- ✅ Ready for production traffic!

---

## 📞 Support Contacts

### AWS Support
- Console: https://console.aws.amazon.com/support/
- Documentation: https://docs.aws.amazon.com/

### Technical Support
- Flask: https://flask.palletsprojects.com/
- Nginx: https://nginx.org/en/docs/
- MySQL: https://dev.mysql.com/doc/

---

**Deployment Date:** _____________________  
**Deployed By:** _____________________  
**Version:** 1.0  
**Status:** ⬜ In Progress  ⬜ Completed  ⬜ Verified

---

**🎉 Once all checkboxes are complete, your application is successfully deployed!**
