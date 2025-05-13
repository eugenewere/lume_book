import { sessionStorage } from "../utils/session-storage.utils";
import { ChildProfile } from "../types/child/child.types";

/**
 * Keys for storing temporary profile data
 */
export const TEMP_PROFILE_KEYS = {
  CHILD_PROFILE: "whimsy_temp_child_profile",
};

/**
 * Service for managing temporary child profiles using session storage
 */
export class TempProfileStorageService {
  private static instance: TempProfileStorageService;

  private constructor() {
    // Private constructor to enforce singleton pattern
  }

  /**
   * Get the singleton instance
   */
  public static getInstance(): TempProfileStorageService {
    if (!TempProfileStorageService.instance) {
      TempProfileStorageService.instance = new TempProfileStorageService();
    }
    return TempProfileStorageService.instance;
  }

  /**
   * Save a child profile to temporary storage
   */
  public saveChildProfile(profile: ChildProfile): void {
    sessionStorage.save(TEMP_PROFILE_KEYS.CHILD_PROFILE, profile);
  }

  /**
   * Retrieve the child profile from temporary storage
   */
  public getChildProfile(): ChildProfile | null {
    return sessionStorage.get<ChildProfile>(TEMP_PROFILE_KEYS.CHILD_PROFILE);
  }

  /**
   * Check if a temporary child profile exists
   */
  public hasChildProfile(): boolean {
    return sessionStorage.has(TEMP_PROFILE_KEYS.CHILD_PROFILE);
  }

  /**
   * Clear the temporary child profile
   */
  public clearChildProfile(): void {
    sessionStorage.remove(TEMP_PROFILE_KEYS.CHILD_PROFILE);
  }
}

// Export a default instance for easy import
export const tempProfileStorage = TempProfileStorageService.getInstance();
