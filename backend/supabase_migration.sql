-- Supabase Migration Script for Media Computer Student Management System
-- Run this SQL in Supabase SQL Editor

-- Create ENUM types (using uppercase to match Python enum)
CREATE TYPE user_role AS ENUM ('ADMIN', 'STUDENT');
CREATE TYPE enrollment_status AS ENUM ('ACTIVE', 'COMPLETED', 'DROPPED');
CREATE TYPE fee_status AS ENUM ('PENDING', 'PARTIAL', 'PAID');
CREATE TYPE result_status AS ENUM ('PASS', 'FAIL', 'PENDING');

-- Users Table
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    name VARCHAR NOT NULL,
    role user_role DEFAULT 'STUDENT',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);

-- Students Table
CREATE TABLE students (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    phone VARCHAR,
    education VARCHAR,
    address TEXT,
    photo_url VARCHAR,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Courses Table
CREATE TABLE courses (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR UNIQUE NOT NULL,
    description TEXT,
    fees NUMERIC(10, 2),
    duration VARCHAR,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_courses_name ON courses(name);

-- Enrollments Table
CREATE TABLE enrollments (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    enrollment_date TIMESTAMP DEFAULT NOW(),
    status enrollment_status DEFAULT 'ACTIVE'
);

-- Fees Table
CREATE TABLE fees (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    total_amount NUMERIC(10, 2),
    paid_amount NUMERIC(10, 2) DEFAULT 0,
    remaining_amount NUMERIC(10, 2),
    payment_date TIMESTAMP,
    status fee_status DEFAULT 'PENDING'
);

-- Results Table
CREATE TABLE results (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    marks NUMERIC(5, 2),
    total_marks NUMERIC(5, 2) DEFAULT 100,
    status result_status DEFAULT 'PENDING',
    result_date TIMESTAMP DEFAULT NOW()
);

-- Optional: Insert default admin user (adjust credentials in production)
-- Password: admin123 (bcrypt hash - verified working)
INSERT INTO users (email, hashed_password, name, role) VALUES 
    ('admin@mediacomputer.com', '$2b$12$9SYJt1l9wDeZonEgFP/IKunvTaJsjUedgfXNOzhIo6oc.xieDYr8G', 'Admin User', 'ADMIN')
ON CONFLICT DO NOTHING;

-- Enable Row Level Security (Optional but recommended)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
