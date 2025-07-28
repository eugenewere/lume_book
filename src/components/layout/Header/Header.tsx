import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Sparkles, Code, User } from "lucide-react";
import { APP_NAME, NAV_LINKS, ROUTES } from "../../../constants/app.constants";
import { Button } from "../../ui";
import Logo from "../../../assets/images/logos/Whimsy_logo_squre_transparent.png";
import { useSelector } from "react-redux";
import { authSelectors } from "../../../store/auth/auth.selectors";
import { useAppDispatch } from "../../../store";
import { authThunkActions } from "../../../store/auth/auth-builders/auth.thunk-builder";
import { MobileMenu } from "./Menu/MobileMenu";
import { CartButton } from "./CartButton";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAuthenticated = useSelector(authSelectors.selectIsAuthenticated);
  const dispatch = useAppDispatch();
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  // Close mobile menu on scroll and handle body overflow
  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        headerRef.current &&
        mobileMenuRef.current &&
        !headerRef.current.contains(event.target as Node) &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(!isMenuOpen);
  }, [isMenuOpen]);

  const handleLogout = useCallback(() => {
    dispatch(authThunkActions.logoutThunk());
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200/20 dark:border-gray-700/20 shadow-lg shadow-black/5"
            : "bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm"
        }`}
      >
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-40"></div>

        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute top-0 right-1/3 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl animate-float-delayed"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo and navigation together on the left */}
            <div className="flex items-center space-x-4 lg:space-x-8">
              {/* Logo and site name */}
              <div className="flex-shrink-0 group">
                <Link
                  to={ROUTES.HOME}
                  className="flex items-center space-x-2 lg:space-x-3 transition-all duration-300 hover:scale-105"
                >
                  <div className="relative">
                    <img
                      src={Logo}
                      alt={`${APP_NAME} logo`}
                      className="h-8 w-8 lg:h-9 lg:w-9 transition-all duration-300 group-hover:rotate-12"
                    />
                    {/* Subtle glow effect */}
                    <div className="absolute inset-0 bg-primary-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg lg:text-xl font-bold bg-gradient-to-r from-primary-600 via-primary-700 to-blue-600 dark:from-primary-400 dark:via-primary-500 dark:to-blue-400 bg-clip-text text-transparent transition-all duration-300">
                      {APP_NAME}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300 -mt-1">
                      AI Stories
                    </span>
                  </div>
                </Link>
              </div>

              {/* Desktop navigation */}
              <nav className="hidden md:block">
                <ul className="flex items-center space-x-1">
                  {NAV_LINKS.filter(link => !(link.authRequired && !isAuthenticated)).map((link, _index) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="relative px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 
                               transition-all duration-300 rounded-full hover:text-primary-600 dark:hover:text-primary-400
                               hover:bg-gray-50/50 dark:hover:bg-gray-800/50 backdrop-blur-sm
                               group"
                      >
                        <span className="relative z-10">{link.label}</span>

                        {/* Animated background */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-r from-primary-500/10 to-blue-500/10 
                                     rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out`}
                        ></div>

                        {/* Hover indicator */}
                        <div
                          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 
                                     bg-gradient-to-r from-primary-500 to-blue-500 rounded-full
                                     group-hover:w-3/4 transition-all duration-300 ease-out`}
                        ></div>

                        {/* Sparkle effect on hover */}
                        <Sparkles
                          className={`absolute top-1 right-1 h-3 w-3 text-primary-500 opacity-0 
                                          group-hover:opacity-100 transition-all duration-300 delay-100
                                          animate-pulse`}
                        />
                      </Link>
                    </li>
                  ))}

                  {/* Development-only Sandbox link */}
                  {import.meta.env.DEV && (
                    <li>
                      <Link
                        to={ROUTES.SANDBOX}
                        className="relative px-3 py-1.5 text-xs font-medium text-orange-600 dark:text-orange-400
                               transition-all duration-300 rounded-full hover:text-orange-700 dark:hover:text-orange-300
                               hover:bg-orange-50/50 dark:hover:bg-orange-900/20 backdrop-blur-sm
                               border border-orange-300/50 dark:border-orange-600/50 hover:border-orange-500/70
                               group ml-2"
                        title="Development Sandbox - Design System Components"
                      >
                        <span className="relative z-10 flex items-center gap-1">
                          <Code className="h-3 w-3" />
                          DEV
                        </span>

                        {/* Animated background */}
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 
                                   rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out"
                        ></div>

                        {/* Pulse animation */}
                        <div
                          className="absolute inset-0 border border-orange-400/30 rounded-full 
                                   animate-ping group-hover:animate-none"
                        ></div>
                      </Link>
                    </li>
                  )}
                </ul>
              </nav>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Cart Button */}
              <CartButton />

              {isAuthenticated ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleLogout}
                  className="relative overflow-hidden border-gray-300/50 dark:border-gray-600/50 
                           backdrop-blur-sm hover:border-primary-500/50 dark:hover:border-primary-400/50
                           hover:bg-primary-50/50 dark:hover:bg-primary-900/20
                           transition-all duration-300 group"
                >
                  <span className="relative z-10">Sign Out</span>
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-blue-500/10 
                                scale-0 group-hover:scale-100 transition-transform duration-300 ease-out rounded-md"
                  ></div>
                </Button>
              ) : (
                <Link to={ROUTES.LOGIN}>
                  <Button
                    size="sm"
                    className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-blue-600 
                             hover:from-primary-700 hover:to-blue-700 shadow-lg hover:shadow-primary-500/25
                             transform hover:scale-105 transition-all duration-300 ease-out
                             border-0 backdrop-blur-sm group"
                  >
                    <span className="relative z-10 font-medium">Sign In</span>

                    {/* Animated shine effect */}
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                  skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
                    ></div>

                    {/* Subtle glow */}
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-blue-400/20 
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md blur-sm"
                    ></div>
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center space-x-2">
              <CartButton />
              {/* Authenticated user indicator */}
              {isAuthenticated && (
                <div
                  className="flex items-center space-x-1 px-2 py-1 bg-primary-50/80 dark:bg-primary-900/30 
                               border border-primary-200/50 dark:border-primary-700/50 rounded-full backdrop-blur-sm"
                >
                  <User className="w-3 h-3 text-primary-600 dark:text-primary-400" />
                  <span className="text-xs font-medium text-primary-700 dark:text-primary-300">
                    Signed In
                  </span>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMenu}
                aria-controls="mobile-menu"
                aria-expanded={isMenuOpen}
                className="relative p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white
                         hover:bg-gray-100/50 dark:hover:bg-gray-800/50 backdrop-blur-sm
                         transition-all duration-300 rounded-full group"
              >
                <span className="sr-only">
                  {isMenuOpen ? "Close menu" : "Open menu"}
                </span>

                {/* Animated menu icon */}
                <div className="relative w-6 h-6">
                  <Menu
                    className={`absolute inset-0 transition-all duration-300 ease-out ${
                      isMenuOpen
                        ? "opacity-0 rotate-180 scale-0"
                        : "opacity-100 rotate-0 scale-100"
                    }`}
                  />
                  <X
                    className={`absolute inset-0 transition-all duration-300 ease-out ${
                      isMenuOpen
                        ? "opacity-100 rotate-0 scale-100"
                        : "opacity-0 -rotate-180 scale-0"
                    }`}
                  />
                </div>

                {/* Background ripple effect */}
                <div
                  className="absolute inset-0 bg-primary-500/10 rounded-full scale-0 
                              group-hover:scale-110 transition-transform duration-300 ease-out"
                ></div>
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Mobile Menu - positioned relative to header */}
        <div ref={mobileMenuRef}>
          <MobileMenu
            isAuthenticated={isAuthenticated}
            isOpen={isMenuOpen}
            onClose={closeMenu}
            onLogout={handleLogout}
          />
        </div>
      </header>
    </>
  );
};
