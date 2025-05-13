// src/services/sessionStorage/SessionStorageService.ts

/**
 * Singleton class for managing session storage with type safety
 */
export class SessionStorage {
  private static instance: SessionStorage;

  private constructor() {
    // Private constructor to prevent direct instantiation
  }

  /**
   * Get the singleton instance
   */
  public static getInstance(): SessionStorage {
    if (!SessionStorage.instance) {
      SessionStorage.instance = new SessionStorage();
    }
    return SessionStorage.instance;
  }

  /**
   * Save data to session storage
   * @param key Storage key
   * @param data Data to store
   */
  public save<T>(key: string, data: T): void {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(
        `Failed to save data to session storage (key: ${key}):`,
        error
      );
    }
  }

  /**
   * Retrieve data from session storage
   * @param key Storage key
   * @returns The stored data or null if not found
   */
  public get<T>(key: string): T | null {
    try {
      const data = window.sessionStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(
        `Failed to retrieve data from session storage (key: ${key}):`,
        error
      );
      return null;
    }
  }

  /**
   * Remove data from session storage
   * @param key Storage key
   */
  public remove(key: string): void {
    try {
      window.sessionStorage.removeItem(key);
    } catch (error) {
      console.error(
        `Failed to remove data from session storage (key: ${key}):`,
        error
      );
    }
  }

  /**
   * Check if data exists in session storage
   * @param key Storage key
   * @returns True if data exists, false otherwise
   */
  public has(key: string): boolean {
    return !!window.sessionStorage.getItem(key);
  }

  /**
   * Clear all session storage data
   */
  public clear(): void {
    try {
      window.sessionStorage.clear();
    } catch (error) {
      console.error("Failed to clear session storage:", error);
    }
  }
}

// Export a default instance for easy import
export const sessionStorage = SessionStorage.getInstance();
