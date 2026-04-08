import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { restaurantInfo } from "@/lib/data";

export function LocationSection() {
  return (
    <section id="location" className="py-20 bg-background relative z-10">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">موقعنا</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6">تفضل بزيارتنا</h3>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 shadow-xl rounded-3xl overflow-hidden border border-border bg-card">
          {/* Info Side */}
          <div className="p-8 lg:p-10 bg-primary text-primary-foreground flex flex-col justify-center">
            <h4 className="text-2xl font-bold mb-8">معلومات التواصل</h4>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary-foreground/10 p-3 rounded-full shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">العنوان</h5>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    الأردن<br />
                    عمان
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-foreground/10 p-3 rounded-full shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">رقم الهاتف</h5>
                  <p className="text-primary-foreground/80 dir-ltr text-right">
                    <a href={`tel:${restaurantInfo.whatsapp}`} className="hover:text-secondary transition-colors">
                      {restaurantInfo.whatsapp}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary-foreground/10 p-3 rounded-full shrink-0">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">ساعات العمل</h5>
                  <p className="text-primary-foreground/80">
                    يومياً<br />
                    11:00 صباحاً - 2:00 فجراً
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-primary-foreground/20">
              <a 
                href={restaurantInfo.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-full py-4 rounded-xl bg-secondary text-secondary-foreground font-bold hover:bg-white hover:text-primary transition-colors"
              >
                احصل على الاتجاهات
              </a>
            </div>
          </div>

          {/* Map Side */}
          <div className="lg:col-span-2 min-h-[400px]">
            <iframe
              src={restaurantInfo.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
              className="w-full h-full grayscale-[20%] contrast-125"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
