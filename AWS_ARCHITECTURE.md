# Trendora Ventures - AWS Architecture Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          INTERNET / USERS                            │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ HTTPS (443)
                             │
┌────────────────────────────▼────────────────────────────────────────┐
│                         AWS ROUTE 53 (DNS)                           │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  A Records:                                                   │  │
│  │  • trendoraventures.in          → Elastic IP                 │  │
│  │  • www.trendoraventures.in      → Elastic IP                 │  │
│  │  • admin.trendoraventures.in    → Elastic IP                 │  │
│  │  • api.trendoraventures.in      → Elastic IP                 │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │
┌────────────────────────────▼────────────────────────────────────────┐
│                      AWS ELASTIC IP (Static)                         │
│                        13.232.45.67                                  │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │
┌────────────────────────────▼────────────────────────────────────────┐
│                    AWS SECURITY GROUP                                │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  Inbound Rules:                                               │  │
│  │  • Port 22  (SSH)   - Your IP Only                           │  │
│  │  • Port 80  (HTTP)  - 0.0.0.0/0 (Redirect to HTTPS)         │  │
│  │  • Port 443 (HTTPS) - 0.0.0.0/0                              │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │
┌────────────────────────────▼────────────────────────────────────────┐
│                    EC2 INSTANCE (Ubuntu 22.04)                       │
│                      Instance Type: t3.medium                        │
│                      2 vCPU, 4 GB RAM, 30 GB SSD                    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                      NGINX (Port 80/443)                      │  │
│  │                   Reverse Proxy & Web Server                  │  │
│  │                                                               │  │
│  │  ┌────────────────────────────────────────────────────────┐  │  │
│  │  │  SSL/TLS Termination (Let's Encrypt)                   │  │  │
│  │  │  • /etc/letsencrypt/live/trendoraventures.in/         │  │  │
│  │  │  • /etc/letsencrypt/live/admin.trendoraventures.in/   │  │  │
│  │  │  • /etc/letsencrypt/live/api.trendoraventures.in/     │  │  │
│  │  └────────────────────────────────────────────────────────┘  │  │
│  │                                                               │  │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │  │
│  │  │ trendoraventures│  │     admin       │  │     api      │ │  │
│  │  │      .in        │  │.trendoraventures│  │.trendoraventures│ │
│  │  │                 │  │      .in        │  │     .in      │ │  │
│  │  │  Static Files   │  │  Static Files   │  │ Proxy to     │ │  │
│  │  │  /var/www/      │  │  /var/www/      │  │ 127.0.0.1    │ │  │
│  │  │  trendoraventures│ │  trendoraventures│ │   :8000      │ │  │
│  │  │  /dist/         │  │  /admin/dist/   │  │              │ │  │
│  │  └─────────────────┘  └─────────────────┘  └──────┬───────┘ │  │
│  └────────────────────────────────────────────────────┼─────────┘  │
│                                                        │             │
│  ┌────────────────────────────────────────────────────▼─────────┐  │
│  │              GUNICORN (Port 8000 - Internal Only)            │  │
│  │                    WSGI Application Server                    │  │
│  │                      4 Worker Processes                       │  │
│  │                                                               │  │
│  │  ┌────────────────────────────────────────────────────────┐  │  │
│  │  │              FLASK APPLICATION (Python)                 │  │  │
│  │  │          /var/www/trendoraventures/backend/            │  │  │
│  │  │                                                         │  │  │
│  │  │  Routes:                                                │  │  │
│  │  │  • /api/auth      - Authentication                     │  │  │
│  │  │  • /api/products  - Product Management                 │  │  │
│  │  │  • /api/cart      - Shopping Cart                      │  │  │
│  │  │  • /api/orders    - Order Processing                   │  │  │
│  │  │  • /api/admin     - Admin Operations                   │  │  │
│  │  │  • /api/payu      - Payment Gateway                    │  │  │
│  │  │  • /uploads       - File Serving                       │  │  │
│  │  └────────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────┬───────────────────────┘  │
│                                          │                          │
│  ┌──────────────────────────────────────▼───────────────────────┐  │
│  │                  MYSQL DATABASE (Port 3306)                   │  │
│  │                    MySQL Server 8.0                           │  │
│  │                                                               │  │
│  │  Database: trendoraventures_db                               │  │
│  │  User: trendora_user                                         │  │
│  │  Tables:                                                      │  │
│  │  • users          - User accounts                            │  │
│  │  • products       - Product catalog                          │  │
│  │  • orders         - Order records                            │  │
│  │  • order_items    - Order line items                         │  │
│  │  • cart_items     - Shopping cart                            │  │
│  │  • sections       - Navigation sections                      │  │
│  │  • addresses      - User addresses                           │  │
│  │  • auto_orders    - Automated orders                         │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    FILE STORAGE (Local)                       │  │
│  │         /var/www/trendoraventures/backend/uploads/           │  │
│  │                                                               │  │
│  │  • products/      - Product images                           │  │
│  │  • bulk_images/   - Bulk upload images                       │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    SYSTEM SERVICES                            │  │
│  │                                                               │  │
│  │  • UFW Firewall    - Host-level firewall                     │  │
│  │  • Fail2Ban        - Intrusion prevention                    │  │
│  │  • Certbot         - SSL certificate renewal                 │  │
│  │  • Systemd         - Service management                      │  │
│  └──────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Request Flow Diagrams

### Main Website Request Flow

```
User Browser
    │
    │ 1. HTTPS Request: https://trendoraventures.in
    ▼
Route 53 DNS
    │
    │ 2. Resolves to Elastic IP
    ▼
AWS Security Group
    │
    │ 3. Allows Port 443
    ▼
Nginx (Port 443)
    │
    │ 4. SSL Termination
    │ 5. Serves static files from /var/www/trendoraventures/dist/
    ▼
User Browser
    │
    │ 6. Receives HTML, CSS, JS
    │ 7. React App loads
    │ 8. Makes API calls to api.trendoraventures.in
    ▼
```

### API Request Flow

```
React App (Browser)
    │
    │ 1. API Request: https://api.trendoraventures.in/api/products
    ▼
Route 53 DNS
    │
    │ 2. Resolves to Elastic IP
    ▼
AWS Security Group
    │
    │ 3. Allows Port 443
    ▼
Nginx (Port 443)
    │
    │ 4. SSL Termination
    │ 5. Proxy to http://127.0.0.1:8000/api/products
    ▼
Gunicorn (Port 8000)
    │
    │ 6. Routes to Flask worker
    ▼
Flask Application
    │
    │ 7. Processes request
    │ 8. Queries MySQL database
    ▼
MySQL Database
    │
    │ 9. Returns data
    ▼
Flask Application
    │
    │ 10. Formats JSON response
    ▼
Gunicorn → Nginx → Browser
    │
    │ 11. Returns JSON data
    ▼
React App (Browser)
    │
    │ 12. Renders UI with data
    ▼
```

### Admin Panel Request Flow

```
Admin User
    │
    │ 1. HTTPS Request: https://admin.trendoraventures.in/admin/login
    ▼
Route 53 DNS → Security Group → Nginx
    │
    │ 2. Serves admin static files
    ▼
Admin React App
    │
    │ 3. Login form displayed
    │ 4. User enters credentials
    │ 5. POST to https://api.trendoraventures.in/api/auth/login
    ▼
API (via Nginx → Gunicorn → Flask)
    │
    │ 6. Validates credentials
    │ 7. Queries users table
    │ 8. Generates JWT token
    ▼
Admin React App
    │
    │ 9. Stores JWT token
    │ 10. Makes authenticated API calls with token
    ▼
```

### File Upload Flow

```
Admin Panel
    │
    │ 1. User selects image file
    │ 2. POST to /api/admin/products with multipart/form-data
    ▼
Nginx
    │
    │ 3. Proxies to Gunicorn (max 16MB)
    ▼
Flask Application
    │
    │ 4. Validates file type (png, jpg, jpeg, gif, webp)
    │ 5. Generates unique filename
    │ 6. Saves to /var/www/trendoraventures/backend/uploads/products/
    │ 7. Stores filename in database
    │ 8. Returns image URL
    ▼
Admin Panel
    │
    │ 9. Displays uploaded image
    │ 10. Image URL: https://api.trendoraventures.in/uploads/products/abc123.jpg
    ▼
```

---

## Network Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        AWS REGION                            │
│                      (ap-south-1 Mumbai)                     │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                  AVAILABILITY ZONE                      │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │              VPC (Default)                        │  │ │
│  │  │          CIDR: 172.31.0.0/16                     │  │ │
│  │  │                                                   │  │ │
│  │  │  ┌────────────────────────────────────────────┐  │  │ │
│  │  │  │         PUBLIC SUBNET                       │  │  │ │
│  │  │  │      CIDR: 172.31.0.0/20                   │  │  │ │
│  │  │  │                                             │  │  │ │
│  │  │  │  ┌──────────────────────────────────────┐  │  │  │ │
│  │  │  │  │  EC2 Instance                        │  │  │ │ │
│  │  │  │  │  Private IP: 172.31.x.x             │  │  │ │ │
│  │  │  │  │  Public IP: Elastic IP              │  │  │ │ │
│  │  │  │  └──────────────────────────────────────┘  │  │  │ │
│  │  │  └────────────────────────────────────────────┘  │  │ │
│  │  │                                                   │  │ │
│  │  │  ┌────────────────────────────────────────────┐  │  │ │
│  │  │  │         INTERNET GATEWAY                    │  │  │ │
│  │  │  └────────────────────────────────────────────┘  │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY ARCHITECTURE                     │
└─────────────────────────────────────────────────────────────┘

Layer 1: AWS Security Group (Network Level)
┌─────────────────────────────────────────────────────────────┐
│  • Port 22  (SSH)   - Restricted to Admin IP                │
│  • Port 80  (HTTP)  - Open (redirects to HTTPS)             │
│  • Port 443 (HTTPS) - Open                                  │
│  • Port 8000        - BLOCKED (internal only)               │
└─────────────────────────────────────────────────────────────┘
                            ▼
Layer 2: UFW Firewall (Host Level)
┌─────────────────────────────────────────────────────────────┐
│  • Allows: 22, 80, 443                                      │
│  • Denies: All other ports                                  │
│  • Stateful packet inspection                               │
└─────────────────────────────────────────────────────────────┘
                            ▼
Layer 3: Fail2Ban (Intrusion Prevention)
┌─────────────────────────────────────────────────────────────┐
│  • Monitors SSH login attempts                              │
│  • Bans IPs after 5 failed attempts                         │
│  • Ban duration: 1 hour                                     │
└─────────────────────────────────────────────────────────────┘
                            ▼
Layer 4: SSL/TLS (Encryption)
┌─────────────────────────────────────────────────────────────┐
│  • Let's Encrypt certificates                               │
│  • TLS 1.2 and 1.3 only                                     │
│  • Strong cipher suites                                     │
│  • HSTS enabled                                             │
└─────────────────────────────────────────────────────────────┘
                            ▼
Layer 5: Application Security
┌─────────────────────────────────────────────────────────────┐
│  • JWT authentication                                       │
│  • Password hashing (bcrypt)                                │
│  • CORS restrictions                                        │
│  • Input validation                                         │
│  • SQL injection prevention (SQLAlchemy ORM)                │
│  • XSS protection headers                                   │
└─────────────────────────────────────────────────────────────┘
                            ▼
Layer 6: Database Security
┌─────────────────────────────────────────────────────────────┐
│  • Dedicated database user (not root)                       │
│  • Localhost-only access                                    │
│  • Strong password                                          │
│  • Regular backups                                          │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      DATA PERSISTENCE                        │
└─────────────────────────────────────────────────────────────┘

Application Data (MySQL)
┌─────────────────────────────────────────────────────────────┐
│  /var/lib/mysql/                                            │
│  • trendoraventures_db/                                     │
│    - users.ibd                                              │
│    - products.ibd                                           │
│    - orders.ibd                                             │
│    - order_items.ibd                                        │
│    - cart_items.ibd                                         │
│    - sections.ibd                                           │
│    - addresses.ibd                                          │
│    - auto_orders.ibd                                        │
└─────────────────────────────────────────────────────────────┘

File Uploads
┌─────────────────────────────────────────────────────────────┐
│  /var/www/trendoraventures/backend/uploads/                 │
│  • products/                                                │
│    - abc123.jpg                                             │
│    - def456.png                                             │
│  • bulk_images/                                             │
└─────────────────────────────────────────────────────────────┘

Application Logs
┌─────────────────────────────────────────────────────────────┐
│  /var/www/trendoraventures/backend/logs/                    │
│  • gunicorn-access.log                                      │
│  • gunicorn-error.log                                       │
│  /var/log/nginx/                                            │
│  • api.trendoraventures.in.access.log                       │
│  • api.trendoraventures.in.error.log                        │
│  • trendoraventures.in.access.log                           │
│  • admin.trendoraventures.in.access.log                     │
└─────────────────────────────────────────────────────────────┘

Backups
┌─────────────────────────────────────────────────────────────┐
│  /var/backups/trendora/                                     │
│  • trendora_20240205_020000.sql.gz                          │
│  • trendora_20240206_020000.sql.gz                          │
│  • trendora_20240207_020000.sql.gz                          │
│  (Retention: 7 days)                                        │
└─────────────────────────────────────────────────────────────┘
```

---

## Scaling Architecture (Future)

```
Current: Single EC2 Instance
┌─────────────────────────────────────────────────────────────┐
│  EC2 Instance (All-in-One)                                  │
│  • Nginx                                                    │
│  • Gunicorn                                                 │
│  • MySQL                                                    │
│  • File Storage                                             │
└─────────────────────────────────────────────────────────────┘

Future: Scalable Architecture
┌─────────────────────────────────────────────────────────────┐
│                  Application Load Balancer                   │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
    ┌───────┐   ┌───────┐   ┌───────┐
    │ EC2-1 │   │ EC2-2 │   │ EC2-3 │  Auto Scaling Group
    │ Nginx │   │ Nginx │   │ Nginx │
    │Gunicorn│  │Gunicorn│  │Gunicorn│
    └───┬───┘   └───┬───┘   └───┬───┘
        │           │           │
        └───────────┼───────────┘
                    ▼
            ┌───────────────┐
            │   RDS MySQL   │  Managed Database
            │  Multi-AZ     │
            └───────────────┘
                    │
                    ▼
            ┌───────────────┐
            │   Amazon S3   │  File Storage
            │  + CloudFront │  CDN
            └───────────────┘
```

---

## Monitoring Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MONITORING STACK                          │
└─────────────────────────────────────────────────────────────┘

System Metrics
┌─────────────────────────────────────────────────────────────┐
│  • CPU Usage                                                │
│  • Memory Usage                                             │
│  • Disk Usage                                               │
│  • Network I/O                                              │
│  • Disk I/O                                                 │
└─────────────────────────────────────────────────────────────┘
                            ▼
Application Metrics
┌─────────────────────────────────────────────────────────────┐
│  • API Response Times                                       │
│  • Request Rate                                             │
│  • Error Rate                                               │
│  • Active Connections                                       │
│  • Database Query Performance                               │
└─────────────────────────────────────────────────────────────┘
                            ▼
Log Aggregation
┌─────────────────────────────────────────────────────────────┐
│  • Application Logs                                         │
│  • Access Logs                                              │
│  • Error Logs                                               │
│  • Security Logs                                            │
└─────────────────────────────────────────────────────────────┘
                            ▼
Alerting
┌─────────────────────────────────────────────────────────────┐
│  • High CPU/Memory Alert                                    │
│  • Disk Space Alert (>80%)                                  │
│  • Service Down Alert                                       │
│  • SSL Expiry Alert (30 days)                               │
│  • Database Connection Alert                                │
└─────────────────────────────────────────────────────────────┘
```

---

## Deployment Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│                  DEPLOYMENT WORKFLOW                         │
└─────────────────────────────────────────────────────────────┘

Local Development
    │
    │ 1. Code changes
    │ 2. Local testing
    ▼
Git Repository
    │
    │ 3. git push
    ▼
Production Server
    │
    │ 4. git pull
    │ 5. Install dependencies
    │ 6. Run migrations
    │ 7. Build frontend
    │ 8. Restart services
    ▼
Live Application
    │
    │ 9. Smoke tests
    │ 10. Monitor logs
    ▼
```

---

## Technology Stack Summary

```
┌─────────────────────────────────────────────────────────────┐
│                    TECHNOLOGY STACK                          │
└─────────────────────────────────────────────────────────────┘

Infrastructure
├── Cloud Provider: AWS
├── Compute: EC2 (t3.medium)
├── DNS: Route 53 or Domain Registrar
├── SSL: Let's Encrypt
└── OS: Ubuntu 22.04 LTS

Frontend
├── Framework: React 18
├── Build Tool: Vite
├── Styling: Tailwind CSS
├── State Management: Zustand
├── HTTP Client: Axios
└── Animations: Framer Motion

Backend
├── Language: Python 3.10+
├── Framework: Flask 3.0
├── WSGI Server: Gunicorn
├── ORM: SQLAlchemy
├── Authentication: JWT (Flask-JWT-Extended)
└── CORS: Flask-CORS

Database
├── RDBMS: MySQL 8.0
├── Driver: PyMySQL
└── Charset: utf8mb4

Web Server
├── Reverse Proxy: Nginx
├── SSL Termination: Nginx + Certbot
└── Static File Serving: Nginx

Security
├── Firewall: UFW + AWS Security Groups
├── IPS: Fail2Ban
├── SSL/TLS: Let's Encrypt (TLS 1.2/1.3)
└── Authentication: JWT + bcrypt

Monitoring
├── System: htop, iotop, nethogs
├── Logs: journalctl, tail
└── Uptime: (External service recommended)

Backup
├── Database: mysqldump (daily)
├── Retention: 7 days
└── Storage: Local (/var/backups)
```

---

**Document Version:** 1.0  
**Last Updated:** February 5, 2026  
**Architecture Type:** Monolithic (Single EC2)  
**Scalability:** Vertical (upgrade instance) or Horizontal (future)
