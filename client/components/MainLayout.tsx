import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shirt, Home, Grid3x3, Sparkles, Moon, Sun, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useThemeContext } from "@/contexts/ThemeContext";
import { useState } from "react";
import { useAuth0Hook } from "@/hooks/use-auth0";

interface MainLayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Grid3x3, label: "Closet", href: "/closet" },
  { icon: Sparkles, label: "Outfits", href: "/outfits" },
];

const SECONDARY_NAV_ITEMS = [
  { label: "Contact", href: "/contact", authRequired: false },
  { label: "Subscribe", href: "/subscribe" , authRequired: false },
  { label: "Sign In", href: "/login", cta: true , authRequired: true },
];

export default function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const { theme, toggleTheme } = useThemeContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Auth0 hook
  const { isAuthenticated, user, logout } = useAuth0Hook();

  // Scroll to top when location changes
  useEffect(() => {
    window.scrollTo(0, 0);
    // Close mobile menu when navigating
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 animate-slideInDown">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Brand */}
            <Link
              to="/"
              className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity"
            >
              <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <Shirt className="w-5 h-5 text-white" />
              </div>
              <span className="hidden sm:inline bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                fitcheck
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Secondary Navigation & Controls */}
            <div className="hidden md:flex items-center gap-4">
              <nav className="flex items-center gap-1">
                {SECONDARY_NAV_ITEMS.map((item) => (

                  item.cta && isAuthenticated ? null : (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      item.cta
                        ? "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-md"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                  )
                ))}
              </nav>

              {/* Show user name and logout button if authenticated */}
              {isAuthenticated && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground/80">{user?.name}</span>
                  <button
                    onClick={() => logout({ returnTo: window.location.origin })}
                    className="px-3 py-2 rounded-lg text-sm font-medium bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    Logout
                  </button>
                </div>
              )}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted transition-all"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted transition-all"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted transition-all"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden border-t border-border/50 py-4 space-y-2">
              {SECONDARY_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    item.cta
                      ? "bg-gradient-to-r from-primary to-secondary text-white"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 animate-fadeIn">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 animate-slideInUp">
        <div className="flex items-center justify-around h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full gap-1 text-xs font-medium transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-foreground/60 hover:text-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation Spacer */}
      <div className="md:hidden h-16" />
    </div>
  );
}
