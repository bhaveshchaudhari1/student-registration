# Supabase Migration Quick Checklist

## Your Supabase Project
- **Project URL:** https://ianollsepwzrzjwsnpft.supabase.co
- **Project ID:** ianollsepwzrzjwsnpft

## Credentials You Need to Collect

### From Supabase Dashboard
- [ ] **Database Password** - Set during project creation
  - Find at: Dashboard → Project Settings → Database
  - Format: Will be provided or reset in settings

- [ ] **Database Connection String** - PostgreSQL URL
  - Find at: Dashboard → Settings → Database → Configuration
  - Format: `postgresql://postgres:[password]@ianollsepwzrzjwsnpft.supabase.co:5432/postgres`

- [ ] **Anon Key** (Optional)
  - Find at: Dashboard → Settings → API Keys
  - Used for client-side requests

- [ ] **Service Role Key** (Optional)
  - Find at: Dashboard → Settings → API Keys
  - Used for admin/server-side requests

---

## Setup Tasks

### Task 1: Configure Backend
- [ ] Copy `backend/.env.example` to `backend/.env`
- [ ] Update `DATABASE_URL` with your Supabase connection string
- [ ] Update `SECRET_KEY` with a secure random key
- [ ] Save `.env` (don't commit to git!)

### Task 2: Create Database Schema
- [ ] Open Supabase SQL Editor: https://app.supabase.com/project/ianollsepwzrzjwsnpft/sql/new
- [ ] Copy all SQL from `backend/supabase_migration.sql`
- [ ] Paste into SQL editor
- [ ] Click "Run"
- [ ] Verify no errors appear

### Task 3: Test Connection
- [ ] Start backend: `python main.py`
- [ ] Should connect without errors
- [ ] Check logs for connection status

### Task 4: Verify Tables
- [ ] Go to Supabase Table Editor: https://app.supabase.com/project/ianollsepwzrzjwsnpft/editor
- [ ] Verify these tables exist:
  - [ ] users
  - [ ] students
  - [ ] courses
  - [ ] enrollments
  - [ ] fees
  - [ ] results

### Task 5: Create Admin Account
- [ ] Use API to create admin user, or
- [ ] Insert directly via Supabase table editor

---

## Files Created/Updated

- ✅ `backend/supabase_migration.sql` - SQL schema for all tables
- ✅ `backend/.env.example` - Environment template with Supabase settings
- ✅ `backend/SUPABASE_SETUP.md` - Detailed setup guide (THIS FILE)

---

## Troubleshooting

**Can't connect to database?**
- Verify DATABASE_URL matches exactly from Supabase
- Check password is correct
- Ensure ianollsepwzrzjwsnpft is in the URL

**SQL errors when running migration?**
- Check Supabase SQL editor for specific error messages
- Ensure you're running against the right database
- Try running SQL line-by-line instead of all at once

**Python package errors?**
- Run: `pip install -r requirements.txt`
- May need to reinstall: `pip install psycopg2-binary`

---

## Support Resources

- Supabase Docs: https://supabase.com/docs
- Supabase Python Library: https://github.com/supabase/supabase-py
- PostgreSQL Docs: https://www.postgresql.org/docs/

---

## Ready? Next Steps:

1. **Collect your Supabase credentials** ← START HERE
2. Update `.env` file
3. Run SQL migration
4. Test the connection
5. Deploy!
