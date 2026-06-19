from pydantic import BaseModel
from typing import Optional, List

class QuestionOut(BaseModel):
    id: int
    category: str
    question: str

    class Config:
        orm_mode = True

class InterviewSessionCreate(BaseModel):
    resume_id: Optional[int]
    notes: Optional[str]
