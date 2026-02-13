#!/bin/bash

# Script de monitoramento para o servidor alvo
LOG_FILE="/var/log/nginx/ddos_monitor.log"

echo "=== Monitor de DDoS Iniciado ===" > $LOG_FILE
echo "Timestamp: $(date)" >> $LOG_FILE
echo "IP do Container: $(hostname -i)" >> $LOG_FILE
echo "=================================" >> $LOG_FILE

# Função para monitorar conexões
monitor_connections() {
    while true; do
        TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
        CONNECTIONS=$(netstat -an | grep :80 | wc -l)
        ESTABLISHED=$(netstat -an | grep :80 | grep ESTABLISHED | wc -l)
        SYN_RECV=$(netstat -an | grep :80 | grep SYN_RECV | wc -l)
        
        echo "[$TIMESTAMP] Total: $CONNECTIONS | Estabelecidas: $ESTABLISHED | SYN_RECV: $SYN_RECV" >> $LOG_FILE
        
        # Alerta se houver muitas conexões SYN_RECV (possível SYN flood)
        if [ $SYN_RECV -gt 100 ]; then
            echo "[$TIMESTAMP] ALERTA: Possível SYN Flood detectado! SYN_RECV: $SYN_RECV" >> $LOG_FILE
        fi
        
        sleep 5
    done
}

# Executar monitoramento em background
monitor_connections &

echo "Monitor iniciado. Logs em $LOG_FILE"
