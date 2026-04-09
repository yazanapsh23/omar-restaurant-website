import { useState } from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { menuCategories, menuData, MenuItem } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const { items, addItem, updateQuantity, setIsCartOpen } = useCart();

  const filteredMenu = menuData.filter((item) => item.category === activeCategory);

  const getItemQuantity = (id: string) => {
    return items.find((item) => item.id === id)?.quantity || 0;
  };

  return (
    <section id="menu" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">قائمة الطعام</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-foreground mb-6">أشهى المأكولات</h3>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
        </div>

        {/* Category Tabs — scrollable on mobile */}
        <div className="relative mb-10">
          <div className="flex overflow-x-auto gap-2 pb-2 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`snap-start shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground border border-border"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
          {/* fade hint on mobile */}
          <div className="pointer-events-none absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-background to-transparent md:hidden" />
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
          {filteredMenu.map((item) => {
            const quantity = getItemQuantity(item.id);
            return (
              <div
                key={item.id}
                className="bg-card rounded-2xl p-4 sm:p-5 border border-card-border shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/20 group flex flex-col justify-between"
              >
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {item.name}
                    </h4>
                    {item.description && (
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <span className="text-base font-black text-secondary whitespace-nowrap shrink-0">
                    {item.price.toFixed(2)} د.أ
                  </span>
                </div>

                <div className="flex items-center border-t border-border pt-3 mt-1">
                  {quantity > 0 ? (
                    <div className="flex items-center gap-3 bg-muted rounded-full p-1 w-full justify-center">
                      <button
                        onClick={() => updateQuantity(item.id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-background shadow-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold w-6 text-center">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-background shadow-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addItem(item)}
                      className="flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground px-4 py-2.5 rounded-full font-bold transition-colors w-full text-sm group/btn"
                    >
                      <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform" />
                      إضافة للطلب
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* View Cart Floating Button (Mobile mostly) */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setIsCartOpen(true)}
            className="md:hidden flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95"
          >
            <ShoppingBag className="w-5 h-5" />
            عرض الطلب ({items.reduce((acc, item) => acc + item.quantity, 0)})
          </button>
        </div>
      </div>
    </section>
  );
}
