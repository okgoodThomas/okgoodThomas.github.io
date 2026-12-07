# 토마스 다국어말하기연습기 — 민난어(대만어) 음성 인식 서버
# 모델: MediaTek-Research/Breeze-ASR-26 (Apache-2.0), faster-whisper(CTranslate2, int8, CPU)
import os, time, tempfile, threading
from collections import defaultdict, deque
from fastapi import FastAPI, UploadFile, File, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from faster_whisper import WhisperModel

MODEL_DIR = os.environ.get("MODEL_DIR", "/opt/taigi/model")
THREADS = int(os.environ.get("THREADS", "2"))
ALLOW = ["https://okgoodthomas.github.io", "null"]

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=ALLOW, allow_methods=["GET", "POST", "OPTIONS"], allow_headers=["*"])

model = WhisperModel(MODEL_DIR, device="cpu", compute_type="int8", cpu_threads=THREADS)
lock = threading.Lock()
hits = defaultdict(deque)

def limited(ip):
    now = time.time()
    q = hits[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= 12:
        return True
    q.append(now)
    return False

@app.get("/")
def root():
    return {"ok": True, "app": "thomas-taigi-asr"}

@app.post("/asr")
async def asr(request: Request, audio: UploadFile = File(...)):
    origin = request.headers.get("origin", "")
    if origin not in ALLOW:
        raise HTTPException(403, "forbidden")
    ip = request.headers.get("x-forwarded-for", request.client.host).split(",")[0].strip()
    if limited(ip):
        raise HTTPException(429, "too many requests")
    data = await audio.read()
    if not data or len(data) > 2_000_000:
        raise HTTPException(400, "bad audio")
    with tempfile.NamedTemporaryFile(suffix=".webm") as f:
        f.write(data)
        f.flush()
        t0 = time.time()
        with lock:
            segs, info = model.transcribe(f.name, language="zh", task="transcribe", beam_size=1,
                                          vad_filter=True, condition_on_previous_text=False,
                                          without_timestamps=True)
            if info.duration > 20:
                raise HTTPException(400, "too long")
            segs = list(segs)
            text = "".join(s.text for s in segs).strip()
    return {"text": text, "sec": round(time.time() - t0, 2), "dur": round(info.duration, 2)}
