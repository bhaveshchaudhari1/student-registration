# Backend Setup Guide

## Quick Start

### 1. Environment Setup
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Database Configuration
```bash
# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# Example:
# DATABASE_URL=postgresql://username:password@localhost:5432/media_computer_db
# SECRET_KEY=your-super-secret-key-here
```

### 3. Create PostgreSQL Database
```bash
psql -U postgres
CREATE DATABASE media_computer_db;
\q
```

### 4. Run FastAPI Server
```bash
# Method 1: Direct Python
python main.py

# Method 2: Uvicorn (with auto-reload)
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Server will start at: http://localhost:8000

### 5. Access API Documentation
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## File Structure

```
backend/
├── main.py              # FastAPI app entry point
├── config.py            # Configuration & settings
├── database.py          # Database connection setup
├── models.py            # SQLAlchemy models
├── schemas.py           # Pydantic schemas (validation)
├── routes/              # API routes by feature
│   ├── auth.py         # Authentication endpoints
│   ├── students.py     # Student management
│   ├── courses.py      # Course management
│   ├── enrollments.py  # Enrollment management
│   ├── fees.py         # Fee tracking
│   ├── results.py      # Results management
│   └── __init__.py
├── requirements.txt    # Python dependencies
├── .env.example        # Environment variables template
└── .env               # Actual environment variables (create manually)
```

## Key Endpoints

### Auth
- POST `/auth/signup` - Create new account
- POST `/auth/login` - Login & get JWT token
- GET `/auth/me` - Get current user info

### Admin Functions
- GET `/students/all` - List all students
- POST `/courses/` - Create course
- PUT `/courses/{id}` - Update course
- DELETE `/courses/{id}` - Delete course

## Testing API

### Using cURL
```bash
# Signup
curl -X POST "http://localhost:8000/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123","name":"Test User"}'

# Login
curl -X POST "http://localhost:8000/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123"}'

# Get current user (requires token)
curl -X GET "http://localhost:8000/auth/me?token=YOUR_TOKEN_HERE"
```

### Using Swagger UI
Visit http://localhost:8000/docs and use the interactive interface

## Database Models

All models automatically create tables on startup. Tables created:
- users
- students
- courses
- enrollments
- fees
- results

## CORS Configuration

Currently allows all origins. For production, update `main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # Specific domains
    ...
)
```

## Environment Variables Explained

```
DATABASE_URL          - PostgreSQL connection string
SECRET_KEY           - Secret key for JWT signing (change this!)
ALGORITHM            - JWT algorithm (HS256)
ACCESS_TOKEN_EXPIRE  - Token expiry in minutes (30)
ADMIN_EMAIL          - Default admin email
ADMIN_PASSWORD       - Default admin password
```

## Common Issues

**Issue**: `ModuleNotFoundError: No module named 'fastapi'`
- Solution: Run `pip install -r requirements.txt` in virtual environment

**Issue**: `FATAL: Ident authentication failed for user "postgres"`
- Solution: Check PostgreSQL credentials in .env

**Issue**: `column "hashed_password" does not exist`
- Solution: Ensure database is empty before first run (tables auto-create)

**Issue**: `Access token has expired`
- Solution: Login again to get a new token

## Performance Tips

1. Add connection pooling for production
2. Implement caching for frequently accessed data
3. Add database indexes for common queries
4. Use pagination for large result sets
5. Monitor database query performance

## Security Checklist

- [ ] Change default admin password
- [ ] Use strong SECRET_KEY
- [ ] Enable HTTPS in production
- [ ] Set CORS to specific domains
- [ ] Use environment variables for secrets
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Use strong database passwords

## Next Steps

1. Start the backend server
2. Test with Swagger UI
3. Start the frontend applications
4. Login and test features
5. Customize as needed
