import { ArrowLeft, MapPin } from "lucide-react";
import { restaurantInfo } from "@/lib/data";

export function HeroSection() {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToLocation = () => {
    document.getElementById("location")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30 z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Extra dark overlay for text contrast */}
        <img
          src="/images/hero.jpg"
          alt="شاورما عمر الزواتي على نار الحطب"
          className="w-full h-full object-cover scale-105 animate-out zoom-out duration-10000"
          style={{ transformOrigin: "center" }}
        />
      </div>

      <div className="container relative z-20 px-4 py-12 md:py-24 lg:py-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="flex h-2 w-2 rounded-full bg-secondary me-2 animate-pulse"></span>
          الآن نستقبل طلباتكم
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150 fill-mode-both">
          {restaurantInfo.name}
        </h1>
        
        <p className="text-lg md:text-2xl text-white/90 max-w-2xl mb-10 font-medium drop-shadow-md animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both leading-relaxed">
          {restaurantInfo.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500 fill-mode-both">
          <button
            onClick={scrollToMenu}
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 group"
          >
            اطلب الآن
            <ArrowLeft className="ms-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={scrollToLocation}
            className="inline-flex items-center justify-center rounded-full bg-white/10 px-8 py-4 text-base font-bold text-white border border-white/20 backdrop-blur-md shadow-xl hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <MapPin className="me-2 w-5 h-5" />
            زورنا في المطعم
          </button>
        </div>
      </div>
      
      {/* Decorative bottom curve */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
}
