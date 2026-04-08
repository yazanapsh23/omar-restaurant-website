import { CheckCircle2, Clock, MapPin, PhoneCall, Star } from "lucide-react";
import { restaurantInfo } from "@/lib/data";

export function AboutSection() {
  const stats = [
    { label: "سنوات خبرة", value: "+10", icon: <Star className="w-6 h-6" /> },
    { label: "صنف في القائمة", value: "+30", icon: <CheckCircle2 className="w-6 h-6" /> },
    { label: "يومياً", value: "خدمة", icon: <Clock className="w-6 h-6" /> },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30 relative">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl -m-4 sm:-m-8 z-0 pointer-events-none" />
            
            <div className="space-y-4 relative z-10 mt-8">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img 
                  src="/images/shawarma.png" 
                  alt="Shawarma plate" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img 
                  src="/images/broasted.png" 
                  alt="Broasted chicken" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img 
                  src="/images/mixed-grill.png" 
                  alt="Mixed grill" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
            
            {/* Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-xl z-20 hidden sm:block">
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center flex-col">
                <span className="text-xl font-black text-primary block leading-none">+10</span>
                <span className="text-xs font-bold text-muted-foreground mt-1">سنوات</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:ps-8 relative z-10">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">قصتنا</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight">
              أصالة الطعم.. من القلب إلى المائدة
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              في {restaurantInfo.name}، لا نقدم مجرد طعام، بل نقدم تجربة فريدة تجمع بين أصالة المطبخ العربي وجودة المكونات الطازجة. منذ أكثر من 10 سنوات، التزمنا بتقديم أشهى وجبات الشاورما والبروستد التي تحضر يومياً بعناية وشغف.
            </p>
            
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              سر نجاحنا يكمن في التتبيلة السرية، اللحوم الطازجة، والشوي على نار هادئة لتستمتع بطعم لا ينسى يجمع العائلة والأصدقاء.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-3">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-black text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
              <a 
                href={`tel:${restaurantInfo.whatsapp}`}
                className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-sm border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-muted-foreground mb-1">اتصل بنا</div>
                  <div className="font-bold text-foreground dir-ltr text-right">{restaurantInfo.whatsapp}</div>
                </div>
              </a>
              
              <a 
                href={restaurantInfo.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 bg-card p-4 rounded-xl shadow-sm border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="w-10 h-10 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-muted-foreground mb-1">موقعنا</div>
                  <div className="font-bold text-foreground">احصل على الاتجاهات</div>
                </div>
              </a>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
