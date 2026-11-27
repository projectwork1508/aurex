# Trendora Ventures - AWS Deployment Documentation
## Complete Guide Collection

---

## 📚 Documentation Overview

This folder contains comprehensive documentation for deploying Trendora Ventures on AWS EC2. Choose the guide that best fits your needs:

---

## 🚀 Quick Navigation

### For First-Time Deployment

1. **Start Here:** [AWS EC2 Deployment Guide](AWS_EC2_DEPLOYMENT_GUIDE.md)
   - Complete step-by-step instructions
   - Detailed explanations for each step
   - References to official documentation
   - Estimated time: 60-90 minutes

2. **Use This:** [Deployment Checklist](AWS_DEPLOYMENT_CHECKLIST.md)
   - Track your progress
   - Ensure nothing is missed
   - Verify each step completion

### For Experienced Developers

3. **Fast Track:** [Quick Start Guide](AWS_QUICK_START.md)
   - Condensed instructions
   - Command-line focused
   - Estimated time: 30-60 minutes

### For Understanding the System

4. **Architecture:** [AWS Architecture](AWS_ARCHITECTURE.md)
   - System diagrams
   - Request flow visualization
   - Technology stack details
   - Scaling considerations

### For Problem Solving

5. **Troubleshooting:** [Troubleshooting Guide](AWS_TROUBLESHOOTING_GUIDE.md)
   - Common issues and solutions
   - Diagnostic commands
   - Emergency procedures
   - Log analysis

---

## 📋 Deployment Summary

### What You'll Deploy

```
┌─────────────────────────────────────────────────────────┐
│                    YOUR DEPLOYMENT                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Main Website:  https://trendoraventures.in            │
│  Admin Panel:   https://admin.trendoraventures.in      │
│  API Backend:   https://api.trendoraventures.in        │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Infrastructure Components

- **EC2 Instance:** Ubuntu 22.04 LTS (t3.medium)
- **Web Server:** Nginx (reverse proxy + static files)
- **Application Server:** Gunicorn (Python WSGI)
- **Database:** MySQL 8.0
- **SSL Certificates:** Let's Encrypt (free, auto-renewing)
- **DNS:** Route 53 or your domain registrar

### Technology Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- Zustand (state management)
- Axios (HTTP client)

**Backend:**
- Python 3.10+ + Flask 3.0
- SQLAlchemy (ORM)
- JWT authentication
- PayU payment integration

**Database:**
- MySQL 8.0
- utf8mb4 character set

---

## 🎯 Prerequisites

### Required Accounts
- [ ] AWS account with billing enabled
- [ ] Domain name (trendoraventures.in)
- [ ] Credit card for AWS services

### Local Tools
- [ ] SSH client (Terminal, PuTTY, etc.)
- [ ] Git
- [ ] Node.js 18+
- [ ] Python 3.9+

### Estimated Costs
- **EC2 t3.medium:** ~$35/month
- **Data transfer:** ~$5-10/month
- **Total:** ~$40-50/month

---

## 📖 Step-by-Step Process

### Phase 1: AWS Setup (15 minutes)
1. Create AWS account
2. Launch EC2 instance
3. Allocate Elastic IP
4. Configure security groups
5. Connect via SSH

**Guide:** [AWS EC2 Deployment Guide - Section 2 & 3](AWS_EC2_DEPLOYMENT_GUIDE.md#2-aws-account-setup)

### Phase 2: DNS Configuration (10 minutes)
1. Add A records for all subdomains
2. Point to Elastic IP
3. Wait for DNS propagation
4. Verify with nslookup

**Guide:** [AWS EC2 Deployment Guide - Section 4](AWS_EC2_DEPLOYMENT_GUIDE.md#4-domain--dns-configuration)

### Phase 3: Server Setup (20 minutes)
1. Update system packages
2. Install Python, Node.js, MySQL
3. Install Nginx and Certbot
4. Configure firewall

**Guide:** [AWS EC2 Deployment Guide - Section 5 & 6](AWS_EC2_DEPLOYMENT_GUIDE.md#5-server-initial-setup)

### Phase 4: Database Setup (5 minutes)
1. Secure MySQL installation
2. Create database and user
3. Test connection

**Guide:** [AWS EC2 Deployment Guide - Section 7](AWS_EC2_DEPLOYMENT_GUIDE.md#7-database-setup)

### Phase 5: Application Deployment (20 minutes)
1. Upload/clone application code
2. Setup Python virtual environment
3. Configure environment variables
4. Initialize database
5. Build frontend

**Guide:** [AWS EC2 Deployment Guide - Section 8](AWS_EC2_DEPLOYMENT_GUIDE.md#8-application-deployment)

### Phase 6: SSL Certificates (10 minutes)
1. Obtain Let's Encrypt certificates
2. Configure auto-renewal
3. Verify HTTPS works

**Guide:** [AWS EC2 Deployment Guide - Section 9](AWS_EC2_DEPLOYMENT_GUIDE.md#9-ssl-certificate-setup)

### Phase 7: Service Configuration (10 minutes)
1. Configure Nginx
2. Setup Gunicorn service
3. Start all services
4. Verify everything works

**Guide:** [AWS EC2 Deployment Guide - Section 10](AWS_EC2_DEPLOYMENT_GUIDE.md#10-service-configuration)

### Phase 8: Security & Testing (15 minutes)
1. Configure firewall
2. Setup Fail2Ban
3. Test all functionality
4. Setup backups

**Guide:** [AWS EC2 Deployment Guide - Section 11 & 12](AWS_EC2_DEPLOYMENT_GUIDE.md#11-security--firewall)

---

## ✅ Success Criteria

Your deployment is successful when:

- [ ] All three domains load with HTTPS (no errors)
- [ ] Main website displays correctly
- [ ] Admin panel login works
- [ ] API health check returns success
- [ ] Can upload product images
- [ ] Can create and view products
- [ ] SSL certificates are valid
- [ ] All services start on boot
- [ ] Backups are scheduled

---

## 🔧 Common Commands

### Service Management
```bash
# Restart all services
sudo systemctl restart trendora-api nginx mysql

