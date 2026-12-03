import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { BRAND } from "@stocknest/brand";
import config from "../config";
import { useAuth } from "../AuthContext";
import { useTheme } from "../ThemeContext";
import ChatAssistant from "./ChatAssistant";
import CommandPalette from "./CommandPalette";
import NotificationsBell from "./NotificationsBell";
import ProductMegaMenu from "./ProductMegaMenu";
import BrandLogo from "./BrandLogo";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const { user, logout, isLoading, authError } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const megaRef = useRef(null);
  const exploreRef = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsMegaMenuOpen(false);
    setIsExploreOpen(false);
  };
  const closeProfile = () => setIsProfileOpen(false);
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    "Hi, I need help with the Zerodha educational demo."
  )}`;

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 4);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const handleGlobalKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  useEffect(() => {
    setIsMegaMenuOpen(false);
    setIsExploreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMegaMenuOpen && !isExploreOpen) return undefined;

    const handleOutside = (event) => {
      if (
        isMegaMenuOpen &&
        megaRef.current &&
        !megaRef.current.contains(event.target)
      ) {
        setIsMegaMenuOpen(false);
      }
      if (
        isExploreOpen &&
        exploreRef.current &&
        !exploreRef.current.contains(event.target)
      ) {
        setIsExploreOpen(false);
      }
    };

    const handleEsc = (event) => {
      if (event.key === "Escape") {
        setIsMegaMenuOpen(false);
        setIsExploreOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isMegaMenuOpen, isExploreOpen]);

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await logout();
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : "Logout could not be completed.");
    } finally {
      closeProfile();
      closeMenu();
      navigate("/");
    }
  };

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg border-bottom site-navbar${isScrolled ? " is-scrolled" : ""}`}
        aria-label="Primary navigation"
      >
        <div className="container p-2">
          <Link className="navbar-brand" to="/" aria-label={`${BRAND.name} home`}>
            <span className="navbar-brand-logos" aria-hidden="true">
              <BrandLogo />
              <BrandLogo compact />
            </span>
            <span className="navbar-brand-tagline">{BRAND.tagline}</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className={`collapse navbar-collapse${isMenuOpen ? " show" : ""}`}
            id="navbarSupportedContent"
          >
            <div className="navbar-content">
              <ul className="navbar-nav navbar-primary-links">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/about" onClick={closeMenu}>
                    About
                  </NavLink>
                </li>
                <li
                  className="nav-item nav-mega-item"
                  ref={megaRef}
                  onMouseEnter={() => setIsMegaMenuOpen(true)}
                  onMouseLeave={() => setIsMegaMenuOpen(false)}
                  onFocus={() => setIsMegaMenuOpen(true)}
                  onBlur={(event) => {
                    if (!megaRef.current?.contains(event.relatedTarget)) {
                      setIsMegaMenuOpen(false);
                    }
                  }}
                >
                  <div className="nav-mega-trigger">
                    <NavLink className="nav-link" to="/product" onClick={closeMenu}>
                      Product
                    </NavLink>
                    <button
                      type="button"
                      className="nav-mega-caret d-lg-none"
                      aria-label="Toggle product platforms menu"
                      aria-expanded={isMegaMenuOpen}
                      onClick={() => setIsMegaMenuOpen((open) => !open)}
                    >
                      <i
                        className={`fa-solid ${isMegaMenuOpen ? "fa-chevron-up" : "fa-chevron-down"}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <ProductMegaMenu
                    isOpen={isMegaMenuOpen}
                    onClose={() => {
                      setIsMegaMenuOpen(false);
                      closeMenu();
                    }}
                  />
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/pricing" onClick={closeMenu}>
                    Pricing
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/support" onClick={closeMenu}>
                    Support
                  </NavLink>
                </li>
                <li
                  className="nav-item nav-explore-group"
                  ref={exploreRef}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 992) setIsExploreOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth >= 992) setIsExploreOpen(false);
                  }}
                  onBlur={(event) => {
                    if (!exploreRef.current?.contains(event.relatedTarget)) {
                      setIsExploreOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="nav-link nav-explore-toggle"
                    aria-expanded={isExploreOpen}
                    aria-haspopup="menu"
                    onClick={() =>
                      setIsExploreOpen((open) =>
                        window.innerWidth >= 992 ? true : !open
                      )
                    }
                  >
                    <span>Explore</span>
                    <i
                      className={`fa-solid ${isExploreOpen ? "fa-chevron-up" : "fa-chevron-down"} ms-1`}
                      aria-hidden="true"
                    />
                  </button>
                  <ul
                    className={`nav-explore-list${isExploreOpen ? " is-open" : ""}`}
                    role="menu"
                    aria-label="Explore"
                  >
                    <li role="none">
                      <NavLink className="nav-link nav-link-compact" role="menuitem" to="/markets" onClick={closeMenu}>
                        Markets
                      </NavLink>
                    </li>
                    <li role="none">
                      <NavLink className="nav-link nav-link-compact" role="menuitem" to="/calculators" onClick={closeMenu}>
                        Calculators
                      </NavLink>
                    </li>
                    <li role="none">
                      <NavLink className="nav-link nav-link-compact" role="menuitem" to="/learn" onClick={closeMenu}>
                        Learn
                      </NavLink>
                    </li>
                    <li role="none">
                      <NavLink className="nav-link nav-link-compact" role="menuitem" to="/compare" onClick={closeMenu}>
                        Compare
                      </NavLink>
                    </li>
                  </ul>
                </li>
              </ul>
              <ul className="navbar-nav navbar-utility-links">
                <li className="nav-item">
                  <button
                    type="button"
                    className="nav-link nav-link-chat"
                    aria-label="Open AI assistant chat"
                    title="AI Assistant"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setIsChatOpen(true);
                      closeMenu();
                    }}
                  >
                    <img
                      className="nav-assistant-image"
                      src="/media/images/tradebuddy-avatar.png"
                      alt=""
                    />
                    <span>AI Assistant</span>
                  </button>
                </li>
                <li className="nav-item">
                  <a
                    className="nav-link nav-link-whatsapp"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open WhatsApp with a support message and choose a recipient"
                    title="WhatsApp"
                    onClick={closeMenu}
                  >
                    <img
                      className="nav-whatsapp-image"
                      src="/media/images/whatsapp-mark.png"
                      alt=""
                    />
                    <span>WhatsApp</span>
                  </a>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="nav-link nav-link-search"
                    aria-label="Open quick search (Ctrl+K)"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setIsCommandOpen(true);
                      closeMenu();
                    }}
                  >
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                    <span className="nav-search-label">Search</span>
                    <kbd className="nav-kbd d-none d-lg-inline-block">Ctrl K</kbd>
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="nav-link theme-toggle"
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    aria-pressed={theme === "dark"}
                    onClick={toggleTheme}
                  >
                    <i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
                    <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
                  </button>
                </li>
                {!isLoading && !user && (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link nav-link-login" to="/login" onClick={closeMenu}>
                        Login
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link nav-link-account" to="/signup" onClick={closeMenu}>
                        Open account
                      </NavLink>
                    </li>
                  </>
                )}
                {user && <NotificationsBell user={user} />}
                {user && (
                  <li className="nav-item profile-menu">
                    <button
                      type="button"
                      className="nav-link nav-link-profile"
                      aria-label={`Account menu for ${user.name}`}
                      title={user.name}
                      aria-expanded={isProfileOpen}
                      aria-haspopup="menu"
                      onClick={() => setIsProfileOpen((open) => !open)}
                    >
                      <span className="nav-avatar" aria-hidden="true">{initials || "U"}</span>
                      <span className="profile-menu-name">{user.name}</span>
                    </button>
                    {isProfileOpen && (
                      <div className="profile-dropdown" role="menu">
                        <a role="menuitem" href={config.dashboardUrl} onClick={closeProfile}>
                          Dashboard
                        </a>
                        <button type="button" role="menuitem" onClick={handleLogout}>
                          Log out
                        </button>
                      </div>
                    )}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <ChatAssistant
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={(path) => navigate(path)}
        onToggleTheme={toggleTheme}
        onOpenAssistant={() => setIsChatOpen(true)}
        isAuthenticated={Boolean(user)}
        theme={theme}
      />
      {(authError || logoutError) && (
        <p className="navbar-auth-error" role="alert">{logoutError || authError}</p>
      )}
    </>
  );
}

export default Navbar;
