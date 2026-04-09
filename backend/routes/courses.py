from database import get_db
from fastapi import APIRouter, Depends, HTTPException, status
from models import Course, User, UserRole
from routes.auth import get_current_user
from schemas import CourseCreate, CourseResponse, CourseUpdate
from sqlalchemy.orm import Session

router = APIRouter(prefix="/courses", tags=["courses"])

@router.post("/", response_model=CourseResponse)
def create_course(
    course_data: CourseCreate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can create courses")
    
    existing_course = db.query(Course).filter(Course.name == course_data.name).first()
    if existing_course:
        raise HTTPException(status_code=400, detail="Course already exists")
    
    new_course = Course(
        name=course_data.name,
        description=course_data.description,
        fees=course_data.fees,
        duration=course_data.duration
    )
    db.add(new_course)
    db.commit()
    db.refresh(new_course)
    
    return CourseResponse.model_validate(new_course)

@router.get("/", response_model=list[CourseResponse])
def get_all_courses(db: Session = Depends(get_db)):
    courses = db.query(Course).all()
    return [CourseResponse.model_validate(c) for c in courses]

@router.get("/{course_id}", response_model=CourseResponse)
def get_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    return CourseResponse.model_validate(course)

@router.put("/{course_id}", response_model=CourseResponse)
def update_course(
    course_id: int,
    course_data: CourseUpdate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can update courses")
    
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    if course_data.name:
        course.name = course_data.name
    if course_data.description:
        course.description = course_data.description
    if course_data.fees:
        course.fees = course_data.fees
    if course_data.duration:
        course.duration = course_data.duration
    
    db.commit()
    db.refresh(course)
    
    return CourseResponse.model_validate(course)

@router.delete("/{course_id}")
def delete_course(
    course_id: int,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can delete courses")
    
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    db.delete(course)
    db.commit()
    
    return {"message": "Course deleted successfully"}
