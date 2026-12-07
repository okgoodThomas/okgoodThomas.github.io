#!/bin/bash
# 토마스 다국어말하기연습기 — 민난어 음성 인식 서버 자동 설치 (Ubuntu 22.04/24.04, Oracle Ampere A1)
# 사용: 서버를 만들 때 cloud-init 스크립트로 넣거나, sudo bash install.sh
set -u
LOG=/var/log/taigi-install.log
exec > >(tee -a "$LOG") 2>&1
echo "=== 시작 $(date) ==="
export DEBIAN_FRONTEND=noninteractive
export HOME=${HOME:-/root}
APT="apt-get -y -o DPkg::Lock::Timeout=900"
echo iptables-persistent iptables-persistent/autosave_v4 boolean true | debconf-set-selections
echo iptables-persistent iptables-persistent/autosave_v6 boolean true | debconf-set-selections
BASE=/opt/taigi
SRC=https://okgoodthomas.github.io/server
mkdir -p $BASE /var/www/taigi
echo "설치 중… (15~40분)" > /var/www/taigi/status.txt

# 0) 메모리 여유용 스왑 4GB
if [ ! -f /swapfile ]; then fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile && echo '/swapfile none swap sw 0 0' >> /etc/fstab; fi

# 1) 기본 패키지
$APT update
$APT install python3-venv python3-pip ffmpeg curl debian-keyring debian-archive-keyring apt-transport-https gnupg iptables-persistent

# 2) 방화벽: 80, 443 열기 (Oracle 우분투 기본 규칙은 막혀 있음)
iptables -C INPUT -p tcp --dport 80 -j ACCEPT 2>/dev/null || iptables -I INPUT 5 -p tcp -m state --state NEW --dport 80 -j ACCEPT
iptables -C INPUT -p tcp --dport 443 -j ACCEPT 2>/dev/null || iptables -I INPUT 5 -p tcp -m state --state NEW --dport 443 -j ACCEPT
netfilter-persistent save || true

# 3) Caddy (자동 HTTPS)
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  $APT update && $APT install caddy
fi
IP=$(curl -s https://api.ipify.org || curl -s https://ifconfig.me)
DOMAIN="${IP//./-}.sslip.io"
cat > /etc/caddy/Caddyfile <<EOF
$DOMAIN {
  handle /status.txt {
    root * /var/www/taigi
    file_server
  }
  handle {
    reverse_proxy 127.0.0.1:8000
  }
}
EOF
systemctl restart caddy

# 4) 파이썬 환경
python3 -m venv $BASE/venv
. $BASE/venv/bin/activate
pip install -U pip
pip install faster-whisper fastapi "uvicorn[standard]" python-multipart huggingface_hub
curl -fsSL $SRC/app.py -o $BASE/app.py

# 5) 모델: 공식 Breeze-ASR-26 을 int8 로 변환, 실패하면 미리 변환된 버전 사용
echo "모델 준비 중… (가장 오래 걸려요)" > /var/www/taigi/status.txt
if [ ! -f $BASE/model/model.bin ]; then
  pip install torch --index-url https://download.pytorch.org/whl/cpu && pip install transformers ctranslate2 && \
  ( ct2-transformers-converter --model MediaTek-Research/Breeze-ASR-26 --output_dir $BASE/model --quantization int8 \
      --copy_files tokenizer.json preprocessor_config.json --force \
    || ct2-transformers-converter --model MediaTek-Research/Breeze-ASR-26 --output_dir $BASE/model --quantization int8 --force ) || true
fi
if [ ! -f $BASE/model/model.bin ]; then
  python - <<'PYX'
from huggingface_hub import snapshot_download
snapshot_download("shooding/taiwan-breeze-asr-26", local_dir="/opt/taigi/model")
PYX
fi
pip uninstall -y torch transformers >/dev/null 2>&1 || true

# 6) 서비스 등록
CPUS=$(nproc)
cat > /etc/systemd/system/taigi-asr.service <<EOF
[Unit]
Description=Thomas Taigi ASR
After=network.target
[Service]
WorkingDirectory=$BASE
Environment=MODEL_DIR=$BASE/model
Environment=THREADS=$CPUS
ExecStart=$BASE/venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000 --workers 1
Restart=always
[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now taigi-asr
OK=0
for i in $(seq 1 60); do
  if curl -s 127.0.0.1:8000/ | grep -q ok; then OK=1; break; fi
  sleep 10
done
if [ $OK = 1 ]; then
  echo "완료! 주소: https://$DOMAIN" > /var/www/taigi/status.txt
else
  echo "서비스 시작 실패 — /var/log/taigi-install.log 확인" > /var/www/taigi/status.txt
fi
echo "=== 끝 $(date) — https://$DOMAIN ==="
