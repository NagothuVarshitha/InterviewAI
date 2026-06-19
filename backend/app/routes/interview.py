from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.gemini_client import send_prompt

router = APIRouter()

@router.post("/generate")
def generate_questions(topic: dict, db: Session = Depends(get_db)):
    # topic expected: {"resume_text": "..."}
    resume_text = topic.get("resume_text", "")
    if not resume_text:
        raise HTTPException(status_code=400, detail="resume_text is required")
    prompt = f"Generate HR, technical, and project-based interview questions for this resume:\n{resume_text[:1000]}"
    resp = send_prompt(prompt)
    return {"generated": resp}

@router.post("/feedback")
def feedback(answer: dict):
    # answer: {"question": "...", "answer": "..."}
    q = answer.get("question", "")
    a = answer.get("answer", "")
    prompt = f"Provide constructive feedback on this answer. Question: {q}\nAnswer: {a}"
    resp = send_prompt(prompt)
    return {"feedback": resp}
