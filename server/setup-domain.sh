#!/bin/bash
# Второй адрес сервера: https://api.hirbis.ru/hapi/ (старый sslip.io продолжает работать).
# Запуск на сервере:  bash /root/setup-domain.sh
# Старый файл nginx (sites-available/hirbis) и службы не трогает. Повторный запуск безопасен.
set -e
DOMAIN=api.hirbis.ru
IP=89.23.99.107
CONF=/etc/nginx/sites-available/hirbis-api
LINK=/etc/nginx/sites-enabled/hirbis-api

echo "== 1. DNS =="
NS=$(dig +short +time=5 NS hirbis.ru | head -1)
GOT=$(dig +short +time=5 A "$DOMAIN" "@$NS" | tail -1)
if [ "$GOT" != "$IP" ]; then
  echo "!!! $DOMAIN пока не показывает на $IP (получено: '$GOT'). Подожди и запусти ещё раз."
  exit 1
fi
echo "ok"

echo "== 2. сертификат (Let's Encrypt, бесплатно) =="
certbot certonly --nginx -d "$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email --keep-until-expiring \
  --deploy-hook "systemctl reload nginx"

echo "== 3. nginx =="
[ -f "$CONF" ] && cp "$CONF" "/root/hirbis-api.nginx.bak"
cat > "$CONF" <<'EOS'
server {
    server_name api.hirbis.ru;
    listen 443 ssl;
    listen [::]:443 ssl;
    ssl_certificate /etc/letsencrypt/live/api.hirbis.ru/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.hirbis.ru/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    location = / { default_type text/plain; return 200 "Hirbis server OK\n"; }
    location /hapi/ { proxy_pass http://127.0.0.1:8082; proxy_set_header Host $host; client_max_body_size 512k; }
    location / { return 404; }
}
server {
    server_name api.hirbis.ru;
    listen 80;
    listen [::]:80;
    location / { return 301 https://$host$request_uri; }
}
EOS
ln -sf "$CONF" "$LINK"
if ! nginx -t; then
  rm -f "$LINK"
  echo "!!! Ошибка в настройке — новый адрес выключен, старый работает как раньше. Пришли этот вывод в чат."
  exit 1
fi
systemctl reload nginx

echo "== 4. проверка =="
sleep 1
for D in "$DOMAIN" 89-23-99-107.sslip.io; do
  echo -n "$D: "
  curl -s -m 15 --resolve "$D:443:127.0.0.1" "https://$D/hapi/" || echo -n "!!! не отвечает"
  echo
done
echo "Если у обоих адресов \"ok\": true — готово."
