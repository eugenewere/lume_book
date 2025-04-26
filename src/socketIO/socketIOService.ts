import { io, Socket } from "socket.io-client";
import store from "../store";

export class SocketIOService {
  private socket: Socket | null = null;
  private static instance: SocketIOService;

  private constructor() {
    this.buildNewConnection();
  }

  private buildNewConnection() {
    try {
      const apiUrl =
        import.meta.env.MODE === "development"
          ? import.meta.env.VITE_APP_DEVELOPMENT_BASE_URL
          : import.meta.env.VITE_APP_PRODUCTION_BASE_URL;
      const serverUrl = apiUrl?.replace(/\/api.*$/, "");
      console.log("Connecting to Socket.IO server at:", serverUrl);

      this.socket = io(serverUrl, {
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        transports: ["websocket", "polling"],
        withCredentials: true,
        path: "/socket.io",
      });

      this.socket.on("connect", () => {
        console.log("Connected to socket");
        const userId = store.getState().auth.user?.appUserId;

        if (userId) {
          this.identifyUser(userId);
        }
      });

      this.socket.on("identify", (data: any) => {
        console.log("Identified user to socket server:", data);
      });

      this.socket.on("connect_error", (error) => {
        console.error("Socket connection error:", error);
      });

      this.socket.on("disconnect", (reason) => {
        console.log("Socket disconnected:", reason);
      });
    } catch (error) {
      console.error("Socket initialization error:", error);
    }
  }

  getSocketInstance() {
    if (!this.socket) {
      this.buildNewConnection();
      return;
    }
    return this.socket;
  }

  identifyUser(userId: string) {
    if (!this.socket?.connected) {
      console.log("Socket not connected, can't identify user");
      return;
    }

    this.socket.emit("identify", { userId });
  }

  on(event: string, callback: (data: any) => void) {
    this.socket?.on(event, callback);
  }

  off(event: string, callback: (data: any) => void) {
    this.socket?.off(event, callback);
  }

  emit(event: string, data: any) {
    this.socket?.emit(event, data);
  }

  disconnect() {
    this.socket?.disconnect();
  }

  public static getInstance(): SocketIOService {
    if (!SocketIOService.instance) {
      SocketIOService.instance = new SocketIOService();
    }
    return SocketIOService.instance;
  }
}

export default SocketIOService.getInstance();
