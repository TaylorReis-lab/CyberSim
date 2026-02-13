# Dockerfile para o servidor alvo (TARGET)
FROM nginx:alpine

# Instalar ferramentas de monitoramento
RUN apk add --no-cache \
    iptables \
    tcpdump \
    net-tools \
    curl \
    bash

# Configurar nginx para aceitar alto volume de conexões
COPY nginx.conf /etc/nginx/nginx.conf

# Script de monitoramento
COPY monitor.sh /usr/local/bin/monitor.sh
RUN chmod +x /usr/local/bin/monitor.sh

EXPOSE 80 443

CMD ["/bin/bash", "-c", "/usr/local/bin/monitor.sh & nginx -g 'daemon off;'"]
