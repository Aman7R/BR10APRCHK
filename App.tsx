import { useEffect, useRef, useState } from "react";

// ─────────────── Types ───────────────
type Lang = "en" | "ur";

interface Translation {
  en: string;
  ur: string;
}

const t = (key: Translation, lang: Lang) => key[lang];

// ─────────────── Language Context ───────────────
const HERO_WORDS: Translation[] = [
  { en: "Gifts That", ur: "تحائف جو" },
  { en: "Speak", ur: "بولتے" },
  { en: "from", ur: "ہیں" },
  { en: "the Heart", ur: "دل سے" },
];

const GIFT_CARDS = [
  { emoji: "💐", tag: { en: "Floral", ur: "پھول" }, name: { en: "Luxury Bouquets", ur: "لکژری بوکے" }, desc: { en: "Hand-arranged seasonal blooms in premium packaging that transforms gifting.", ur: "پریمیم پیکیجنگ میں ہاتھ سے ترتیب دیے گئے موسمی پھول۔" }, grad: "radial-gradient(ellipse at 40% 40%, rgba(232,180,200,0.5),rgba(74,45,127,0.8))" },
  { emoji: "🎀", tag: { en: "Premium", ur: "پریمیم" }, name: { en: "Gift Hampers", ur: "گفٹ ہیمپرز" }, desc: { en: "Bespoke hampers curated with premium goodies, chocolates, candles, and surprises.", ur: "پریمیم اشیاء، چاکلیٹ اور حیرتوں سے بھرے کسٹم ہیمپرز۔" }, grad: "radial-gradient(ellipse at 60% 40%, rgba(200,184,232,0.5),rgba(45,23,84,0.8))" },
  { emoji: "📱", tag: { en: "Personalized", ur: "ذاتی" }, name: { en: "Custom Phone Cases", ur: "کسٹم فون کیسز" }, desc: { en: "Premium cases with your photos, names, or artwork — a daily reminder of love.", ur: "آپ کی تصاویر اور نام کے ساتھ پریمیم کیسز۔" }, grad: "radial-gradient(ellipse at 40% 60%, rgba(201,169,110,0.5),rgba(107,79,160,0.8))" },
  { emoji: "✉️", tag: { en: "Seasonal", ur: "موسمی" }, name: { en: "Eidi Cards", ur: "عیدی کارڈز" }, desc: { en: "Beautifully crafted Eidi envelopes with gold foiling and personalized messages.", ur: "سونے کی نقاشی اور ذاتی پیغامات کے ساتھ خوبصورت عیدی لفافے۔" }, grad: "radial-gradient(ellipse at 50% 30%, rgba(212,96,122,0.5),rgba(74,45,127,0.8))" },
  { emoji: "🧸", tag: { en: "Bespoke", ur: "خصوصی" }, name: { en: "Custom Accessories", ur: "کسٹم اکسیسریز" }, desc: { en: "Personalized keyrings, mugs, cushions designed around your memories.", ur: "آپ کی یادوں کے گرد ڈیزائن کردہ ذاتی اکسیسریز۔" }, grad: "radial-gradient(ellipse at 60% 60%, rgba(200,184,232,0.5),rgba(13,8,22,0.8))" },
  { emoji: "🎂", tag: { en: "Celebration", ur: "جشن" }, name: { en: "Occasion Sets", ur: "موقع سیٹ" }, desc: { en: "Complete celebration sets for birthdays, anniversaries, and life's milestones.", ur: "سالگرہ اور زندگی کے خاص لمحوں کے لیے مکمل جشن کے سیٹ۔" }, grad: "radial-gradient(ellipse at 30% 50%, rgba(232,213,168,0.5),rgba(45,23,84,0.8))" },
];

