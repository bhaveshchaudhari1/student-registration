# Supabase Setup Guide - Student Registration System

## Step 1: Get Your Supabase Credentials

### 1.1 Database Connection String
1. Go to: https://app.supabase.com/project/ianollsepwzrzjwsnpft/settings/database
2. Look for **Connection String** (PostgreSQL)
3. Copy the full connection string (it will look like):
   ```
   postgresql://postgres:[DB_PASSWORD]@ianollsepwzrzjwsnpft.supabase.co:5432/postgres
   ```
4. Replace `[DB_PASSWORD]` with your actual database password (set during Supabase project creation)

### 1.2 API Keys (Optional but recommended)
1. Go to: https://app.supabase.com/project/ianollsepwzrzjwsnpft/settings/api
2. Copy both:
   - **anon (public) key** - For client-side requests
   - **service_role key** - For server-side requests

---

## Step 2: Update Backend Configuration

### 2.1 Update `.env` file

Create or update `backend/.env`:

```env
# Supabase Database URL (use the connection string from Step 1)
DATABASE_URL=postgresql://postgres:YOUR_DB_PASSWORD@ianollsepwzrzjwsnpft.supabase.co:5432/postgres

# Keep your existing JWT configuration
SECRET_KEY=your-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Admin credentials
ADMIN_EMAIL=admin@mediacomputer.com
ADMIN_PASSWORD=admin123

# Optional: Supabase API keys
SUPABASE_URL=https://ianollsepwzrzjwsnpft.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**Important:** Replace `YOUR_DB_PASSWORD` with your actual Supabase database password!

---

## Step 3: Create Tables in Supabase

### 3.1 Using SQL Editor (Recommended)

1. Go to: https://app.supabase.com/project/ianollsepwzrzjwsnpft/sql/new
2. Copy all SQL from `backend/supabase_migration.sql`
3. Paste into the SQL editor
4. Click **"Run"** button

### 3.2 Using psql (Alternative)

```bash
# Connect to Supabase PostgreSQL
psql postgresql://postgres:YOUR_DB_PASSWORD@ianollsepwzrzjwsnpft.supabase.co:5432/postgres

# Then run the SQL migration
\i backend/supabase_migration.sql
```

---

## Step 4: Install Required Python Packages

The current `requirements.txt` uses PostgreSQL drivers. Update it in `backend/`:

```bash
pip install -r requirements.txt
```

The existing packages should work fine with Supabase since they use standard PostgreSQL protocols.

---

## Step 5: Update SQLAlchemy Connection (Optional)

Your current `backend/database.py` should work as-is! Supabase is PostgreSQL-compatible, so no code changes needed.

However, if you want to add connection pooling for production:

```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from sqlalchemy.pool import NullPool
from config import settings

# For Supabase, use NullPool to avoid connection overflow
engine = create_engine(
    settings.DATABASE_URL,
    poolclass=NullPool,
    echo=False
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
```

---

## Step 6: Test the Connection

### 6.1 Test from Backend

```bash
cd backend
python -c "from database import engine; engine.execute('SELECT 1')"
```

You should see no errors.

### 6.2 Create Admin Account

Run this to verify your database is working:

```bash
python main.py
```

Then use the API to create an admin:
```bash
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@mediacomputer.com",
    "password": "admin123",
    "name": "Admin User"
  }'
```

---

## Step 7: Security Considerations

### Row Level Security (RLS) - Optional

Supabase provides Row Level Security. The migration script enables it. To use it:

1. Create RLS policies in SQL Editor
2. Example policy for students:
   ```sql
   CREATE POLICY "Users can see their own profile"
   ON students FOR SELECT
   USING (auth.uid()::bigint = user_id);
   ```

### Environment Security

- **DO NOT** commit `.env` file to git
- Use `.gitignore` to exclude:
  ```
  .env
  .env.local
  venv/
  __pycache__/
  *.pyc
  ```

---

## Common Issues & Solutions

### Issue: "Connection refused" or timeout

**Solution:**
- Verify you have the correct Database URL
- Check if you're on the right network (firewall/VPN)
- Ensure database password is correct

### Issue: "Column not found" or migration failed

**Solution:**
- Ensure all SQL from `supabase_migration.sql` ran successfully
- Check Supabase SQL editor for any error messages
- Try running the SQL step-by-step

### Issue: "Too many connections"

**Solution:**
- Update `database.py` to use `NullPool` (see Step 5)
- Or set connection parameters in DATABASE_URL:
  ```
  DATABASE_URL=postgresql://postgres:password@host:5432/postgres?connect_timeout=10
  ```

---

## Supabase URL Reference

- **Project URL:** https://ianollsepwzrzjwsnpft.supabase.co
- **Dashboard:** https://app.supabase.com/project/ianollsepwzrzjwsnpft
- **SQL Editor:** https://app.supabase.com/project/ianollsepwzrzjwsnpft/sql
- **Database Settings:** https://app.supabase.com/project/ianollsepwzrzjwsnpft/settings/database
- **API Keys:** https://app.supabase.com/project/ianollsepwzrzjwsnpft/settings/api

---

## Next Steps

1. ✅ Get credentials from Supabase
2. ✅ Update `.env` file
3. ✅ Run SQL migration
4. ✅ Restart backend server
5. ✅ Test API endpoints
6. ✅ Insert sample data if needed

Your application is now ready to use Supabase!
