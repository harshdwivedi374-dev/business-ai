from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS fix (frontend connect करने के लिए जरूरी)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/run-ai")
def run_ai():
    return {
        "problem": "Sales dropping over last 3 days",
        "insight": "Customers are price sensitive",
        "decision": "Launch 10% discount campaign",
        "action": "✅ Campaign executed successfully"
    }