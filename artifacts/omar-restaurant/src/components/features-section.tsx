import { Flame, Leaf, ThumbsUp, ShieldCheck } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      title: "شوي على الحطب",
      description: "نستخدم أجود أنواع الحطب لشوي الشاورما لنمنحها نكهة مدخنة أصيلة لا تقاوم.",
      icon: <Flame className="w-8 h-8" />,
    },
    {
      title: "مكونات طازجة يومياً",
      description: "نحرص على انتقاء أفضل المكونات واللحوم الطازجة يومياً لضمان أعلى مستويات الجودة.",
      icon: <Leaf className="w-8 h-8" />,
    },
    {
      title: "جودة مضمونة",
      description: "نلتزم بأعلى معايير النظافة والسلامة الغذائية في جميع مراحل تحضير الطعام.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
    {
      title: "طعم لا يُنسى",
      description: "تتبيلتنا السرية وخبرتنا الطويلة تجعل من وجباتنا الخيار الأول لعشاق المذاق الرائع.",
      icon: <ThumbsUp className="w-8 h-8" />,
    },
  ];

  return (
    <section className="py-20 bg-background relative z-10">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">لماذا نحن؟</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6">سر تميز مطاعم عمر الزواتي</h3>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group text-center"
            >
              <div className="w-20 h-20 mx-auto bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-4">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
