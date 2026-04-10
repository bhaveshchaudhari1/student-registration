# Database Reset - Enum Value Fix

## Issue
The enum values in the database were using lowercase values (`'admin'`, `'pending'`, etc.), but the Python code expects uppercase values (`'ADMIN'`, `'PENDING'`, etc.). This caused validation errors when creating or logging in users.

## Solution
All enum values have been updated to **UPPERCASE** to match Python enum definitions:

**Updated Enums:**
- `user_role`: `'ADMIN'` | `'STUDENT'` (was: `'admin'` | `'student'`)
- `enrollment_status`: `'ACTIVE'` | `'COMPLETED'` | `'DROPPED'` (was: `'active'` | `'completed'` | `'dropped'`)
- `fee_status`: `'PENDING'` | `'PARTIAL'` | `'PAID'` (was: `'pending'` | `'partial'` | `'paid'`)
- `result_status`: `'PASS'` | `'FAIL'` | `'PENDING'` (was: `'pass'` | `'fail'` | `'pending'`)

## Files Modified
- ✅ `backend/models.py` - Updated enum definitions and model default values
- ✅ `backend/supabase_migration.sql` - Updated to use uppercase enum values
- ✅ `backend/routes/results.py` - Updated to use ResultStatus enum
- ✅ `backend/routes/fees.py` - Updated to use FeeStatus enum

## Reset Steps

### Step 1: Drop Old Tables in Supabase
1. Go to Supabase SQL Editor: https://app.supabase.com/project/ianollsepwzrzjwsnpft/sql/new
2. Run this SQL to drop all tables:
```sql
-- Drop existing enums and tables
DROP TABLE IF EXISTS results CASCADE;
DROP TABLE IF EXISTS fees CASCADE;
DROP TABLE IF EXISTS enrollments CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS users CASCADE;

DROP TYPE IF EXISTS result_status CASCADE;
DROP TYPE IF EXISTS fee_status CASCADE;
DROP TYPE IF EXISTS enrollment_status CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;
```

### Step 2: Recreate Tables with New Schema
1. Copy all SQL from [backend/supabase_migration.sql](backend/supabase_migration.sql)
2. Paste into Supabase SQL Editor
3. Click **Run**

### Step 3: Restart Backend
The backend detects schema changes automatically, so just restart it in the terminal where it's running:

```bash
cd backend
python main.py
```

## Testing

### Test 1: Login with Default Admin Account
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@mediacomputer.com",
    "password": "admin123"
  }'
```

### Test 2: Create a New Student
```bash
# First get the token from login response, then:
curl -X POST http://localhost:8000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@example.com",
    "password": "password123",
    "name": "Student Name"
  }'
```

### Test 3: Check API Documentation
Visit: http://localhost:8000/docs

## Troubleshooting

**If you still see "admin is not among the defined enum values":**
- Verify all tables were dropped completely
- Check that the new migration SQL ran successfully
- Restart the backend server

**If you see constraint errors:**
- Make sure foreign keys are properly set up
- Check Supabase table editor for the correct table structure

## Summary of Changes

**Python Enum Changes (models.py):**
- `UserRole.ADMIN = "ADMIN"` (was `"admin"`)
- `UserRole.STUDENT = "STUDENT"` (was `"student"`)
- Added `EnrollmentStatus`, `FeeStatus`, `ResultStatus` enums with uppercase values
- Updated model columns to use `Enum(EnumType)` instead of `String` for status fields

**Database Changes (supabase_migration.sql):**
- All ENUM type definitions now use uppercase values
- Default values updated to uppercase

**Route Changes:**
- `results.py`: Uses `ResultStatus.PASS` / `ResultStatus.FAIL`
- `fees.py`: Uses `FeeStatus.PENDING` / `FeeStatus.PARTIAL` / `FeeStatus.PAID`

Done! Your application should now work with proper enum validation. 🎉
