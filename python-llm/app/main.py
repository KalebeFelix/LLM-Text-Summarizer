from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.services.llm_service import LLMService

app = FastAPI(title="LLM Summarizer Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

llm_service = LLMService()

SUPPORTED_LANGUAGES = {"pt", "en", "es"}


class SummarizeRequest(BaseModel):
    text: str
    lang: str


@app.get("/")
def root():
    return {"message": "API is running"}


@app.post("/summarize")
async def summarize(data: SummarizeRequest):
    if data.lang not in SUPPORTED_LANGUAGES:
        raise HTTPException(status_code=400, detail="Language not supported")

    try:
        summary = llm_service.summarize_text(data.text, data.lang)
        return {"summary": summary}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
