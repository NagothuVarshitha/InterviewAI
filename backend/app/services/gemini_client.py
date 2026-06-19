"""
Very small Gemini API client placeholder.
Replace implementation with official Google Gemini client when available.
"""
import os
import requests
from app.config import GEMINI_API_KEY

BASE_URL = "https://api.gemini.example/v1"  # placeholder

def send_prompt(prompt: str) -> str:
    """Send prompt to Gemini and return text response.

    This is a placeholder using `requests`. In interviews, explain that
    this is where you'd call Gemini REST or SDK with `GEMINI_API_KEY`.
    """
    headers = {"Authorization": f"Bearer {GEMINI_API_KEY}", "Content-Type": "application/json"}
    payload = {"prompt": prompt}
    # NOTE: Replace with the actual Gemini endpoint and payload format
    resp = requests.post(f"{BASE_URL}/generate", json=payload, headers=headers, timeout=30)
    if resp.status_code == 200:
        return resp.json().get("text", "")
    return f"Error: {resp.status_code}"
