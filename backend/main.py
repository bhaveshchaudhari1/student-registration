import os

from database import Base, engine
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from models import Course, Enrollment, Fee, Result, Student, User
from routes import auth, courses, enrollments, fees, results, students

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Media Computer - Student Management API",
    description="API for managing students, courses, enrollments, and fees",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify allowed origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(auth.router)
app.include_router(students.router)
app.include_router(courses.router)
app.include_router(enrollments.router)
app.include_router(fees.router)
app.include_router(results.router)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to Media Computer Student Management API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
