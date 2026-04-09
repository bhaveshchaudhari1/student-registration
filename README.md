# Media Computer - Student Management System

A production-ready full-stack application for managing student registrations, courses, fees, and results for the "Media Computer" institute.

## Project Structure

```
Student-Registration/
├── backend/              # FastAPI backend
├── frontend/             # React student portal & admin panel
├── public/               # React public website
└── README.md
```

## Tech Stack

- **Backend**: FastAPI, SQLAlchemy, PostgreSQL, JWT
- **Frontend**: React 18, Vite, React Router, Axios
- **Public Website**: React 18, Vite
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)

## Features

### Core Features
✅ User Authentication (Login/Signup with JWT)
✅ Student Profiles (name, phone, email, photo, education, address)
✅ Course Management (create, edit, delete courses)
✅ Enrollment System (enroll students in courses)
✅ Fee Tracking (total, paid, remaining with status)
✅ Results Management (marks, pass/fail status)
✅ Admin Panel (manage all resources)
✅ Student Dashboard (profile, courses, fees, results)

### Public Website
✅ Home Page (hero, course preview, CTA)
✅ About Page (institute info, team, stats)
✅ Courses Page (list all courses with fees)
✅ Contact Page (contact form, info, map)
✅ Responsive Design
✅ Professional UI

## Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- PostgreSQL 12+
- Git

### Backend Setup

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your PostgreSQL credentials

5. **Create database**
   ```bash
   psql -U postgres
   CREATE DATABASE media_computer_db;
   \q
   ```

6. **Run migrations (if using Alembic)**
   ```bash
   # Tables will be created automatically on first run
   ```

7. **Start backend server**
   ```bash
   python main.py
   # Or with uvicorn
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

Backend will be available at `http://localhost:8000`
API docs at `http://localhost:8000/docs`

### Frontend Setup (Student Portal)

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

Frontend will be available at `http://localhost:3000`

### Public Website Setup

1. **Navigate to public folder**
   ```bash
   cd public
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

Public website will be available at `http://localhost:3001`

## API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

### Students
- `GET /students/all` - Get all students (admin only)
- `POST /students/profile` - Create student profile
- `GET /students/profile/{id}` - Get student profile
- `PUT /students/profile/{id}` - Update student profile

### Courses
- `GET /courses/` - Get all courses
- `GET /courses/{id}` - Get course details
- `POST /courses/` - Create course (admin only)
- `PUT /courses/{id}` - Update course (admin only)
- `DELETE /courses/{id}` - Delete course (admin only)

### Enrollments
- `POST /enrollments/` - Enroll student in course (admin only)
- `GET /enrollments/student/{id}` - Get student enrollments
- `GET /enrollments/` - Get all enrollments (admin only)

### Fees
- `POST /fees/` - Create fee record (admin only)
- `GET /fees/student/{id}` - Get student fees
- `PUT /fees/{id}` - Update fee payment (admin only)
- `GET /fees/` - Get all fees (admin only)

### Results
- `POST /results/` - Create result (admin only)
- `GET /results/student/{id}` - Get student results
- `PUT /results/{id}` - Update result (admin only)
- `GET /results/` - Get all results (admin only)

## Default Admin Account

```
Email: admin@mediacomputer.com
Password: admin123
```

**⚠️ Change these credentials in production!**

## Database Schema

### Users Table
- id, email, hashed_password, name, role, created_at

### Students Table
- id, user_id, phone, education, address, photo_url, created_at

### Courses Table
- id, name, description, fees, duration, created_at

### Enrollments Table
- id, student_id, course_id, enrollment_date, status

### Fees Table
- id, student_id, course_id, total_amount, paid_amount, remaining_amount, status

### Results Table
- id, student_id, course_id, marks, total_marks, status, result_date

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/media_computer_db
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ADMIN_EMAIL=admin@mediacomputer.com
ADMIN_PASSWORD=admin123
```

## Development Notes

### Token Based Authentication
- Access token validity: 30 minutes (configurable)
- Tokens stored in localStorage on client side
- Protected endpoints require Authorization header with Bearer token

### CORS Configuration
- Currently allows all origins (update in production)
- Configure in `backend/main.py`

### Database Migrations
- Tables created automatically via SQLAlchemy on app startup
- For complex migrations, use Alembic

## Production Deployment

### Backend
1. Use Gunicorn/Uvicorn with Nginx reverse proxy
2. Set secure SECRET_KEY
3. Update CORS allowed origins
4. Use environment variables for sensitive data
5. Enable HTTPS
6. Set debug=False

### Frontend
1. Build for production: `npm run build`
2. Deploy static files to CDN or web server
3. Configure API endpoint for production backend

### Public Website
1. Build for production: `npm run build`
2. Deploy static files to hosting service

## Testing

### Backend
```bash
# Add pytest to requirements.txt
# Create tests/ folder with test files
pytest
```

### Frontend
```bash
# Add Vitest and RTL
npm run test
```

## Troubleshooting

**Database Connection Error**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists

**CORS Error**
- Check CORS configuration in backend/main.py
- Verify frontend URLs are allowed

**Token Invalid**
- Verify SECRET_KEY matches between auth.py and config.py
- Check token expiry time

**Port Already in Use**
- Change port in vite.config.js or main.py
- Or kill process using the port

## Security Considerations

1. **Environment Variables**: Never commit .env files
2. **Password Hashing**: Using bcrypt (secure)
3. **JWT Tokens**: Implement refresh tokens for production
4. **SQL Injection**: Protected by SQLAlchemy ORM
5. **CORS**: Restrict to specific origins in production
6. **HTTPS**: Always use in production
7. **Rate Limiting**: Consider adding for production

## Future Enhancements

- Email notifications for admins/students
- SMS alerts for important deadlines
- Payment gateway integration
- Certificate generation
- AI-powered course recommendations
- Video streaming for lectures
- Discussion forums
- Advanced analytics dashboard
- Mobile app (React Native)

## Support & Contribution

For issues or contributions, please contact the development team.

## License

© 2024 Media Computer Institute. All rights reserved.
