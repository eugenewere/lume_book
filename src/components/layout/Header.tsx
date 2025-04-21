import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { APP_NAME, NAV_LINKS, ROUTES } from "../../constants/app";
import { Button } from "../ui/Button";
import Logo from "../../assets/images/logos/Whimsy_logo_squre_transparent.png";
import { useSelector } from "react-redux";
import { authSelectors } from "../../store/auth/auth.selectors";
import { useAppDispatch } from "../../store";
import { authThunkActions } from "../../store/auth/auth-builders/auth.thunk-builder";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = useCallback(() => {
    dispatch(authThunkActions.logoutThunk());
  }, [dispatch]);

  return (
    <header
      className={`sticky top-0 z-50 shadow-sm transition-colors duration-300 ${
        scrolled ? "bg-blue-50 dark:bg-blue-900" : "bg-white dark:bg-gray-900"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and site name */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img
                src={Logo}
                alt={`${APP_NAME} logo`}
                className="h-8 w-8 mr-2"
              />
              <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                {APP_NAME}
              </span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-700 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            {isAuthenticated ? (
              <Button size="sm" variant="outline" onClick={handleLogout}>
                Sign Out
              </Button>
            ) : (
              <Link to={ROUTES.LOGIN}>
                <Button size="sm">Sign In</Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
              onClick={toggleMenu}
            >
              <span className="sr-only">
                {isMenuOpen ? "Close menu" : "Open menu"}
              </span>
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          className="absolute inset-x-0 top-16 z-10 origin-top transform bg-white p-2 transition dark:bg-gray-900 md:hidden"
          id="mobile-menu"
        >
          <div className="space-y-1 px-2 pb-3 pt-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-primary-600 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-primary-400"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 px-3">
              {isAuthenticated ? (
                <Button fullWidth variant="outline" onClick={handleLogout}>
                  Sign Out
                </Button>
              ) : (
                <Link to={ROUTES.LOGIN}>
                  <Button fullWidth onClick={() => setIsMenuOpen(false)}>
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
