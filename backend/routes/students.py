from database import get_db
from fastapi import APIRouter, Depends, HTTPException, status
from models import Student, User, UserRole
from routes.auth import get_current_user
from schemas import StudentCreate, StudentResponse, StudentUpdate, UserResponse
from sqlalchemy.orm import Session

router = APIRouter(prefix="/students", tags=["students"])

@router.post("/profile", response_model=StudentResponse)
def create_student_profile(
    student_data: StudentCreate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    existing_student = db.query(Student).filter(Student.user_id == user.id).first()
    if existing_student:
        raise HTTPException(status_code=400, detail="Student profile already exists")
    
    new_student = Student(
        user_id=user.id,
        phone=student_data.phone,
        education=student_data.education,
        address=student_data.address
    )
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    
    return StudentResponse.model_validate(new_student)

@router.get("/profile/{student_id}", response_model=StudentResponse)
def get_student_profile(student_id: int, token: str = None, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Only admin or the student themselves can view
    if user.role != UserRole.ADMIN and user.id != student.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    return StudentResponse.model_validate(student)

@router.get("/all", response_model=list[StudentResponse])
def get_all_students(token: str = None, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can view all students")
    
    students = db.query(Student).all()
    return [StudentResponse.model_validate(s) for s in students]

@router.put("/profile/{student_id}", response_model=StudentResponse)
def update_student_profile(
    student_id: int,
    student_data: StudentUpdate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    if user.role != UserRole.ADMIN and user.id != student.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    if student_data.phone:
        student.phone = student_data.phone
    if student_data.education:
        student.education = student_data.education
    if student_data.address:
        student.address = student_data.address
    if student_data.photo_url:
        student.photo_url = student_data.photo_url
    
    db.commit()
    db.refresh(student)
    
    return StudentResponse.model_validate(student)
