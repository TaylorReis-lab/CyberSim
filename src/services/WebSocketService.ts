// Serviço WebSocket simplificado
// Em produção, conectaria a um servidor real para monitorar containers

export interface WebSocketMessage {
  type: 'attack_log' | 'container_status' | 'terminal_output' | 'error';
  data: Record<string, unknown>;
  timestamp: string;
}

class WebSocketService {
  private listeners: Map<string, ((data: Record<string, unknown>) => void)[]> = new Map();

  public on(event: string, callback: (data: Record<string, unknown>) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  public off(event: string, callback: (data: Record<string, unknown>) => void) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      const index = eventListeners.indexOf(callback);
      if (index > -1) {
        eventListeners.splice(index, 1);
      }
    }
  }

  public send(message: WebSocketMessage) {
    console.log('[WS] Message:', message.type);
  }

  public disconnect() {
    this.listeners.clear();
  }
}

export const webSocketService = new WebSocketService();
