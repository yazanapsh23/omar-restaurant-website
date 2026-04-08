import { Tag, Percent, ArrowLeft } from "lucide-react";
import { offersData, restaurantInfo } from "@/lib/data";

export function OffersSection() {
  const whatsappBase = `https://wa.me/${restaurantInfo.whatsapp}`;

  return (
    <section id="offers" className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-primary/5 z-0" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50" />

      <div className="container px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-secondary/15 text-secondary border border-secondary/30 rounded-full px-5 py-2 text-sm font-bold mb-4">
            <Percent className="w-4 h-4" />
            عروض حصرية لزبائننا الكرام
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight">
            عروض وتخفيضات{" "}
            <span className="text-primary relative">
              لا تفوّتها
              <span className="absolute -bottom-1 right-0 left-0 h-1 bg-secondary/50 rounded-full" />
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            استمتع بأشهى وجباتنا بأسعار مميزة — عروض محدودة فلا تتأخر!
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offersData.map((offer, index) => {
            const savings = offer.originalPrice
              ? offer.originalPrice - offer.offerPrice
              : null;
            const savingsPct =
              offer.originalPrice
                ? Math.round(
                    ((offer.originalPrice - offer.offerPrice) /
                      offer.originalPrice) *
                      100
                  )
                : null;

            const message = `مرحباً، أريد الاستفادة من ${offer.title} بسعر ${offer.offerPrice.toFixed(2)} دينار`;
            const whatsappLink = `${whatsappBase}?text=${encodeURIComponent(message)}`;

            return (
              <div
                key={offer.id}
                className="group relative bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Badge */}
                {offer.badge && (
                  <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
                    <Tag className="w-3 h-3" />
                    {offer.badge}
                  </div>
                )}

                {/* Savings pill */}
                {savingsPct && (
                  <div className="absolute top-4 right-4 z-10 bg-secondary text-secondary-foreground text-xs font-extrabold px-3 py-1 rounded-full shadow">
                    خصم {savingsPct}٪
                  </div>
                )}

                {/* Emoji banner */}
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center py-10 text-6xl border-b border-border group-hover:scale-110 transition-transform duration-500">
                  {offer.emoji}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <h3 className="text-xl font-extrabold text-foreground">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {offer.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-end gap-2 mt-2">
                    <span className="text-3xl font-black text-primary">
                      {offer.offerPrice.toFixed(2)}
                    </span>
                    <span className="text-sm font-bold text-muted-foreground mb-1">
                      دينار
                    </span>
                    {offer.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through mb-1 ms-auto">
                        {offer.originalPrice.toFixed(2)} د
                      </span>
                    )}
                  </div>

                  {savings && (
                    <p className="text-xs font-semibold text-secondary bg-secondary/10 rounded-full px-3 py-1 text-center">
                      توفير {savings.toFixed(2)} دينار
                    </p>
                  )}

                  {/* CTA */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3 text-sm font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow group/btn"
                  >
                    اطلب هذا العرض
                    <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <p className="text-center text-sm text-muted-foreground mt-10">
          * العروض محدودة الوقت وقابلة للتغيير. تواصل معنا للاستفسار.
        </p>
      </div>
    </section>
  );
}
