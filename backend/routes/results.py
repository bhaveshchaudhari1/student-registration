from database import get_db
from fastapi import APIRouter, Depends, HTTPException
from models import Result, ResultStatus, Student, User, UserRole
from routes.auth import get_current_user
from schemas import ResultCreate, ResultResponse, ResultUpdate
from sqlalchemy.orm import Session

router = APIRouter(prefix="/results", tags=["results"])

@router.post("/", response_model=ResultResponse)
def create_result(
    result_data: ResultCreate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can create results")
    
    percentage = (result_data.marks / result_data.total_marks) * 100
    status = ResultStatus.PASS if percentage >= 40 else ResultStatus.FAIL
    
    new_result = Result(
        student_id=result_data.student_id,
        course_id=result_data.course_id,
        marks=result_data.marks,
        total_marks=result_data.total_marks,
        status=status
    )
    db.add(new_result)
    db.commit()
    db.refresh(new_result)
    
    return ResultResponse.model_validate(new_result)

@router.get("/student/{student_id}", response_model=list[ResultResponse])
def get_student_results(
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
    
    results = db.query(Result).filter(Result.student_id == student_id).all()
    return [ResultResponse.model_validate(r) for r in results]

@router.put("/{result_id}", response_model=ResultResponse)
def update_result(
    result_id: int,
    result_data: ResultUpdate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can update results")
    
    result = db.query(Result).filter(Result.id == result_id).first()
    if not result:
        raise HTTPException(status_code=404, detail="Result not found")
    
    result.marks = result_data.marks
    result.status = result_data.status
    
    db.commit()
    db.refresh(result)
    
    return ResultResponse.model_validate(result)

@router.get("/", response_model=list[ResultResponse])
def get_all_results(token: str = None, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can view all results")
    
    results = db.query(Result).all()
    return [ResultResponse.model_validate(r) for r in results]
