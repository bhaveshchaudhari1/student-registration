from database import get_db
from fastapi import APIRouter, Depends, HTTPException
from models import Course, Enrollment, Fee, Student, User, UserRole
from routes.auth import get_current_user
from schemas import EnrollmentCreate, EnrollmentResponse
from sqlalchemy.orm import Session

router = APIRouter(prefix="/enrollments", tags=["enrollments"])

@router.post("/", response_model=EnrollmentResponse)
def enroll_course(
    enrollment_data: EnrollmentCreate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can create enrollments")
    
    student = db.query(Student).filter(Student.id == enrollment_data.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    course = db.query(Course).filter(Course.id == enrollment_data.course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    existing_enrollment = db.query(Enrollment).filter(
        Enrollment.student_id == enrollment_data.student_id,
        Enrollment.course_id == enrollment_data.course_id
    ).first()
    if existing_enrollment:
        raise HTTPException(status_code=400, detail="Student already enrolled in this course")
    
    new_enrollment = Enrollment(
        student_id=enrollment_data.student_id,
        course_id=enrollment_data.course_id
    )
    db.add(new_enrollment)
    
    # Create fee record
    new_fee = Fee(
        student_id=enrollment_data.student_id,
        course_id=enrollment_data.course_id,
        total_amount=course.fees,
        remaining_amount=course.fees
    )
    db.add(new_fee)
    
    db.commit()
    db.refresh(new_enrollment)
    
    return EnrollmentResponse.model_validate(new_enrollment)

@router.get("/student/{student_id}", response_model=list[EnrollmentResponse])
def get_student_enrollments(
    student_id: int,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    if user.role != UserRole.ADMIN and user.id != student.user_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    enrollments = db.query(Enrollment).filter(Enrollment.student_id == student_id).all()
    return [EnrollmentResponse.model_validate(e) for e in enrollments]

@router.get("/", response_model=list[EnrollmentResponse])
def get_all_enrollments(token: str = None, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can view all enrollments")
    
    enrollments = db.query(Enrollment).all()
    return [EnrollmentResponse.model_validate(e) for e in enrollments]
