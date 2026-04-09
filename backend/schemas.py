from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr


# User Schemas
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    role: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Student Schemas
class StudentCreate(BaseModel):
    phone: str
    education: str
    address: str

class StudentUpdate(BaseModel):
    phone: Optional[str] = None
    education: Optional[str] = None
    address: Optional[str] = None
    photo_url: Optional[str] = None

class StudentResponse(BaseModel):
    id: int
    user: UserResponse
    phone: str
    education: str
    address: str
    photo_url: Optional[str]
    
    class Config:
        from_attributes = True

# Course Schemas
class CourseCreate(BaseModel):
    name: str
    description: Optional[str] = None
    fees: float
    duration: str

class CourseUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    fees: Optional[float] = None
    duration: Optional[str] = None

class CourseResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    fees: float
    duration: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Enrollment Schemas
class EnrollmentCreate(BaseModel):
    student_id: int
    course_id: int

class EnrollmentResponse(BaseModel):
    id: int
    student_id: int
    course_id: int
    enrollment_date: datetime
    status: str
    
    class Config:
        from_attributes = True

# Fee Schemas
class FeeCreate(BaseModel):
    student_id: int
    course_id: int
    total_amount: float
    paid_amount: float = 0

class FeeUpdate(BaseModel):
    paid_amount: float

class FeeResponse(BaseModel):
    id: int
    student_id: int
    course_id: int
    total_amount: float
    paid_amount: float
    remaining_amount: float
    status: str
    
    class Config:
        from_attributes = True

# Result Schemas
class ResultCreate(BaseModel):
    student_id: int
    course_id: int
    marks: float
    total_marks: float = 100

class ResultUpdate(BaseModel):
    marks: float
    status: str

class ResultResponse(BaseModel):
    id: int
    student_id: int
    course_id: int
    marks: float
    total_marks: float
    status: str
    result_date: datetime
    
    class Config:
        from_attributes = True

# Token Schema
class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse
