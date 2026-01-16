import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Auth0Provider } from "@auth0/auth0-react";
import { auth0Config } from "./config/auth0-config";
import Index from "./pages/Index";
import Closet from "./pages/Closet";
import Outfits from "./pages/Outfits";
import OutfitDetail from "./pages/OutfitDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Callback from "./pages/Callback";
import Contact from "./pages/Contact";
import Subscribe from "./pages/Subscribe";
import Payment from "./pages/Payment";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

 if (!auth0Config.domain || !auth0Config.clientId) {
    console.error("Auth0 configuration missing. Please check your .env file.");
    console.error("Required environment variables:");
    console.error("- VITE_AUTH0_DOMAIN");
    console.error("- VITE_AUTH0_CLIENT_ID");
    console.log(auth0Config.domain , auth0Config.clientId);
    throw new Error("Auth0 domain and client ID must be set in .env file");
  }


export default function App() {
  return (
    <Auth0Provider
      domain={auth0Config.domain}
      clientId={auth0Config.clientId}
       authorizationParams={{
          redirect_uri: auth0Config.redirectUri,
        }}  
    >
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route
                path="/closet"
                element={
                  <ProtectedRoute>
                    <Closet />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/outfits"
                element={
                  <ProtectedRoute>
                    <Outfits />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/outfits/:id"
                element={
                  <ProtectedRoute>
                    <OutfitDetail />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/callback" element={<Callback />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/subscribe" element={<Subscribe />} />
              <Route path="/payment" element={<Payment />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </Auth0Provider>
  );
}
