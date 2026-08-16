import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

gsap.registerPlugin(ScrollTrigger);

export default function Deals() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".deals-heading", { opacity: 0, y: 20, duration: 0.7 })
        .from(".deals-sub", { opacity: 0, y: 14, duration: 0.6 }, "-=0.4");

      gsap.from(".product-card", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: {
          each: 0.05,
          grid: "auto",
          from: "start",
        },
        ease: "power3.out",
        scrollTrigger: { trigger: ".deals-grid", start: "top 88%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="bg-orange">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 text-center">
          <h1 className="deals-heading font-display text-3xl md:text-4xl font-semibold text-white mb-3">
            ⚡ Flash Deals ⚡
          </h1>
          <p className="deals-sub text-white/90 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Limited-time offers on your favorite organic products. Grab them
            before they're gone!
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="deals-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
