# Getting Started - Complete Setup Guide

## 🚀 Project Overview

This is a complete student management system for "Media Computer" institute consisting of:

1. **Backend API** (FastAPI + PostgreSQL)
2. **Admin & Student Portal** (React)
3. **Public Website** (React)

## 📋 Prerequisites

Before you start, install:
- **Python 3.8+** - Download from python.org
- **Node.js 14+** - Download from nodejs.org
- **PostgreSQL 12+** - Download from postgresql.org
- **Git** - Download from git-scm.com
- **VS Code** (recommended) - Download from code.visualstudio.com

## 🎯 Quick Setup (5 minutes)

### Step 1: Clone/Extract Project
```bash
cd Student-Registration
```

### Step 2: Start Backend

**Terminal 1:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your PostgreSQL credentials
python main.py
```

✅ Backend running at http://localhost:8000

### Step 3: Start Student Portal

**Terminal 2:**
```bash
cd frontend
npm install
npm run dev
```

✅ Portal running at http://localhost:3000

### Step 4: Start Public Website

**Terminal 3:**
```bash
cd public
npm install
npm run dev
```

✅ Website running at http://localhost:3001

## 🔐 Login Credentials

**Admin Account:**
- Email: `admin@mediacomputer.com`
- Password: `admin123`

**Student Account:**
- Create new at: http://localhost:3000/signup

## 📱 Website URLs

| Component | URL |
|-----------|-----|
| **Public Website** | http://localhost:3001 |
| **Student Portal** | http://localhost:3000 |
| **Admin Panel** | http://localhost:3000/admin |
| **API Docs** | http://localhost:8000/docs |
| **API (ReDoc)** | http://localhost:8000/redoc |

## 🗄️ Database Setup

### Create PostgreSQL Database

```bash
# Open PostgreSQL terminal
psql -U postgres

# Create database
CREATE DATABASE media_computer_db;

# Exit
\q
```

Then update `backend/.env`:
```
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/media_computer_db
```

## 📂 Project Structure

```
Student-Registration/
│
├── backend/                    # FastAPI Backend
│   ├── main.py                # Server entry
│   ├── models.py              # Database models
│   ├── schemas.py             # API schemas
│   ├── routes/                # API routes
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example           # Environment template
│   └── SETUP.md               # Backend setup guide
│
├── frontend/                   # Student Portal & Admin Dash
│   ├── src/                   # React source code
│   ├── index.html             # Entry HTML
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite config
│   └── SETUP.md               # Frontend setup guide
│
├── public/                     # Public Website
│   ├── src/                   # React source code
│   ├── index.html             # Entry HTML
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite config
│   └── SETUP.md               # Website setup guide
│
└── README.md                   # Main documentation
```

## 🎓 Test the Application

### 1. Create Admin Session

```bash
# Open browser to http://localhost:3000/login
Username: admin@mediacomputer.com
Password: admin123
```

### 2. Access Admin Panel

Click "Admin Panel" in navbar after login

### 3. Create Course

In Admin Panel → Courses:
- Add course name: "Web Development"
- Fees: ₹15000
- Duration: "12 weeks"

### 4. Create Student

In Admin Panel → Students:
- Use the enrollment system

### 5. View Public Website

Visit http://localhost:3001:
- Explore Home, About, Courses
- Check course prices
- Test Contact form

## ⚙️ Configuration

### Backend Configuration

Edit `backend/.env`:

```env
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/media_computer_db

# Security
SECRET_KEY=your-secret-key-change-this
ALGORITHM=HS256

# Token
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Admin
ADMIN_EMAIL=admin@mediacomputer.com
ADMIN_PASSWORD=admin123
```

### Frontend Configuration

Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3000,  // Change port here
  proxy: {
    '/api': {
      target: 'http://localhost:8000',  // Change backend URL here
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, '')
    }
  }
}
```

## 📚 API Documentation

### Interactive API Docs

Visit: http://localhost:8000/docs

Swagger UI lets you test all endpoints directly.

### Common API Calls

**Login:**
```bash
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@mediacomputer.com",
    "password": "admin123"
  }'
```

**Get All Courses:**
```bash
curl http://localhost:8000/courses/
```

**Create Course (Admin):**
```bash
curl -X POST "http://localhost:8000/courses/" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Python Basics",
    "fees": 12000,
    "duration": "8 weeks"
  }' \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port already in use | Add `--port 3002` to npm run dev |
| Database connection error | Check .env and PostgreSQL credentials |
| `npm install` fails | Delete node_modules & package-lock.json |
| Backend not responding | Check if server is running: `python main.py` |
| CORS error | Backend CORS should allow localhost:3000 |
| Import errors in backend | Activate venv and reinstall: `pip install -r requirements.txt` |

## 🎨 Frontend Features

### Student Portal
- ✅ Login/Signup
- ✅ Profile Management
- ✅ Course Enrollment
- ✅ Fee Tracking
- ✅ Results View

### Admin Panel
- ✅ Student Management
- ✅ Course CRUD
- ✅ Fee Management
- ✅ Results Management
- ✅ Data Tables

### Public Website
- ✅ Home Page
- ✅ About Page
- ✅ Courses Page
- ✅ Contact Page
- ✅ Responsive Design

## 🔒 Security Tips

1. **Change admin password** in .env
2. **Use strong SECRET_KEY** for production
3. **Enable HTTPS** in production
4. **Never commit .env file** to git
5. **Restrict CORS** to specific domains
6. **Use environment variables** for secrets
7. **Add rate limiting** for production

## 📦 Production Deployment

### Backend
```bash
# Using Gunicorn
gunicorn main:app --workers 4 --bind 0.0.0.0:8000
```

### Frontend
```bash
# Build for production
npm run build
# Deploy dist/ to CDN/hosting
```

### Using Docker
Create `Dockerfile` for containerization and deploy to:
- AWS
- Google Cloud
- Azure
- DigitalOcean
- Heroku

## 📞 Support & Help

For detailed guides:
- Backend: See `backend/SETUP.md`
- Frontend: See `frontend/SETUP.md`
- Website: See `public/SETUP.md`
- Full API Docs: See `README.md`

## 🎯 Next Steps

1. ✅ Complete setup above
2. ✅ Test all features
3. ✅ Customize styles
4. ✅ Add more courses
5. ✅ Add team members in About page
6. ✅ Deploy to production

## 📝 Version Info

- FastAPI: 0.104.1
- React: 18.2.0
- Node packages: Latest stable
- Python: 3.8+
- PostgreSQL: 12+

---

**Happy Coding! 🚀**

Built with ❤️ for Media Computer Institute
