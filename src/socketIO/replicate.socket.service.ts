import { Socket } from "socket.io-client";
import socketIOService from "./socketIOService";
import { REPLICATE_SOCKET_EVENTS } from "../constants/socket-io.constants";

interface ImageGenerationParams {
  pageId?: string;
  orderId: string;
  prompt?: string;
  childImageUrl?: string;
  requestId?: string;
}

interface ImageGenerationResponse {
  imageUrl: string;
  pageId?: string;
  requestId?: string;
  status: "success" | "error";
  message?: string;
}

class ReplicateSocketService {
  private socketService = socketIOService;

  public generateCoverImage(callback: (data: any) => void) {
    this.socketService.on(
      REPLICATE_SOCKET_EVENTS.GENERATE_COVER_IMAGE,
      callback
    );
  }

  public removeCoverImageListener(callback: (data: any) => void) {
    this.socketService.off(
      REPLICATE_SOCKET_EVENTS.GENERATE_COVER_IMAGE,
      callback
    );
  }

  //   requestImageGeneration(params: ImageGenerationParams) {
  //     this.socketService.emit("request_image_generation", params);
  //   }

  //   onImageGenerated(callback: (data: ImageGenerationResponse) => void) {
  //     this.socketService.on("image_generated", callback);
  //   }

  //   offImageGenerated(callback: (data: ImageGenerationResponse) => void) {
  //     this.socketService.off("image_generated", callback);
  //   }

  //   onImageGenerationError(callback: (data: ImageGenerationResponse) => void) {
  //     this.socketService.on("image_generation_error", callback);
  //   }

  //   offImageGenerationError(callback: (data: ImageGenerationResponse) => void) {
  //     this.socketService.off("image_generation_error", callback);
  //   }
}

export default new ReplicateSocketService();
