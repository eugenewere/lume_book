import React, { FC } from "react";
import { Link } from "react-router-dom";
import { NAV_LINKS, ROUTES } from "../../../../constants/app";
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
      {/* Overlay backdrop - always in DOM for smooth transitions */}
      <div
        className={`fixed inset-0 z-10 bg-black transition-opacity duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-50" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu - always in DOM for smooth transitions */}
      <div
        className={`absolute inset-x-0 top-16 z-20 bg-white p-2 shadow-lg transition-all duration-300 ease-in-out dark:bg-gray-900 md:hidden ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
        id="mobile-menu"
      >
        <div className="space-y-1 px-2 pb-3 pt-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-primary-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-primary-400"
              onClick={onClose}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 px-3">
            {isAuthenticated ? (
              <Button fullWidth variant="outline" onClick={onLogout}>
                Sign Out
              </Button>
            ) : (
              <Link to={ROUTES.LOGIN}>
                <Button fullWidth onClick={onClose}>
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
