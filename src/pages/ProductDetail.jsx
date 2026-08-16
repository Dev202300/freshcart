import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import SmartImg from "../components/SmartImg";
import { products } from "../data/products";
import { reviews, ratingBreakdown } from "../data/orders";
import { useCart } from "../context/CartContext";

gsap.registerPlugin(ScrollTrigger);


export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const root = useRef(null);
  const btnRef = useRef(null);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  const maxCount = Math.max(...ratingBreakdown.map((r) => r.count), 1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".pd-image", { opacity: 0, scale: 0.96, duration: 0.6 })
        .from(".pd-info > *", { opacity: 0, y: 14, duration: 0.5, stagger: 0.07 }, "-=0.4");

      gsap.from(".review-bar-fill", {
        scaleX: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.3,
      });

      gsap.from(".review-item", {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".reviews-section", start: "top 85%" },
      });

      gsap.from(".related-card", {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".related-section", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, [id]);

  const handleAddToCart = () => {
    addItem(product.id, qty);
    gsap.fromTo(
      btnRef.current,
      { scale: 1 },
      { scale: 1.04, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }
    );
  };

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-8">
        <div className="flex items-center gap-1.5 text-xs text-ink-soft mb-4">
          <Link to="/" className="hover:text-ink transition-colors">🏠</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-ink transition-colors">Products</Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-ink">{product.name} {product.unit}</span>
        </div>

        <Link to="/products" className="text-sm text-ink-soft hover:text-ink transition-colors flex items-center gap-1.5 mb-6">
          ← Back
        </Link>

        <div className="bg-white rounded-2xl border border-line/70 p-6 md:p-10 grid md:grid-cols-2 gap-10 mb-14">
          <div className="pd-image relative rounded-2xl overflow-hidden aspect-square bg-cream">
            <span className="absolute top-3 left-3 bg-orange text-white text-xs font-medium px-2.5 py-1.5 rounded-full z-10">
              {product.off}
            </span>
            <SmartImg
              src={product.img}
              alt={product.name}
              label={product.name}
              className="w-full h-full object-contain p-6"
            />
          </div>

          <div className="pd-info flex flex-col">
            <p className="text-xs uppercase tracking-wide text-ink-soft">
              {product.category}
            </p>
            <h1 className="font-display text-3xl font-semibold text-ink mt-2">
              {product.name} {product.unit}
            </h1>
            <div className="flex items-center gap-1.5 text-sm text-ink-soft mt-3">
              <span className="text-orange">
                {"★".repeat(Math.round(product.rating))}
                {"☆".repeat(5 - Math.round(product.rating))}
              </span>
              {product.rating} ({product.reviews} reviews)
            </div>

            <div className="flex items-baseline gap-2 mt-6">
              <span className="font-display text-3xl font-semibold text-ink">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-ink-soft/60 line-through">
                ${product.was.toFixed(2)}
              </span>
              <span className="text-sm text-ink-soft">/ {product.unit}</span>
            </div>

            <p className="text-sm text-ink-soft mt-4">{product.desc}</p>

            <p className="text-sm text-green-700 mt-4 flex items-center gap-1.5">
              ✓ In Stock ({product.stock} available)
            </p>

            <div className="flex items-center gap-3 mt-8">
              <div className="flex items-center border border-line rounded-xl">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-ink-soft hover:text-ink transition-colors"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium text-ink">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-10 h-11 flex items-center justify-center text-ink-soft hover:text-ink transition-colors"
                >
                  +
                </button>
              </div>
              <button
                ref={btnRef}
                onClick={handleAddToCart}
                className="flex-1 bg-orange text-white text-sm font-medium rounded-xl py-3.5 hover:bg-orange-dark transition-colors flex items-center justify-center gap-2"
              >
                🛒 Add to Cart
              </button>
            </div>
          </div>
        </div>

        <div className="reviews-section mb-14">
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">
            Customer Reviews
          </h2>
          <div className="bg-white rounded-2xl border border-line/70 p-6 md:p-8">
            <div className="grid md:grid-cols-[180px_1fr] gap-8 pb-6 border-b border-line">
              <div className="text-center md:text-left">
                <p className="font-display text-4xl font-semibold text-ink">
                  {product.rating}
                </p>
                <p className="text-orange text-lg mt-1">
                  {"★".repeat(Math.round(product.rating))}
                  {"☆".repeat(5 - Math.round(product.rating))}
                </p>
                <p className="text-xs text-ink-soft mt-1">{product.reviews} reviews</p>
              </div>
              <div className="space-y-2 self-center">
                {ratingBreakdown.map((r) => (
                  <div key={r.stars} className="flex items-center gap-3">
                    <span className="text-xs text-ink-soft w-6">{r.stars}★</span>
                    <div className="flex-1 h-2 rounded-full bg-line overflow-hidden">
                      <div
                        className="review-bar-fill h-full bg-orange rounded-full origin-left"
                        style={{ width: `${(r.count / maxCount) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-ink-soft w-4 text-right">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 divide-y divide-line">
              {reviews.map((r, i) => (
                <div key={i} className="review-item py-5 first:pt-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-9 h-9 rounded-full bg-cream text-ink-soft text-xs flex items-center justify-center font-medium">
                      {r.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">{r.name}</p>
                      <p className="text-xs text-ink-soft">{r.date}</p>
                    </div>
                  </div>
                  <p className="text-orange text-sm mb-2">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </p>
                  <p className="text-sm text-ink-soft leading-relaxed mb-2">{r.text}</p>
                  <p className="text-xs text-ink-soft flex items-center gap-1">
                    👍 Helpful ({r.helpful})
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="related-section pb-16">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink mb-1">
                  Related Products
                </h2>
                <p className="text-sm text-ink-soft">More from {product.category}</p>
              </div>
              <Link to="/products" className="text-sm text-orange font-medium hover:text-orange-dark">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
              {related.map((p) => (
                <div key={p.id} className="related-card">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
