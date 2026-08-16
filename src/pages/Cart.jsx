import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SmartImg from "../components/SmartImg";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { lines, subtotal, setQty, removeItem } = useCart();
  const root = useRef(null);
  const delivery = subtotal >= 20 || subtotal === 0 ? 0 : 5;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + delivery + tax).toFixed(2);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cart-heading", {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.from(".cart-line", {
        opacity: 0,
        y: 18,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.1,
      });
      gsap.from(".cart-summary", {
        opacity: 0,
        x: 20,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.2,
      });
    }, root);
    return () => ctx.revert();
  }, [lines.length]);

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="max-w-5xl mx-auto px-6 md:px-10 py-10">
        <h1 className="cart-heading font-display text-3xl font-semibold text-ink mb-8">
          Your Cart
        </h1>

        {lines.length === 0 ? (
          <div className="bg-white rounded-2xl border border-line/70 p-14 text-center">
            <p className="text-4xl mb-4">🛒</p>
            <p className="text-ink font-medium mb-1">Your cart is empty</p>
            <p className="text-sm text-ink-soft mb-6">
              Add a few fresh picks from our products to get started.
            </p>
            <Link
              to="/products"
              className="inline-block bg-orange text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-orange-dark transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-[1fr_320px] gap-6 items-start">
            <div className="space-y-4">
              {lines.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="cart-line bg-white rounded-2xl border border-line/70 p-4 flex items-center gap-4"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="w-20 h-20 rounded-xl overflow-hidden border border-line/70 shrink-0 bg-cream"
                  >
                    <SmartImg
                      src={product.img}
                      alt={product.name}
                      label={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${product.id}`}
                      className="text-sm font-medium text-ink hover:text-orange-dark transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-ink-soft mt-0.5">
                      {product.unit} · ${product.price.toFixed(2)} each
                    </p>
                  </div>

                  <div className="flex items-center border border-line rounded-lg shrink-0">
                    <button
                      onClick={() => setQty(product.id, qty - 1)}
                      className="w-8 h-9 flex items-center justify-center text-ink-soft hover:text-ink transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm font-medium text-ink">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty(product.id, qty + 1)}
                      className="w-8 h-9 flex items-center justify-center text-ink-soft hover:text-ink transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <span className="text-sm font-display font-semibold text-ink w-16 text-right shrink-0">
                    ${(product.price * qty).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-ink-soft hover:text-orange-dark transition-colors shrink-0"
                    aria-label={`Remove ${product.name}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary bg-white rounded-2xl border border-line/70 p-6 sticky top-24">
              <h2 className="font-display text-lg font-semibold text-ink mb-5">
                Order Summary
              </h2>
              <div className="space-y-2.5 text-sm mb-5">
                <div className="flex justify-between text-ink-soft">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Delivery</span>
                  <span>{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-display font-semibold text-ink pt-3 border-t border-line">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-forest text-cream text-sm font-medium rounded-xl py-3.5 hover:bg-forest-soft transition-colors">
                Checkout
              </button>
              <Link
                to="/products"
                className="block text-center text-sm text-ink-soft hover:text-ink transition-colors mt-4"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
