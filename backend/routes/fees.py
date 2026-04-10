from database import get_db
from fastapi import APIRouter, Depends, HTTPException
from models import Fee, FeeStatus, Student, User, UserRole
from routes.auth import get_current_user
from schemas import FeeCreate, FeeResponse, FeeUpdate
from sqlalchemy.orm import Session

router = APIRouter(prefix="/fees", tags=["fees"])

@router.post("/", response_model=FeeResponse)
def create_fee(
    fee_data: FeeCreate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can create fees")
    
    remaining = fee_data.total_amount - fee_data.paid_amount
    
    new_fee = Fee(
        student_id=fee_data.student_id,
        course_id=fee_data.course_id,
        total_amount=fee_data.total_amount,
        paid_amount=fee_data.paid_amount,
        remaining_amount=remaining,
        status=FeeStatus.PAID if remaining == 0 else FeeStatus.PARTIAL if fee_data.paid_amount > 0 else FeeStatus.PENDING
    )
    db.add(new_fee)
    db.commit()
    db.refresh(new_fee)
    
    return FeeResponse.model_validate(new_fee)

@router.get("/student/{student_id}", response_model=list[FeeResponse])
def get_student_fees(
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
    
    fees = db.query(Fee).filter(Fee.student_id == student_id).all()
    return [FeeResponse.model_validate(f) for f in fees]

@router.put("/{fee_id}", response_model=FeeResponse)
def update_fee(
    fee_id: int,
    fee_data: FeeUpdate,
    token: str = None,
    db: Session = Depends(get_db)
):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can update fees")
    
    fee = db.query(Fee).filter(Fee.id == fee_id).first()
    if not fee:
        raise HTTPException(status_code=404, detail="Fee not found")
    
    fee.paid_amount = fee_data.paid_amount
    fee.remaining_amount = fee.total_amount - fee_data.paid_amount
    
    if fee.remaining_amount == 0:
        fee.status = "paid"
    elif fee.paid_amount > 0:
        fee.status = "partial"
    else:
        fee.status = FeeStatus.PENDING
    
    db.commit()
    db.refresh(fee)
    
    return FeeResponse.model_validate(fee)

@router.get("/", response_model=list[FeeResponse])
def get_all_fees(token: str = None, db: Session = Depends(get_db)):
    user = get_current_user(token, db)
    
    if user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Only admins can view all fees")
    
    fees = db.query(Fee).all()
    return [FeeResponse.model_validate(f) for f in fees]
