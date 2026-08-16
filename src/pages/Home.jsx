import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SmartImg from "../components/SmartImg";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

gsap.registerPlugin(ScrollTrigger);

const perks = [
  {
    title: "Free Delivery",
    text: "Orders over $20",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M2 7h11v9H2z M13 10h4l4 3.5V16h-8z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="6.5" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16.5" cy="18" r="1.7" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    title: "100% Organic",
    text: "Certified products",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3c4 1 7 4 7 9a7 7 0 0 1-14 0c0-5 3-8 7-9Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M12 9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Same Day",
    text: "Express delivery",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Secure Pay",
    text: "Safe checkout",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Home() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-badge", { opacity: 0, y: 10, duration: 0.5 })
        .from(".hero-heading", { opacity: 0, y: 30, duration: 0.8 }, "-=0.25")
        .from(".hero-sub", { opacity: 0, y: 16, duration: 0.6 }, "-=0.45")
        .from(".hero-cta", { opacity: 0, y: 12, duration: 0.5, stagger: 0.08 }, "-=0.35");

      gsap.from(".perk-item", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".perks-bar", start: "top 90%" },
      });

      gsap.from(".cat-item", {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cat-grid", start: "top 85%" },
      });

      gsap.from(".product-card", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".product-grid", start: "top 85%" },
      });

      gsap.from(".promo-content", {
        opacity: 0,
        x: -30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".promo-section", start: "top 82%" },
      });
      gsap.from(".promo-visual", {
        opacity: 0,
        x: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".promo-section", start: "top 82%" },
      });

      gsap.from(".newsletter-content", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".newsletter-section", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-8">
        <div className="relative rounded-[1.75rem] overflow-hidden aspect-[16/8] md:aspect-[21/8]">
          <img
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1600&q=80"
            alt="Fresh vegetables"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/1600x700/143824/FAF3E7?font=poppins&text=FreshCart";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/50 to-transparent" />
          <div className="relative h-full flex flex-col justify-center px-8 md:px-14 max-w-lg">
            <span className="hero-badge inline-block w-fit bg-cream/15 text-cream text-xs px-3 py-1.5 rounded-full mb-4 backdrop-blur-sm">
              🌾 Farm-Fresh & Organic
            </span>
            <h1 className="hero-heading font-display text-3xl md:text-5xl font-semibold text-cream leading-tight mb-4">
              Nourish your home with{" "}
              <span className="text-orange">Earth's finest</span>
            </h1>
            <p className="hero-sub text-cream/85 text-sm md:text-base mb-7 leading-relaxed">
              Fresh, organic groceries delivered from local farms to your
              doorstep. Quality you can taste, convenience you deserve.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#products"
                className="hero-cta bg-orange text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-orange-dark transition-colors flex items-center gap-2"
              >
                Shop Now →
              </a>
              <a
                href="#categories"
                className="hero-cta bg-cream/10 text-cream text-sm font-medium px-6 py-3 rounded-full hover:bg-cream/20 transition-colors backdrop-blur-sm"
              >
                Browse Categories
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="perks-bar max-w-7xl mx-auto px-6 md:px-10 pt-10">
        <div className="bg-white rounded-2xl shadow-sm border border-line/60 grid grid-cols-2 md:grid-cols-4 gap-6 px-8 py-6">
          {perks.map((p) => (
            <div key={p.title} className="perk-item flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-cream text-orange flex items-center justify-center shrink-0">
                {p.icon}
              </span>
              <div>
                <p className="text-sm font-medium text-ink">{p.title}</p>
                <p className="text-xs text-ink-soft">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="max-w-7xl mx-auto px-6 md:px-10 pt-16 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold text-ink mb-1">
          Browse Categories
        </h2>
        <p className="text-sm text-ink-soft mb-8">Find exactly what you need</p>
        <div className="cat-grid grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4">
          {categories.map((c) => (
            <div key={c.name} className="cat-item text-center cursor-pointer group">
              <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-line/60 mb-2 group-hover:border-orange/50 transition-colors">
                <SmartImg src={c.img} alt={c.name} label={c.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-ink-soft leading-tight">{c.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-6 md:px-10 pt-16 scroll-mt-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink mb-1">
              Popular Products
            </h2>
            <p className="text-sm text-ink-soft">Top-rated products this season</p>
          </div>
          <a href="/products" className="text-sm text-orange font-medium hover:text-orange-dark flex items-center gap-1">
            View All →
          </a>
        </div>
        <div className="product-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {products.slice(0, 10).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="promo-section max-w-7xl mx-auto px-6 md:px-10 pt-16">
        <div className="bg-forest rounded-[1.75rem] overflow-hidden grid md:grid-cols-2 items-center px-8 md:px-14 py-10 md:py-0 md:h-72">
          <div className="promo-content">
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-cream mb-3">
              Get fresh groceries in minutes
            </h3>
            <p className="text-cream/75 text-sm mb-6 max-w-sm leading-relaxed">
              Download the FreshCart app for exclusive deals, real-time
              tracking, and the freshest selection delivered right to your
              door.
            </p>
            <div className="flex items-center gap-3">
              <button className="bg-white text-forest text-sm font-medium px-5 py-2.5 rounded-lg">
                App Store
              </button>
              <button className="bg-cream/10 text-cream text-sm font-medium px-5 py-2.5 rounded-lg">
                Google Play
              </button>
            </div>
          </div>
          <div className="promo-visual hidden md:flex justify-end items-center h-full">
            <SmartImg
              src="https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=500&q=80"
              alt="Delivery"
              label="Delivery"
              className="h-44 w-44 object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="newsletter-section max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="newsletter-content bg-white rounded-[1.75rem] border border-line/60 text-center px-8 py-14">
          <span className="inline-flex w-12 h-12 rounded-full bg-cream items-center justify-center text-xl mb-5">
            ✉️
          </span>
          <h3 className="font-display text-2xl font-semibold text-ink mb-2">
            Subscribe to our Newsletter
          </h3>
          <p className="text-sm text-ink-soft max-w-md mx-auto mb-7 leading-relaxed">
            Get weekly updates on fresh produce, seasonal offers, and
            exclusive discounts right to your inbox.
          </p>
          <form
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full sm:flex-1 bg-cream border border-line rounded-xl px-4 py-3 text-sm outline-none placeholder:text-ink-soft/60"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-forest text-cream text-sm font-medium px-6 py-3 rounded-xl hover:bg-forest-soft transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
