# ⚡ Quick Reference Guide

## 🚀 Start All Servers (5 minutes)

### Option 1: Automated Script
```bash
# Windows
setup.bat

# Linux/Mac
bash setup.sh
```

### Option 2: Manual (3 terminals)

**Terminal 1:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
# Update .env with database credentials
python main.py
```

**Terminal 2:**
```bash
cd frontend
npm install
npm run dev
```

**Terminal 3:**
```bash
cd public
npm install
npm run dev
```

---

## 📍 Access Points

```
Public Website:  http://localhost:3001
Student Portal:  http://localhost:3000
Admin Panel:     http://localhost:3000/admin
API Docs:        http://localhost:8000/docs
Backend API:     http://localhost:8000
```

---

## 🔐 Default Credentials

```
Admin Email:    admin@mediacomputer.com
Admin Password: admin123
```

---

## 📝 Common Tasks

### Create an Admin Course

1. Go to http://localhost:3000
2. Login with admin credentials
3. Click "Admin Panel"
4. Click "Courses" tab
5. Add new course:
   - Name: "Web Development"
   - Fees: 15000
   - Duration: "12 weeks"

### Create a Student Account

1. Go to http://localhost:3000/signup
2. Fill in name, email, password
3. Click "Sign Up"
4. You're logged in!

### View Public Website

1. Go to http://localhost:3001
2. Navigate through pages
3. See courses list
4. Test contact form

### Enroll Student in Course (Admin)

1. Login as admin
2. Go to Admin Panel
3. Use enrollments to assign courses
4. A fee record is automatically created

### Manage Fees (Admin)

1. Admin Panel → Fees tab
2. See all fees
3. Update payment status
4. View remaining balance

---

## 🛠️ Troubleshooting

### Port 3000/3001/8000 Already in Use
```bash
# Windows: Find process ID
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F

# Linux/Mac: Kill port
lsof -ti:3000 | xargs kill -9
```

### Database Not Connecting
```bash
# Check .env file
cat backend/.env

# Make sure PostgreSQL is running
# Update DATABASE_URL with correct credentials
```

### npm install fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Python import errors
```bash
# Activate virtual environment first
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### CORS Error
- Make sure backend is running
- Frontend will automatically proxy to backend
- Check frontend/vite.config.js proxy settings

---

## 📱 Frontend Structure

```
frontend/
├── pages/          # Page components
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── AdminPanel.jsx
│   └── ...
├── components/     # Reusable components
│   ├── Navbar.jsx
│   └── Footer.jsx
└── styles/         # CSS files
    ├── global.css
    └── ...
```

### Add New Page

1. Create file: `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`:
```javascript
<Route path="/newpage" element={<NewPage />} />
```

---

## 🔌 Backend Structure

```
backend/
├── main.py         # FastAPI app
├── models.py       # Database models
├── schemas.py      # API schemas
└── routes/         # API endpoints
    ├── auth.py
    ├── students.py
    ├── courses.py
    └── ...
```

### Add New Endpoint

1. Create function in appropriate `routes/*.py`
2. Use `@router.get()` or `@router.post()`
3. Import in `main.py`
4. Add: `app.include_router(new_router)`

---

## 🗄️ Database Setup (One-time)

### Create Database
```bash
psql -U postgres
CREATE DATABASE media_computer_db;
\q
```

### Database URL Format
```
postgresql://username:password@localhost:5432/database_name
```

### Tables Auto-Create
When you run `python main.py`, all tables are created automatically.

---

## 🎨 Customize Colors

Edit `src/styles/global.css`:
```css
:root {
  --primary-color: #2563eb;      /* Change this */
  --secondary-color: #1e40af;
  --success-color: #16a34a;
  etc...
}
```

---

## 📦 Build for Production

### Backend
```bash
# Using Gunicorn
pip install gunicorn
gunicorn main:app --workers 4 --bind 0.0.0.0:8000
```

### Frontend
```bash
npm run build
# Outputs to dist/ folder
# Deploy dist/ to CDN or web server
```

### Website
```bash
npm run build
# Outputs to dist/ folder
# Deploy to static hosting
```

---

## 🧪 Test API Endpoints

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@mediacomputer.com","password":"admin123"}'
```

**Get Courses:**
```bash
curl http://localhost:8000/courses/
```

**Create Course (Admin):**
```bash
curl -X POST http://localhost:8000/courses/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Python","fees":10000,"duration":"8 weeks"}'
```

### Using Swagger UI
Visit: http://localhost:8000/docs

All endpoints can be tested here with an interactive interface.

---

## 📚 Key Files to Modify

### Branding
- `public/src/pages/Home.jsx` - Change tagline
- `public/src/components/Footer.jsx` - Change contact info
- `public/src/pages/About.jsx` - Change team info

### Colors
- `frontend/src/styles/global.css`
- `public/src/styles/global.css`

### Database Info
- `backend/.env` - Connection string

### API Base URL
- `frontend/src/pages/Login.jsx` - Change backend URL
- `public/src/pages/Courses.jsx` - Change API URL

---

## ✅ Checklist for Going Live

- [ ] Database credentials set
- [ ] Admin password changed
- [ ] SECRET_KEY updated
- [ ] CORS configured
- [ ] Email notifications setup
- [ ] SSL/HTTPS enabled
- [ ] Backups configured
- [ ] Monitoring setup
- [ ] Logging configured
- [ ] Rate limiting added

---

## 🆘 Getting Help

1. Check the README.md files
2. Visit http://localhost:8000/docs for API docs
3. Check terminal error messages
4. Review backend/SETUP.md for backend issues
5. Review frontend/SETUP.md for frontend issues
6. Review public/SETUP.md for website issues

---

## 📞 Emergency Fixes

### Website shows blank page
```bash
# Clear browser cache: Ctrl+Shift+Delete
# Hard reload: Ctrl+Shift+R
```

### Lost database
```bash
# Create new database and restart
psql -U postgres
CREATE DATABASE media_computer_db;
\q
python main.py
```

### All servers crashing
```bash
# Check logs in terminal
# Update .env with correct credentials
# Restart all servers
```

### Can't login
```bash
# Reset with new account: /signup
# Or use admin: admin@mediacomputer.com / admin123
```

---

## 🎯 Next Steps

1. ✅ Setup & verify all apps running
2. ✅ Create test course
3. ✅ Create test student
4. ✅ Test enrollment
5. ✅ Test fee tracking
6. ✅ Deploy to production

---

## 🚀 Production Deployment

### Option 1: VPS (Recommended)
- Backend: Gunicorn + Nginx reverse proxy
- Frontend: Static files served by Nginx
- Database: Managed PostgreSQL service

### Option 2: Cloud Platform
- Heroku (easy)
- AWS (powerful)
- Google Cloud
- Azure

### Option 3: Docker
- Containerize all components
- Deploy to Kubernetes
- Auto-scaling available

---

**Everything you need is provided. Build with confidence! 🎉**
