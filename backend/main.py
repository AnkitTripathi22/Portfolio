"""
Convenience entrypoint proxying to app.main:app
Allows running both:
  - uvicorn app.main:app --reload
  - uvicorn main:app --reload
  - python main.py
"""
import uvicorn
from app.main import app

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

