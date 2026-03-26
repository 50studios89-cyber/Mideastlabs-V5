import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.gif";
import LanguageSwitcher from "./LanguageSwitcher";
import { useContactSettings } from "@/hooks/useContactSettings";

interface NavItem {
  labelKey: string;
  href: string;
  subItems?: {
    labelKey: string;
    href: string;
  }[];
}

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRTL = i18n.language === "ar";

  const { data: contactSettings } = useContactSettings();
  const phone = contactSettings?.phone || "+965 22251577";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle hash navigation for scrolling to sections
  useEffect(() => {
    if (location.hash) {
      const elementId = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const handleMouseEnter = (labelKey: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(labelKey);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleNavClick = (href: string) => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
    setMobileOpenDropdown(null);

    // Handle hash navigation
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      if (location.pathname === path) {
        // Already on the page, just scroll
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // Navigate to the page first
        navigate(href);
      }
    }
  };

  const navItems: NavItem[] = [
    { labelKey: "nav.home", href: "/" },
    {
      labelKey: "nav.aboutUs",
      href: "/about-us",
      subItems: [{ labelKey: "nav.companyProfile", href: "/company-profile" }]
    },
    { labelKey: "nav.services", href: "/services" },
    { labelKey: "nav.accreditation", href: "/accreditation" },
    { labelKey: "nav.gallery", href: "/gallery" },
    { labelKey: "nav.career", href: "/career" },
    {
      labelKey: "nav.contactUs",
      href: "/contact",
      subItems: [{ labelKey: "nav.sendRequest", href: "/contact#contact" }]
    }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        isScrolled
          ? "bg-white border-b border-border shadow-md"
          : "bg-white border-b border-border shadow-sm"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="w-full px-4 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <div className="flex items-center gap-2 me-10">
            <img
              src={logo}
              alt="Middle East Environmental Laboratories Co. Logo"
              className="h-16 lg:h-20 w-auto"
              loading="eager"
              fetchPriority="high"
            />
            <Link
              to="/"
              className={`hidden md:flex flex-col justify-center hover:opacity-80 transition-opacity ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              <span className="text-sm font-bold leading-tight text-blue-900 lg:text-sm">
                {isRTL
                  ? "مختبرات الشرق الأوسط البيئية"
                  : "Middle East Environmental Laboratories W.L.L"}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            className={`hidden lg:flex items-center whitespace-nowrap ${
              isRTL ? "space-x-reverse space-x-6" : "space-x-6"
            }`}
          >
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.href ||
                item.subItems?.some((sub) => location.pathname === sub.href);
              const isDropdownOpen = openDropdown === item.labelKey;

              if (item.subItems) {
                return (
                  <div
                    key={item.labelKey}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.labelKey)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className={`text-base font-medium transition-smooth relative group flex items-center gap-1 py-2 whitespace-nowrap ${
                        isActive
                          ? "text-blue-600 hover:text-blue-800"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      {t(item.labelKey)}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isDropdownOpen && (
                      <>
                        <div className="absolute top-full left-0 right-0 h-2" />
                        <div
                          className={`absolute top-full ${
                            isRTL ? "right-0" : "left-0"
                          } pt-2 z-50`}
                        >
                          <div className="bg-white border border-border rounded-lg shadow-lg py-2 min-w-[160px]">
                            <Link
                              to={item.href}
                              onClick={() => {
                                setOpenDropdown(null);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                            >
                              {t(item.labelKey)}
                            </Link>
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.labelKey}
                                to={subItem.href}
                                onClick={() => handleNavClick(subItem.href)}
                                className={`block px-4 py-2 text-sm hover:bg-muted transition-colors ${
                                  location.pathname === subItem.href
                                    ? "text-blue-600"
                                    : "text-foreground hover:text-primary"
                                }`}
                              >
                                {t(subItem.labelKey)}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.labelKey}
                  to={item.href}
                  className={`text-base font-medium transition-smooth relative group whitespace-nowrap ${
                    isActive
                      ? "text-blue-600 hover:text-blue-800"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {t(item.labelKey)}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-smooth text-blue-900"></span>
                </Link>
              );
            })}
          </nav>

          {/* Contact Button & Language Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              className={`group flex items-center ${
                isRTL ? "space-x-reverse space-x-2" : "space-x-2"
              } bg-green-600 text-white hover:bg-green-700 border-green-600 transition-all duration-300 hover:animate-glow-pulse`}
            >
              <Phone className="w-4 h-4 group-hover:animate-phone-ring" />
              <span className="font-bold" dir="ltr">
                {phone}
              </span>
            </Button>
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className="lg:hidden fixed top-20 inset-x-0 w-full bg-background/95 backdrop-blur-sm border-b shadow-medium animate-fade-up"
            style={{ left: 0, right: 0 }}
          >
            <nav className="w-full px-4 py-4">
              <div className="flex flex-col space-y-4">
                {/* Language Switcher for Mobile */}
                <div className="pb-2 border-b border-border">
                  <LanguageSwitcher />
                </div>

                {navItems.map((item) => {
                  const isActive =
                    location.pathname === item.href ||
                    item.subItems?.some((sub) => location.pathname === sub.href);
                  const isMobileDropdownOpen = mobileOpenDropdown === item.labelKey;

                  if (item.subItems) {
                    return (
                      <div key={item.labelKey} className="flex flex-col">
                        <button
                          className={`transition-smooth py-2 flex items-center justify-between ${
                            isActive
                              ? "text-blue-600 hover:text-blue-800"
                              : "text-foreground hover:text-primary"
                          }`}
                          onClick={() =>
                            setMobileOpenDropdown(
                              isMobileDropdownOpen ? null : item.labelKey
                            )
                          }
                        >
                          {t(item.labelKey)}
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isMobileDropdownOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isMobileDropdownOpen && (
                          <div
                            className={`${
                              isRTL
                                ? "pr-4 mr-2 border-r-2"
                                : "pl-4 ml-2 border-l-2"
                            } flex flex-col border-muted`}
                          >
                            <Link
                              to={item.href}
                              className="transition-smooth py-2 text-sm text-foreground hover:text-primary"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {t(item.labelKey)}
                            </Link>
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.labelKey}
                                to={subItem.href}
                                className={`transition-smooth py-2 text-sm ${
                                  location.pathname === subItem.href
                                    ? "text-blue-600"
                                    : "text-foreground hover:text-primary"
                                }`}
                                onClick={() => handleNavClick(subItem.href)}
                              >
                                {t(subItem.labelKey)}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={item.labelKey}
                      to={item.href}
                      className={`transition-smooth py-2 ${
                        isActive
                          ? "text-blue-600 hover:text-blue-800"
                          : "text-foreground hover:text-primary"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {t(item.labelKey)}
                    </Link>
                  );
                })}
                <Button
                  className={`flex items-center ${
                    isRTL ? "space-x-reverse space-x-2" : "space-x-2"
                  } mt-4 bg-green-600 hover:bg-green-700`}
                >
                  <Phone className="w-4 h-4" />
                  <span className="font-bold" dir="ltr">
                    {phone}
                  </span>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
