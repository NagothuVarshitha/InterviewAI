from pydantic import BaseModel
from typing import Optional

class ResumeOut(BaseModel):
    id: int
    filename: str
    extracted_text: Optional[str]

    class Config:
        orm_mode = True
