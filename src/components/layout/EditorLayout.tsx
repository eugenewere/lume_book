import { ReactNode } from "react";
import { Footer } from "./Footer/Footer";

interface EditorLayoutProps {
  children: ReactNode;
}

/**
 * Editor Layout component that wraps the editor page
 * Includes only footer (no header) for distraction-free editing
 */
export const EditorLayout = ({ children }: EditorLayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
