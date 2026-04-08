import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Cart Provider
import { CartProvider } from "@/lib/cart-context";

// Components
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { OffersSection } from "@/components/offers-section";
import { MenuSection } from "@/components/menu-section";
import { AboutSection } from "@/components/about-section";
import { ReservationSection } from "@/components/reservation-section";
import { LocationSection } from "@/components/location-section";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background font-sans selection:bg-primary selection:text-white">
      <Navbar />
      
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <OffersSection />
        <MenuSection />
        <AboutSection />
        <ReservationSection />
        <LocationSection />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <div dir="rtl" lang="ar">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <CartProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </CartProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </div>
  );
}

export default App;
