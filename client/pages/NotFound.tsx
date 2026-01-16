import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import MainLayout from "@/components/MainLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home } from "lucide-react";

export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <MainLayout>
      <section className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="container max-w-2xl mx-auto px-4 text-center space-y-8 py-16">
          <div className="w-20 h-20 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-accent" />
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold">404</h1>
            <p className="text-xl sm:text-2xl text-foreground/60">
              Page not found
            </p>
            <p className="text-base text-foreground/50 max-w-lg mx-auto">
              Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
            </p>
          </div>

          <Link to="/">
            <Button size="lg" className="group">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </section>
    </MainLayout>
  );
}