# Check service status
sudo systemctl status trendora-api nginx mysql

# View logs
sudo journalctl -u trendora-api -f
sudo tail -f /var/log/nginx/api.trendoraventures.in.error.log
```

### Application Updates
```bash
# Pull latest code
cd /var/www/trendoraventures
git pull

# Update backend
source venv/bin/activate
cd backend && pip install -r requirements.txt
deactivate

# Rebuild frontend
npm install && npm run build

# Restart services
sudo systemctl restart trendora-api nginx
```

### Database Backup
```bash
# Manual backup
mysqldump -u trendora_user -p trendoraventures_db | gzip > backup_$(date +%Y%m%d).sql.gz

# Restore backup
gunzip < backup_20240205.sql.gz | mysql -u trendora_user -p trendoraventures_db
```

---

## 🆘 Getting Help

### Documentation
- **Detailed Guide:** [AWS_EC2_DEPLOYMENT_GUIDE.md](AWS_EC2_DEPLOYMENT_GUIDE.md)
- **Quick Start:** [AWS_QUICK_START.md](AWS_QUICK_START.md)
- **Troubleshooting:** [AWS_TROUBLESHOOTING_GUIDE.md](AWS_TROUBLESHOOTING_GUIDE.md)
- **Architecture:** [AWS_ARCHITECTURE.md](AWS_ARCHITECTURE.md)

### Common Issues
- **502 Bad Gateway:** [Troubleshooting Guide - Section 3.1](AWS_TROUBLESHOOTING_GUIDE.md#issue-31-api-returns-502-bad-gateway)
- **SSL Errors:** [Troubleshooting Guide - Section 2](AWS_TROUBLESHOOTING_GUIDE.md#2-ssl-certificate-issues)
- **Database Errors:** [Troubleshooting Guide - Section 4](AWS_TROUBLESHOOTING_GUIDE.md#4-database-issues)
- **Upload Issues:** [Troubleshooting Guide - Section 5](AWS_TROUBLESHOOTING_GUIDE.md#5-file-upload-issues)

### External Resources
- **AWS Documentation:** https://docs.aws.amazon.com/
- **Flask Documentation:** https://flask.palletsprojects.com/
- **Nginx Documentation:** https://nginx.org/en/docs/
- **MySQL Documentation:** https://dev.mysql.com/doc/

---

## 📊 Monitoring & Maintenance

### Daily Tasks
- Check service status
- Review error logs
- Monitor disk space

### Weekly Tasks
- Review access logs
- Check SSL certificate expiry
- Verify backups are running

### Monthly Tasks
- Update system packages
- Review security logs
- Optimize database
- Test disaster recovery

**Guide:** [AWS EC2 Deployment Guide - Section 13](AWS_EC2_DEPLOYMENT_GUIDE.md#13-monitoring--maintenance)

---

## 🔐 Security Best Practices

1. **Change default admin password immediately**
2. Keep system packages updated
3. Monitor access logs regularly
4. Use strong passwords
5. Enable MFA on AWS account
6. Restrict SSH access to your IP
7. Regular security audits
8. Keep backups up to date

**Guide:** [AWS EC2 Deployment Guide - Section 17](AWS_EC2_DEPLOYMENT_GUIDE.md#17-security-best-practices)

---

## 📈 Scaling Considerations

### Current Setup (Monolithic)
- Single EC2 instance
- All services on one server
- Suitable for: 100-1000 concurrent users

### Future Scaling Options

**Vertical Scaling (Easier):**
- Upgrade to larger instance (t3.large, t3.xlarge)
- Add more RAM/CPU
- Cost: $70-150/month

**Horizontal Scaling (Better):**
- Multiple EC2 instances
- Application Load Balancer
- RDS for MySQL
- S3 for file storage
- CloudFront CDN
- Cost: $150-300/month

**Guide:** [AWS Architecture - Scaling Section](AWS_ARCHITECTURE.md#scaling-architecture-future)

---

## 🎓 Learning Resources

### AWS Fundamentals
- [AWS Getting Started](https://aws.amazon.com/getting-started/)
- [EC2 User Guide](https://docs.aws.amazon.com/ec2/)
- [AWS Free Tier](https://aws.amazon.com/free/)

### Linux Administration
- [Ubuntu Server Guide](https://ubuntu.com/server/docs)
- [Linux Command Line Basics](https://ubuntu.com/tutorials/command-line-for-beginners)

### Web Development
- [Flask Mega-Tutorial](https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world)
- [React Documentation](https://react.dev/)
- [Nginx Beginner's Guide](https://nginx.org/en/docs/beginners_guide.html)

---

## 📝 Document Versions

| Document | Version | Last Updated | Purpose |
|----------|---------|--------------|---------|
| AWS_EC2_DEPLOYMENT_GUIDE.md | 1.0 | Feb 5, 2026 | Complete deployment guide |
| AWS_QUICK_START.md | 1.0 | Feb 5, 2026 | Fast track deployment |
| AWS_DEPLOYMENT_CHECKLIST.md | 1.0 | Feb 5, 2026 | Progress tracking |
| AWS_ARCHITECTURE.md | 1.0 | Feb 5, 2026 | System architecture |
| AWS_TROUBLESHOOTING_GUIDE.md | 1.0 | Feb 5, 2026 | Problem solving |
| AWS_DEPLOYMENT_README.md | 1.0 | Feb 5, 2026 | Documentation index |

---

## 🎉 Ready to Deploy?

1. **Read:** [AWS EC2 Deployment Guide](AWS_EC2_DEPLOYMENT_GUIDE.md)
2. **Track:** [Deployment Checklist](AWS_DEPLOYMENT_CHECKLIST.md)
3. **Deploy:** Follow the step-by-step instructions
4. **Verify:** Test all functionality
5. **Secure:** Change passwords, setup backups
6. **Monitor:** Keep an eye on logs and metrics

---

## 💡 Tips for Success

1. **Read the entire guide first** before starting
2. **Use the checklist** to track progress
3. **Don't skip security steps** - they're critical
4. **Test thoroughly** before going live
5. **Keep backups** - always have a recovery plan
6. **Document changes** - note any customizations
7. **Monitor regularly** - catch issues early
8. **Ask for help** - use the troubleshooting guide

---

## 📞 Support

If you encounter issues:

1. Check the [Troubleshooting Guide](AWS_TROUBLESHOOTING_GUIDE.md)
2. Review relevant section in [Deployment Guide](AWS_EC2_DEPLOYMENT_GUIDE.md)
3. Check AWS documentation
4. Search Stack Overflow
5. Review application logs

---

## 🏆 Success Stories

Once deployed, your application will:
- ✅ Handle hundreds of concurrent users
- ✅ Serve content globally with low latency
- ✅ Automatically renew SSL certificates
- ✅ Scale vertically or horizontally as needed
- ✅ Provide secure payment processing
- ✅ Offer professional admin interface
- ✅ Maintain 99.9% uptime

---

**Good luck with your deployment! 🚀**

**Questions?** Refer to the detailed guides above.

**Ready?** Start with [AWS EC2 Deployment Guide](AWS_EC2_DEPLOYMENT_GUIDE.md)

---

**Document Version:** 1.0  
**Last Updated:** February 5, 2026  
**Maintained By:** Trendora Ventures Team
