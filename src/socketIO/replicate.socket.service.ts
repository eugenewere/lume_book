import socketIOService from "./socketIOService";
import { REPLICATE_SOCKET_EVENTS } from "../constants/socket-io.constants";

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

  public generatePartialImage(callback: (data: any) => void) {
    this.socketService.on(
      REPLICATE_SOCKET_EVENTS.GENERATE_PARTIAL_STORY_IMAGE,
      callback
    );
  }

  public removePartialImageListener(callback: (data: any) => void) {
    this.socketService.off(
      REPLICATE_SOCKET_EVENTS.GENERATE_PARTIAL_STORY_IMAGE,
      callback
    );
  }

  public generateFullImage(callback: (data: any) => void) {
    this.socketService.on(
      REPLICATE_SOCKET_EVENTS.GENERATE_FULL_STORY_IMAGE,
      callback
    );
  }

  public removeFullImageListener(callback: (data: any) => void) {
    this.socketService.off(
      REPLICATE_SOCKET_EVENTS.GENERATE_FULL_STORY_IMAGE,
      callback
    );
  }
}

export default new ReplicateSocketService();
