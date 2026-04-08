import { useState } from "react";
import { X, Plus, Minus, ShoppingBag, MessageCircle, MapPin, Store } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { restaurantInfo } from "@/lib/data";

export function CartDrawer() {
  const { 
    items, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    totalPrice, 
    totalItems,
    orderType,
    setOrderType,
    clearCart
  } = useCart();
  
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const isValidJordanianPhone = (num: string) => /^07[789]\d{7}$/.test(num.trim());

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/[^\d]/g, "").slice(0, 10);
    setPhone(digits);
    if (digits.length === 0) {
      setPhoneError("");
    } else if (digits.length < 10) {
      setPhoneError("رقم الهاتف يجب أن يحتوي على 10 أرقام");
    } else if (!isValidJordanianPhone(digits)) {
      setPhoneError("يرجى إدخال رقم هاتف أردني صحيح يبدأ بـ 077 أو 078 أو 079");
    } else {
      setPhoneError("");
    }
  };

  if (!isCartOpen) return null;

  const handleSendOrder = () => {
    if (items.length === 0) return;
    if (!customerName) {
      alert("الرجاء إدخال الاسم");
      return;
    }
    if (!phone) {
      setPhoneError("الرجاء إدخال رقم الهاتف");
      return;
    }
    if (!isValidJordanianPhone(phone)) {
      setPhoneError("يرجى إدخال رقم هاتف أردني صحيح (10 أرقام يبدأ بـ 077/078/079)");
      return;
    }
    if (orderType === "delivery" && !address) {
      alert("الرجاء إدخال عنوان التوصيل");
      return;
    }

    const orderId = Math.floor(1000 + Math.random() * 9000);
    
    let message = `*طلب جديد #${orderId}*\n`;
    message += `------------------------\n`;
    message += `الاسم: ${customerName}\n`;
    message += `الهاتف: ${phone}\n`;
    message += `نوع الطلب: ${orderType === "delivery" ? "توصيل" : "استلام من المطعم"}\n`;
    
    if (orderType === "delivery") {
      message += `العنوان: ${address}\n`;
    }
    
    message += `------------------------\n*التفاصيل:*\n`;
    
    items.forEach(item => {
      message += `▪️ ${item.quantity}x ${item.name} (${(item.price * item.quantity).toFixed(2)} د.أ)\n`;
    });
    
    message += `------------------------\n`;
    message += `*المجموع: ${totalPrice.toFixed(2)} د.أ*\n`;
    
    if (notes) {
      message += `------------------------\n*ملاحظات:* ${notes}\n`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${restaurantInfo.whatsapp}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    clearCart();
    setIsCartOpen(false);
    setCustomerName("");
    setPhone("");
    setPhoneError("");
    setAddress("");
    setNotes("");
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] animate-in fade-in"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 bottom-0 left-0 w-full sm:w-[450px] bg-background shadow-2xl z-[101] flex flex-col animate-in slide-in-from-left">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-foreground">طلبك</h2>
              <p className="text-xs text-muted-foreground">{totalItems} عنصر</p>
            </div>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">سلتك فارغة</h3>
            <p className="text-muted-foreground mb-6">أضف بعض الأطباق الشهية لطلبك الآن!</p>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:bg-primary/90 transition-colors"
            >
              تصفح قائمة الطعام
            </button>
          </div>
        ) : (
          <>
            {/* Order Type Tabs */}
            <div className="p-4 grid grid-cols-2 gap-2 bg-muted/30">
              <button
                onClick={() => setOrderType("pickup")}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all ${
                  orderType === "pickup" 
                    ? "bg-white shadow-sm border border-border text-primary" 
                    : "text-muted-foreground hover:bg-white/50"
                }`}
              >
                <Store className="w-4 h-4" />
                استلام
              </button>
              <button
                onClick={() => setOrderType("delivery")}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold transition-all ${
                  orderType === "delivery" 
                    ? "bg-white shadow-sm border border-border text-primary" 
                    : "text-muted-foreground hover:bg-white/50"
                }`}
              >
                <MapPin className="w-4 h-4" />
                توصيل
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-muted/10">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-card rounded-2xl border border-border shadow-sm">
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-foreground">{item.name}</h4>
                      <span className="font-black text-primary ms-4 whitespace-nowrap">
                        {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-muted w-fit rounded-full p-1 mt-auto">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-background shadow-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold w-4 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-background shadow-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Form Info */}
              <div className="space-y-4 pt-4 mt-4 border-t border-border">
                <h4 className="font-bold text-foreground mb-2">معلومات الطلب</h4>
                
                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1 ms-1">الاسم الكريم <span className="text-destructive">*</span></label>
                  <input 
                    type="text" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    placeholder="أدخل اسمك"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1 ms-1">رقم الهاتف <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      className={`w-full bg-card border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all dir-ltr text-left tracking-widest font-mono ${
                        phoneError
                          ? "border-destructive focus:ring-destructive/30 focus:border-destructive"
                          : phone.length === 10 && !phoneError
                          ? "border-green-500 focus:ring-green-500/30 focus:border-green-500"
                          : "border-border focus:ring-primary focus:border-primary"
                      }`}
                      placeholder="07XXXXXXXX"
                      dir="ltr"
                      maxLength={10}
                      inputMode="numeric"
                    />
                    {phone.length === 10 && !phoneError && (
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-500 text-lg">✓</span>
                    )}
                  </div>
                  {phoneError ? (
                    <p className="text-destructive text-xs mt-1 ms-1">{phoneError}</p>
                  ) : phone.length > 0 && phone.length < 10 ? (
                    <p className="text-muted-foreground text-xs mt-1 ms-1">{phone.length}/10 أرقام</p>
                  ) : null}
                </div>

                {orderType === "delivery" && (
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground mb-1 ms-1">العنوان بالتفصيل <span className="text-destructive">*</span></label>
                    <textarea 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none h-20"
                      placeholder="المنطقة، الشارع، رقم العمارة، الطابق..."
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-muted-foreground mb-1 ms-1">ملاحظات إضافية</label>
                  <input 
                    type="text" 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                    placeholder="بدون مخلل، زيادة ثوم..."
                  />
                </div>
              </div>
            </div>

            {/* Footer Summary */}
            <div className="p-4 sm:p-6 bg-card border-t border-border mt-auto">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground font-medium">المجموع الإجمالي</span>
                <span className="text-2xl font-black text-foreground">{totalPrice.toFixed(2)} <span className="text-sm font-medium">د.أ</span></span>
              </div>
              
              <button 
                onClick={handleSendOrder}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                <MessageCircle className="w-6 h-6" />
                إرسال الطلب عبر واتساب
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
