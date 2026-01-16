import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import MainLayout from "@/components/MainLayout";
import { Spinner } from "@/components/ui/spinner";

export default function Callback() {
  const navigate = useNavigate();
  const { isLoading, error } = useAuth0();

  useEffect(() => {
    if (error) {
      navigate("/login");
    }
  }, [error, navigate]);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center gap-4">
          <Spinner />
          <p className="text-foreground/60">Completing sign in...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground/60">Redirecting...</p>
        </div>
      </div>
    </MainLayout>
  );
}
