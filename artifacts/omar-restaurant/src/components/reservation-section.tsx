import { CalendarCheck, Users, Phone } from "lucide-react";
import { restaurantInfo } from "@/lib/data";

export function ReservationSection() {
  return (
    <section id="reservation" className="py-24 bg-primary relative overflow-hidden text-primary-foreground">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="currentColor" fillOpacity="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-primary-foreground text-foreground rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">حجز طاولات</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              خطط لزيارتك القادمة
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              سواء كنت تخطط لعشاء عائلي أو مناسبة خاصة، نحن هنا لنجعل تجربتك لا تُنسى.
              تواصل معنا لحجز طاولتك مسبقاً.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="flex flex-col items-center text-center p-6 bg-muted/50 rounded-2xl">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-bold mb-2">المجموعات الكبيرة</h4>
              <p className="text-sm text-muted-foreground">نوفر مساحات واسعة تناسب العائلات والمجموعات</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-muted/50 rounded-2xl">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold mb-2">المناسبات</h4>
              <p className="text-sm text-muted-foreground">استعد للاحتفال بمناسباتك الخاصة معنا</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-muted/50 rounded-2xl">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h4 className="font-bold mb-2">حجز سريع</h4>
              <p className="text-sm text-muted-foreground">احجز طاولتك بسهولة عبر الواتساب</p>
            </div>
          </div>

          <div className="text-center">
            <a 
              href={`https://wa.me/${restaurantInfo.whatsapp}?text=${encodeURIComponent("مرحباً، أود الاستفسار عن حجز طاولة...")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              احجز عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
