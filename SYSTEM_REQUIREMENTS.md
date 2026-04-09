# System Requirements & Versions

## ✅ Minimum Requirements

### System
- **RAM**: 4GB minimum (8GB recommended)
- **Storage**: 5GB free space
- **OS**: Windows, macOS, or Linux
- **Internet**: Required for package downloads

### Development Tools
- **Python 3.8+** (3.9, 3.10, 3.11 recommended)
- **Node.js 14+** (18 LTS recommended)
- **PostgreSQL 12+**
- **Git** (optional, for version control)
- **Text Editor/IDE** (VS Code recommended)

---

## 📦 Backend Dependencies

```
fastapi==0.104.1
uvicorn==0.24.0
sqlalchemy==2.0.23
psycopg2-binary==2.9.9
pydantic==2.5.0
pydantic-settings==2.1.0
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.6
python-dotenv==1.0.0
cors==1.0.1
```

**Installation:**
```bash
pip install -r backend/requirements.txt
```

---

## 📦 Frontend Dependencies

### Core
- react: 18.2.0
- react-dom: 18.2.0
- react-router-dom: 6.20.0
- axios: 1.6.2

### Dev Tools
- vite: 5.0.8
- @vitejs/plugin-react: 4.2.0

**Installation:**
```bash
cd frontend
npm install
```

---

## 📦 Website Dependencies

Same as Frontend above.

```bash
cd public
npm install
```

---

## Verified Compatibility

### Python Versions
- ✅ 3.8
- ✅ 3.9
- ✅ 3.10
- ✅ 3.11
- ✅ 3.12 (latest)

### Node.js Versions
- ✅ 14.x
- ✅ 16.x
- ✅ 18.x (LTS - recommended)
- ✅ 20.x (latest)

### PostgreSQL Versions
- ✅ 12
- ✅ 13
- ✅ 14
- ✅ 15 (latest stable)

### Operating Systems
- ✅ Windows 10 / 11
- ✅ macOS 10.15+
- ✅ Ubuntu 18.04+
- ✅ CentOS 7+
- ✅ Debian 9+

### Browsers (Frontend)
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🔍 Version Check Commands

```bash
# Python version
python --version

# Node.js version
node --version

# npm version
npm --version

# PostgreSQL version
psql --version

# Git version (optional)
git --version
```

---

## Installation Links

| Software | Link | Version |
|----------|------|---------|
| Python | python.org | 3.8+ |
| Node.js | nodejs.org | 14+ (18 LTS recommended) |
| PostgreSQL | postgresql.org | 12+ |
| Git | git-scm.com | Latest |
| VS Code | code.visualstudio.com | Latest |

---

## Virtual Environment

### Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Deactivate Virtual Environment

```bash
deactivate
```

---

## Package Manager Versions

### pip
```bash
pip --version
# Should be 20+ (comes with Python)
```

### npm
```bash
npm --version
# Should be 6+ (comes with Node.js)
```

### Update pip
```bash
# Windows
python -m pip install --upgrade pip

# macOS/Linux
pip3 install --upgrade pip
```

---

## Docker Support (Optional)

If deploying with Docker:

```dockerfile
FROM python:3.11-slim
FROM node:18-alpine
```

---

## Production Deployment

### Server Requirements
- **CPU**: 2+ cores
- **RAM**: 4GB+ (8GB recommended)
- **Storage**: 20GB+
- **Bandwidth**: 5Mbps+

### Services Needed
- PostgreSQL 12+
- Nginx or Apache (reverse proxy)
- Node.js 18+ (for frontend build)
- Python 3.8+ (for backend)

### Environment
- SSL/HTTPS enabled
- Firewall configured
- Backups setup
- Monitoring tools

---

## Troubleshooting Version Issues

### Python not found
```bash
# Make sure Python is in PATH
# Reinstall Python with "Add to PATH" option checked
```

### pip command not found
```bash
# Use python -m pip instead
python -m pip install package-name
```

### Node not found
```bash
# Add Node.js to PATH
# Restart terminal/IDE after installing
```

### npm ERR!
```bash
# Update npm
npm install -g npm@latest

# Clear cache
npm cache clean --force

# Reinstall
npm install
```

### PostgreSQL error
```bash
# Install PostgreSQL with default settings
# Add to PATH if needed
```

---

## Performance Benchmarks

### Expected Performance
- **API Response Time**: < 200ms
- **Frontend Load Time**: < 3s
- **Page Navigation**: < 500ms
- **Database Query**: < 100ms

### Optimization Tips
1. Use PostgreSQL connection pooling
2. Enable frontend minification
3. Implement caching
4. Use CDN for static files
5. Monitor and profile code

---

## Security Updates

Check regularly for:
- ✅ Python security updates
- ✅ npm package updates
- ✅ PostgreSQL patches
- ✅ FastAPI updates
- ✅ React updates

### Check Updates
```bash
# Python
pip list --outdated

# npm
npm outdated
```

### Update Packages
```bash
# Python
pip install --upgrade package-name

# npm
npm update package-name
```

---

## Supported Features by Version

| Feature | Min Version | Tested Version |
|---------|-------------|----------------|
| Python | 3.8 | 3.11 |
| FastAPI | 0.100 | 0.104.1 |
| React | 17 | 18.2.0 |
| PostgreSQL | 12 | 15 |
| Node.js | 14 | 18 LTS |

---

## Before You Start

- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] PostgreSQL 12+ installed
- [ ] 5GB+ free disk space
- [ ] Admin access on your computer
- [ ] Internet connection

---

## After Installation

Verify everything works:

```bash
# Check Python
python -c "import sys; print(sys.version)"

# Check Node
node -v && npm -v

# Check PostgreSQL
psql --version
```

All should show versions without errors.

---

## Quick Install Reference

### Windows
1. Download and install Python (add to PATH)
2. Download and install Node.js
3. Download and install PostgreSQL
4. Run `setup.bat` in project folder

### macOS
1. Install Homebrew: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
2. `brew install python node postgresql`
3. Run `bash setup.sh` in project folder

### Linux (Ubuntu)
```bash
sudo apt update
sudo apt install python3-pip python3-venv nodejs npm postgresql
bash setup.sh
```

---

**Everything is ready to go! Start developing! 🚀**
