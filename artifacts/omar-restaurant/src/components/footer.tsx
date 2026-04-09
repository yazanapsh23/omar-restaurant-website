import { ArrowUp } from "lucide-react";
import { restaurantInfo } from "@/lib/data";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-border/20">
                <img 
                  src={restaurantInfo.logo} 
                  alt={restaurantInfo.name}
                  className="w-full h-full object-cover" 
                />
              </div>
              <h2 className="text-2xl font-bold text-white">{restaurantInfo.name}</h2>
            </div>
            <p className="text-background/70 leading-relaxed max-w-sm mb-8">
              {restaurantInfo.tagline}
              <br />نقدم أشهى وأطيب المأكولات التي تحضر يومياً بأجود المكونات.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 relative inline-block">
              روابط سريعة
              <span className="absolute -bottom-2 right-0 w-1/2 h-0.5 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#hero" className="text-background/70 hover:text-white hover:ps-2 transition-all block">الرئيسية</a>
              </li>
              <li>
                <a href="#about" className="text-background/70 hover:text-white hover:ps-2 transition-all block">من نحن</a>
              </li>
              <li>
                <a href="#menu" className="text-background/70 hover:text-white hover:ps-2 transition-all block">قائمة الطعام</a>
              </li>
              <li>
                <a href="#location" className="text-background/70 hover:text-white hover:ps-2 transition-all block">موقعنا</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 relative inline-block">
              تواصل معنا
              <span className="absolute -bottom-2 right-0 w-1/2 h-0.5 bg-secondary rounded-full"></span>
            </h3>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center gap-2">
                <span>الهاتف:</span>
                <span className="dir-ltr text-white font-medium">{restaurantInfo.whatsapp}</span>
              </li>
              <li className="leading-relaxed">{restaurantInfo.address}</li>
              <li className="text-secondary font-medium">{restaurantInfo.workingHours}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} {restaurantInfo.name}. جميع الحقوق محفوظة.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary flex items-center justify-center text-white transition-colors"
            aria-label="العودة للأعلى"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
