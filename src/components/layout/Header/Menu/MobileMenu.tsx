import React, { FC } from "react";
import { Link } from "react-router-dom";
import { NAV_LINKS, ROUTES } from "../../../../constants/app.constants";
import { Button } from "../../../../components/ui/Button";
import { useScrollLock } from "../../../../hooks/useScrollLock";

interface MobileMenuProps {
  isAuthenticated: boolean;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export const MobileMenu: FC<MobileMenuProps> = ({
  isAuthenticated,
  isOpen,
  onClose,
  onLogout,
}) => {
  useScrollLock(isOpen);
  return (
    <>
      {/* Overlay backdrop - enhanced with glassmorphism */}
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ease-in-out md:hidden z-[60] ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu - positioned above backdrop with glassmorphism design */}
      <div
        className={`absolute inset-x-0 top-16 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border border-gray-200/20 dark:border-gray-700/20 mx-4 rounded-xl shadow-xl shadow-black/10 transition-all duration-300 ease-in-out md:hidden z-[70] ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
        id="mobile-menu"
      >
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-xl"></div>

        <div className="relative space-y-1 p-6">
          {NAV_LINKS.filter(link => !(link.authRequired && !isAuthenticated)).map((link, index) => (
            <Link
              key={link.href}
              to={link.href}
              className="block rounded-lg px-4 py-3 text-base font-medium text-gray-700 dark:text-gray-300 
                       hover:bg-gray-100/50 dark:hover:bg-gray-800/50 hover:text-primary-600 dark:hover:text-primary-400
                       transition-all duration-200 backdrop-blur-sm
                       border border-transparent hover:border-gray-200/30 dark:hover:border-gray-700/30"
              onClick={onClose}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-6 pt-4 border-t border-gray-200/30 dark:border-gray-700/30">
            {isAuthenticated ? (
              <Button
                fullWidth
                variant="outline"
                onClick={onLogout}
                className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-300/50 dark:border-gray-600/50 
                         hover:bg-primary-50/80 dark:hover:bg-primary-900/30 hover:border-primary-500/50 dark:hover:border-primary-400/50
                         transition-all duration-300"
              >
                Sign Out
              </Button>
            ) : (
              <Link to={ROUTES.LOGIN}>
                <Button
                  fullWidth
                  onClick={onClose}
                  className="bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-700 hover:to-blue-700
                           shadow-lg hover:shadow-primary-500/25 border-0 backdrop-blur-sm
                           transition-all duration-300"
                >
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
