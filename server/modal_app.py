# 토마스 다국어말하기연습기 — 민난어(대만어) 음성 인식 서버 (Modal, GPU)
# 모델: MediaTek-Research/Breeze-ASR-26 (Apache-2.0), transformers + T4 GPU(float16)
# 배포: GitHub Actions(.github/workflows/modal.yml)가 `modal deploy server/modal_app.py` 실행
# 주소: https://<Modal 작업공간 이름>--taigi.us-east.modal.run (지역 이름이 붙을 수 있음)   (POST /asr, 필드 audio)
import modal

MODEL = "MediaTek-Research/Breeze-ASR-26"
ALLOW = ["https://okgoodthomas.github.io", "null"]


def download():
    from huggingface_hub import snapshot_download
    snapshot_download(MODEL, ignore_patterns=["*.bin", "*.msgpack", "*.h5", "*.ot"])


image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg")
    .pip_install("torch==2.5.1", "transformers==4.46.3", "accelerate==1.1.1",
                 "huggingface_hub", "fastapi[standard]", "python-multipart", "numpy<2")
    .run_function(download)  # 모델을 이미지에 미리 넣어 깨어날 때 빨리 뜨게
)
app = modal.App("thomas-taigi-asr", image=image)


@app.cls(gpu="T4", scaledown_window=120, timeout=120, max_containers=1)
@modal.concurrent(max_inputs=4)
class ASR:
    @modal.enter()
    def load(self):
        import threading
        import torch
        from transformers import pipeline
        self.pipe = pipeline("automatic-speech-recognition", model=MODEL,
                             torch_dtype=torch.float16, device="cuda:0")
        self.lock = threading.Lock()

    @modal.asgi_app(label="taigi")
    def web(self):
        import time
        from collections import defaultdict, deque
        from fastapi import FastAPI, UploadFile, File, Request, HTTPException
        from fastapi.middleware.cors import CORSMiddleware
        from transformers.pipelines.audio_utils import ffmpeg_read

        api = FastAPI()
        api.add_middleware(CORSMiddleware, allow_origins=ALLOW, allow_methods=["GET", "POST", "OPTIONS"], allow_headers=["*"])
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

        @api.get("/")
        def root():
            return {"ok": True, "app": "thomas-taigi-asr"}

        @api.post("/asr")
        async def asr(request: Request, audio: UploadFile = File(...)):
            if request.headers.get("origin", "") not in ALLOW:
                raise HTTPException(403, "forbidden")
            ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "?").split(",")[0].strip()
            if limited(ip):
                raise HTTPException(429, "too many requests")
            data = await audio.read()
            if not data or len(data) > 2_000_000:
                raise HTTPException(400, "bad audio")
            try:
                wav = ffmpeg_read(data, 16000)
            except Exception:
                raise HTTPException(400, "bad audio")
            dur = len(wav) / 16000
            if dur > 20:
                raise HTTPException(400, "too long")
            t0 = time.time()
            with self.lock:
                out = self.pipe({"raw": wav, "sampling_rate": 16000},
                                generate_kwargs={"language": "zh", "task": "transcribe"})
            return {"text": str(out.get("text", "")).strip(), "sec": round(time.time() - t0, 2), "dur": round(dur, 2)}

        return api