const TESTIMONIALS = [
  { initials: "SA", name: "Sara A.", occasion: { en: "Wedding Gift", ur: "شادی کا تحفہ" }, text: { en: '"The bouquet for my sister\'s wedding was breathtaking. BlueRibbon turned a gift into a memory."', ur: '"میری بہن کی شادی کے لیے بوکے لاجواب تھا۔ بلیو ربن نے تحفے کو یاد میں بدل دیا۔"' } },
  { initials: "FH", name: "Fatima H.", occasion: { en: "Eidi Cards", ur: "عیدی کارڈز" }, text: { en: '"Their Eidi cards are unlike anything I\'ve seen — gold foil, elegant calligraphy. We\'ll order every year."', ur: '"ان کے عیدی کارڈز بے مثال ہیں — سونے کی نقاشی اور خوبصورت خطاطی۔ ہم اب ہر سال آرڈر کریں گے۔"' } },
  { initials: "AK", name: "Ahmed K.", occasion: { en: "Anniversary", ur: "سالگرہ" }, text: { en: '"I surprised my wife with a custom phone case and hamper. She cried happy tears. The packaging was like unwrapping a dream."', ur: '"میں نے بیوی کو کسٹم فون کیس اور ہیمپر سے حیران کیا۔ وہ خوشی سے رو پڑی۔ خواب جیسا تجربہ۔"' } },
];

