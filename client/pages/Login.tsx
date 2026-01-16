import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Shirt, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/MainLayout";
import { Spinner } from "@/components/ui/Spinner";

export default function Login() {
  const navigate = useNavigate();
  const { loginWithRedirect, isAuthenticated, isLoading } = useAuth0();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      navigate("/closet");
    }
  }, [isAuthenticated, isLoading, navigate]);

  const handleAuth0Login = async () => {
    await loginWithRedirect({
      appState: { returnTo: "/closet" },
    });
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] flex items-center justify-center">
          <Spinner />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary/5 via-secondary/5 to-background relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-float opacity-50"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-bounce-slow opacity-50"></div>
        <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-accent/5 rounded-full blur-3xl opacity-30"></div>

        <div className="w-full max-w-md relative z-10">
          {/* Header */}
          <div className="text-center mb-8 animate-slideInDown">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-xl animate-bounce-slow shadow-lg hover:shadow-2xl transition-shadow">
                <Shirt className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              fitcheck
            </h1>
            <p className="text-foreground/60 animate-fadeIn">Welcome back to your virtual closet</p>
          </div>

          {/* Login Form */}
          <div className="bg-card rounded-2xl border border-border/50 shadow-lg p-8 mb-6 animate-scaleIn hover-lift">
            <div className="space-y-5">
              {/* Auth0 Login Button */}
              <Button
                onClick={handleAuth0Login}
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
              >
                <Mail className="w-5 h-5" />
                {isLoading ? "Signing in..." : "Sign In with Auth0"}
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border/30"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-card text-foreground/60">or continue with email</span>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center">
                <p className="text-sm text-foreground/70 mb-2">
                  Secure authentication powered by Auth0
                </p>
                <p className="text-xs text-foreground/60">
                  Your login information is encrypted and secure.
                </p>
              </div>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-foreground/70 text-sm">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Sign up
              </button>
            </p>
          </div>

          {/* Auth0 Info */}
          <div className="mt-8 pt-6 border-t border-border/30">
            <p className="text-xs text-foreground/50 text-center">
              Please configure Auth0 credentials in your .env file
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