// ─────────────── Main App ───────────────
export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Loader
  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p = Math.min(p + Math.random() * 12, 100);
      setProgress(Math.floor(p));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setLoaded(true), 600);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Navbar scroll
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isUrdu = lang === "ur";
  const dir = isUrdu ? "rtl" : "ltr";

  return (
    <div dir={dir} style={{ background: "#0D0816", color: "#FAF7F4", fontFamily: isUrdu ? "'Noto Nastaliq Urdu', serif" : "'Jost', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      {/* Loader */}
      {!loaded && (
        <div style={{ position: "fixed", inset: 0, background: "#0D0816", zIndex: 9990, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.5rem,8vw,5rem)", fontWeight: 300, letterSpacing: "0.15em", background: "linear-gradient(135deg,#C8B8E8,#E8B4C8,#E8D5A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            BlueRibbon
          </div>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(250,247,244,0.5)", marginTop: "1rem" }}>
            Luxury · Handcrafted · Unforgettable
          </div>
          <div style={{ marginTop: "3rem", width: 200 }}>
            <div style={{ height: 1, background: "rgba(200,184,232,0.15)", width: "100%" }}>
              <div style={{ height: "100%", background: "linear-gradient(90deg,#9B7FD4,#E8B4C8)", width: progress + "%", transition: "width 0.1s linear" }} />
            </div>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(250,247,244,0.4)", textAlign: "center", marginTop: "0.5rem" }}>{progress}%</div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenu && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(13,8,22,0.97)", zIndex: 99, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2.5rem" }}>
          <button onClick={() => setMobileMenu(false)} style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "none", border: "none", color: "rgba(250,247,244,0.5)", fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
          {["#story", "#gifts", "#occasions", "#gallery", "#testimonials", "#contact"].map((href, i) => (
            <a key={i} href={href} onClick={() => setMobileMenu(false)} style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2.5rem", fontWeight: 300, color: "#FAF7F4", textDecoration: "none" }}>
              {href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
            </a>
          ))}
        </div>
      )}

      {/* Navbar */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: navScrolled ? "1rem 3rem" : "1.5rem 3rem", display: "flex", alignItems: "center", justifyContent: "space-between", background: navScrolled ? "rgba(13,8,22,0.85)" : "transparent", backdropFilter: navScrolled ? "blur(20px)" : "none", borderBottom: navScrolled ? "1px solid rgba(200,184,232,0.2)" : "none", transition: "all 0.5s ease" }}>
        <a href="#" style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.6rem", fontWeight: 300, letterSpacing: "0.1em", color: "#FAF7F4", textDecoration: "none" }}>
          Blue<span style={{ color: "#C8B8E8" }}>Ribbon</span>
        </a>
        <div style={{ display: "flex", gap: "0.3rem", alignItems: "center", background: "rgba(200,184,232,0.08)", border: "1px solid rgba(200,184,232,0.2)", borderRadius: "2rem", padding: "0.3rem 0.5rem" }}>
          <button onClick={() => setLang("en")} style={{ fontSize: "0.65rem", letterSpacing: "0.1em", padding: "0.25rem 0.6rem", borderRadius: "1.5rem", background: lang === "en" ? "#6B4FA0" : "none", color: lang === "en" ? "#FAF7F4" : "rgba(250,247,244,0.55)", border: "none", cursor: "pointer", fontFamily: "'Jost',sans-serif", transition: "all 0.3s" }}>EN</button>
          <button onClick={() => setLang("ur")} style={{ fontSize: "0.8rem", padding: "0.25rem 0.6rem", borderRadius: "1.5rem", background: lang === "ur" ? "#6B4FA0" : "none", color: lang === "ur" ? "#FAF7F4" : "rgba(250,247,244,0.55)", border: "none", cursor: "pointer", fontFamily: "'Noto Nastaliq Urdu',serif", transition: "all 0.3s" }}>اردو</button>
        </div>
        <a href="#contact" style={{ fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", padding: "0.6rem 1.5rem", border: "1px solid #6B4FA0", color: "#C8B8E8", textDecoration: "none", borderRadius: "2rem" }}>
          {lang === "en" ? "Order Now" : "آرڈر کریں"}
        </a>
      </nav>

      {/* Hero */}
      <section id="hero" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(107,79,160,0.35) 0%,transparent 65%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(212,96,122,0.2) 0%,transparent 60%), #0D0816" }} />
        <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "linear-gradient(#C8B8E8 1px,transparent 1px),linear-gradient(90deg,#C8B8E8 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Orbs */}
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "#6B4FA0", filter: "blur(80px)", opacity: 0.2, top: "-10%", left: "-10%", animation: "orb-drift 12s ease-in-out infinite" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "#D4607A", filter: "blur(80px)", opacity: 0.15, bottom: "-10%", right: "-5%", animation: "orb-drift 15s ease-in-out infinite reverse" }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "2rem", maxWidth: 1100 }}>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.5em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "2rem" }}>
            {t({ en: "Luxury Handcrafted Gifts · Since 2020", ur: "لکژری دستکاری تحائف · 2020 سے" }, lang)}
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(3.5rem,10vw,8.5rem)", fontWeight: 300, lineHeight: 1.0, color: "#FAF7F4" }}>
            {t({ en: "Gifts That", ur: "تحائف جو" }, lang)}<br />
            <em style={{ fontStyle: "italic", background: "linear-gradient(135deg,#C8B8E8,#E8B4C8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {t({ en: "Speak", ur: "بولتے" }, lang)}
            </em>{" "}
            {t({ en: "from", ur: "ہیں" }, lang)}<br />
            {t({ en: "the Heart", ur: "دل سے" }, lang)}
          </h1>
          <p style={{ fontSize: "clamp(0.85rem,2vw,1rem)", letterSpacing: "0.1em", color: "rgba(250,247,244,0.6)", margin: "2rem auto", maxWidth: 600, lineHeight: 1.8 }}>
            {t({ en: "Handcrafted with love, personalized for you — from luxury hampers and custom bouquets to Eidi cards that make moments unforgettable.", ur: "محبت سے بنائے گئے، آپ کے لیے ذاتی — لکژری ہیمپرز سے لے کر کسٹم بوکے اور لمحات کو ناقابلِ فراموش بنانے والے تحائف تک۔" }, lang)}
          </p>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#gifts" style={{ padding: "1rem 2.5rem", background: "linear-gradient(135deg,#6B4FA0,#4A2D7F)", color: "#FAF7F4", textDecoration: "none", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", borderRadius: "3rem", boxShadow: "0 0 40px rgba(107,79,160,0.4)" }}>
              {t({ en: "Explore Collections", ur: "کلیکشن دیکھیں" }, lang)}
            </a>
            <a href="#story" style={{ padding: "1rem 2.5rem", border: "1px solid rgba(200,184,232,0.4)", color: "#C8B8E8", textDecoration: "none", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", borderRadius: "3rem" }}>
              {t({ en: "Our Story", ur: "ہماری کہانی" }, lang)}
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" style={{ padding: "7rem 3rem", background: "linear-gradient(180deg,#0D0816,rgba(74,45,127,0.08) 50%,#0D0816)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "4rem", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.5em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "1.5rem" }}>{t({ en: "Our Story", ur: "ہماری کہانی" }, lang)}</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,6vw,4rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: "1.5rem" }}>
              {t({ en: "Born from a", ur: "ایک" }, lang)}{" "}
              <em style={{ fontStyle: "italic", color: "#C8B8E8" }}>{t({ en: "love of giving", ur: "محبت سے جنم لیا" }, lang)}</em>
            </h2>
            <div style={{ width: 60, height: 1, background: "linear-gradient(90deg,#9B7FD4,transparent)", margin: "1.5rem 0" }} />
            <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "rgba(250,247,244,0.75)", marginBottom: "1.5rem" }}>
              {t({ en: "BlueRibbon was born from a simple belief: every gift should carry a heartbeat. We started as a small studio with an obsession for handmade beauty and grew into a luxury gifting brand that has touched thousands of hearts.", ur: "بلیو ربن ایک سادہ یقین سے پیدا ہوا: ہر تحفے میں دل کی دھڑکن ہونی چاہیے۔ ہم نے چھوٹے اسٹوڈیو سے شروع کر کے ہزاروں دلوں کو چھونے والا لکژری گفٹنگ برانڈ بنایا۔" }, lang)}
            </p>
            <div style={{ display: "flex", gap: "3rem", marginTop: "2.5rem", flexWrap: "wrap" }}>
              {[["3K+", { en: "Happy Customers", ur: "خوش گراہک" }], ["50+", { en: "Unique Designs", ur: "منفرد ڈیزائن" }], ["100%", { en: "Handcrafted", ur: "دستکاری" }]].map(([num, label]: any, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "3rem", fontWeight: 300, color: "#C8B8E8", lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(250,247,244,0.5)", marginTop: "0.25rem" }}>{t(label, lang)}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative", height: 500 }}>
            <div style={{ position: "absolute", top: "10%", left: "10%", width: "75%", height: "70%", borderRadius: "1rem", overflow: "hidden", border: "1px solid rgba(200,184,232,0.2)", background: "radial-gradient(ellipse at 30% 40%, rgba(200,184,232,0.3),rgba(45,23,84,0.9))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "5rem" }}>🎁</div>
            <div style={{ position: "absolute", bottom: "3%", right: "3%", width: "50%", height: "44%", borderRadius: "1rem", overflow: "hidden", border: "1px solid rgba(200,184,232,0.2)", background: "radial-gradient(ellipse at 70% 60%, rgba(212,96,122,0.4),rgba(13,8,22,0.95))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>💐</div>
            <div style={{ position: "absolute", top: "5%", right: "5%", background: "rgba(13,8,22,0.8)", backdropFilter: "blur(20px)", border: "1px solid rgba(200,184,232,0.2)", borderRadius: "1rem", padding: "1.25rem 1.5rem", textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "2rem", color: "#C9A96E", lineHeight: 1 }}>★ 4.9</div>
              <div style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(250,247,244,0.5)" }}>{t({ en: "Rating", ur: "ریٹنگ" }, lang)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gifts */}
      <section id="gifts" style={{ padding: "7rem 3rem" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 5rem" }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.5em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "1.5rem" }}>{t({ en: "Handcrafted Collections", ur: "دستکاری کلیکشن" }, lang)}</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,6vw,4rem)", fontWeight: 300 }}>
              {t({ en: "Every creation tells a", ur: "ہر تخلیق ایک" }, lang)}{" "}
              <em style={{ fontStyle: "italic", color: "#C8B8E8" }}>{t({ en: "story", ur: "کہانی سناتی ہے" }, lang)}</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.5rem" }}>
            {GIFT_CARDS.map((card, i) => (
              <GiftCard key={i} card={card} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" style={{ padding: "7rem 3rem", background: "linear-gradient(180deg,#0D0816,rgba(107,79,160,0.06) 50%,#0D0816)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.5em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "1.5rem" }}>{t({ en: "Customer Memories", ur: "گراہکوں کی یادیں" }, lang)}</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,6vw,4rem)", fontWeight: 300 }}>
              {t({ en: "Stories that", ur: "وہ کہانیاں جو" }, lang)}{" "}
              <em style={{ fontStyle: "italic", color: "#C8B8E8" }}>{t({ en: "move us", ur: "ہمیں متاثر کرتی ہیں" }, lang)}</em>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "2rem" }}>
            {TESTIMONIALS.map((testi, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(200,184,232,0.2)", borderRadius: "1.25rem", padding: "2.5rem", position: "relative", overflow: "hidden" }}>
                <div style={{ color: "#C9A96E", fontSize: "0.85rem", letterSpacing: "0.2em", marginBottom: "1.25rem" }}>★★★★★</div>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.85, color: "rgba(250,247,244,0.7)", fontStyle: "italic", marginBottom: "1.5rem", fontFamily: isUrdu ? "'Noto Nastaliq Urdu',serif" : "inherit" }}>{t(testi.text, lang)}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#6B4FA0,#4A2D7F)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 500, fontFamily: "'Jost',sans-serif" }}>{testi.initials}</div>
                  <div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 500, fontFamily: "'Jost',sans-serif" }}>{testi.name}</div>
                    <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#C8B8E8" }}>{t(testi.occasion, lang)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "7rem 3rem" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ position: "relative", borderRadius: "2rem", overflow: "hidden", padding: "7rem 4rem", textAlign: "center", border: "1px solid rgba(200,184,232,0.2)" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(107,79,160,0.2),rgba(13,8,22,0.95))" }} />
            <div style={{ position: "relative", zIndex: 2, maxWidth: 700, margin: "0 auto" }}>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.5em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "1.5rem" }}>{t({ en: "Order Your Gift", ur: "اپنا تحفہ آرڈر کریں" }, lang)}</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 300, lineHeight: 1.15, marginBottom: "1.5rem" }}>
                {t({ en: "Ready to make", ur: "کسی کو" }, lang)}<br />
                <em style={{ fontStyle: "italic", color: "#C8B8E8" }}>{t({ en: "someone smile?", ur: "خوش کرنے کے لیے تیار؟" }, lang)}</em>
              </h2>
              <p style={{ fontSize: "0.9rem", color: "rgba(250,247,244,0.6)", lineHeight: 1.8, marginBottom: "3rem" }}>
                {t({ en: "Reach out on WhatsApp or Instagram to start your custom order. We'll guide you from design to delivery with love.", ur: "اپنا کسٹم آرڈر شروع کرنے کے لیے واٹس ایپ یا انسٹاگرام پر رابطہ کریں۔" }, lang)}
              </p>
              <div style={{ display: "flex", gap: "1.25rem", justifyContent: "center", flexWrap: "wrap" }}>
                <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" style={{ padding: "1rem 2.25rem", background: "linear-gradient(135deg,#25D366,#128C7E)", color: "white", textDecoration: "none", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", borderRadius: "3rem" }}>
                  {t({ en: "Chat on WhatsApp", ur: "واٹس ایپ پر بات کریں" }, lang)}
                </a>
                <a href="https://instagram.com/blueribbongifts" target="_blank" rel="noreferrer" style={{ padding: "1rem 2.25rem", background: "linear-gradient(135deg,#E1306C,#833AB4)", color: "white", textDecoration: "none", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", borderRadius: "3rem" }}>
                  {t({ en: "Follow on Instagram", ur: "انسٹاگرام پر فالو کریں" }, lang)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(200,184,232,0.2)", padding: "4rem 3rem 3rem" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "3rem", marginBottom: "3rem" }}>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.8rem", fontWeight: 300, letterSpacing: "0.1em", marginBottom: "1rem" }}>
                Blue<span style={{ color: "#C8B8E8" }}>Ribbon</span>
              </div>
              <p style={{ fontSize: "0.8rem", lineHeight: 1.8, color: "rgba(250,247,244,0.5)", maxWidth: 280 }}>
                {t({ en: "Where every gift is a love letter. Handcrafted luxury gifts — made in Pakistan with heart.", ur: "جہاں ہر تحفہ محبت نامہ ہو۔ پاکستان میں دل سے بنائے گئے لکژری تحائف۔" }, lang)}
              </p>
            </div>
            <div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "1.5rem" }}>{t({ en: "Collections", ur: "کلیکشن" }, lang)}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[{ en: "Gift Hampers", ur: "گفٹ ہیمپرز" }, { en: "Bouquets", ur: "بوکے" }, { en: "Phone Cases", ur: "فون کیسز" }, { en: "Eidi Cards", ur: "عیدی کارڈز" }].map((item, i) => (
                  <a key={i} href="#gifts" style={{ fontSize: "0.8rem", color: "rgba(250,247,244,0.5)", textDecoration: "none" }}>{t(item, lang)}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "1.5rem" }}>{t({ en: "Connect", ur: "رابطہ" }, lang)}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[{ en: "WhatsApp", ur: "واٹس ایپ", href: "https://wa.me/923001234567" }, { en: "Instagram", ur: "انسٹاگرام", href: "https://instagram.com/blueribbongifts" }].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noreferrer" style={{ fontSize: "0.8rem", color: "rgba(250,247,244,0.5)", textDecoration: "none" }}>{t({ en: item.en, ur: item.ur }, lang)}</a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(200,184,232,0.15)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ fontSize: "0.7rem", color: "rgba(250,247,244,0.4)", letterSpacing: "0.1em" }}>
              {t({ en: "© 2025 BlueRibbon. Handcrafted with love in Pakistan.", ur: "© 2025 بلیو ربن۔ پاکستان میں محبت سے بنایا گیا۔" }, lang)}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&family=Noto+Nastaliq+Urdu:wght@400;500&display=swap');
        @keyframes orb-drift { 0%,100%{transform:translate(0,0);} 50%{transform:translate(20px,-15px);} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; overflow-x: hidden; }
      `}</style>
    </div>
  );
}

// ─────────────── Gift Card Component ───────────────
function GiftCard({ card, lang }: { card: typeof GIFT_CARDS[0]; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    ref.current.style.transform = `translateY(-10px) scale(1.01) rotateX(${y}deg) rotateY(${x}deg)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translateY(0) scale(1) rotateX(0) rotateY(0)";
    setHovered(false);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${hovered ? "rgba(200,184,232,0.4)" : "rgba(200,184,232,0.15)"}`, borderRadius: "1.25rem", overflow: "hidden", cursor: "pointer", transition: "border-color 0.5s, box-shadow 0.5s", boxShadow: hovered ? "0 40px 80px rgba(107,79,160,0.25)" : "none", transformStyle: "preserve-3d", perspective: 1000, position: "relative" }}
    >
      <div style={{ height: 260, background: card.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem", transition: "transform 0.8s cubic-bezier(0.23,1,0.32,1)", transform: hovered ? "scale(1.07)" : "scale(1)" }}>
        {card.emoji}
      </div>
      <div style={{ padding: "1.5rem" }}>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#C8B8E8", marginBottom: "0.75rem", fontFamily: "'Jost',sans-serif" }}>{card.tag[lang]}</div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.4rem", fontWeight: 400, lineHeight: 1.2, marginBottom: "0.5rem" }}>{card.name[lang]}</div>
        <div style={{ fontSize: "0.8rem", color: "rgba(250,247,244,0.55)", lineHeight: 1.7 }}>{card.desc[lang]}</div>
      </div>
      {hovered && (
        <div style={{ position: "absolute", bottom: "1.5rem", right: "1.5rem", width: 40, height: 40, background: "#6B4FA0", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>→</div>
      )}
    </div>
  );
}
