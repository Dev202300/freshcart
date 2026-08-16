import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import gsap from "gsap";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SmartImg from "../components/SmartImg";
import { orders } from "../data/orders";
import { products } from "../data/products";

const statusStyle = {
  Delivered: "bg-green-100 text-green-700",
  "Out for Delivery": "bg-orange/15 text-orange-dark",
  Placed: "bg-blue-100 text-blue-700",
};

export default function OrderDetail() {
  const { id } = useParams();
  const order = orders.find((o) => o.id === id) || orders[0];
  const root = useRef(null);

  const lineItems = order.items.map((it) => ({
    ...it,
    product: products.find((p) => p.id === it.id),
  }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".order-heading", { opacity: 0, y: 16, duration: 0.5 })
        .from(".otp-box", { opacity: 0, y: 20, duration: 0.6 }, "-=0.2")
        .from(".otp-digit", { opacity: 0, y: 12, duration: 0.4, stagger: 0.06 }, "-=0.4")
        .from(".order-map", { opacity: 0, scale: 0.98, duration: 0.6 }, "-=0.3")
        .from(".summary-card", { opacity: 0, x: 20, duration: 0.6, stagger: 0.1 }, "-=0.6")
        .from(".timeline-step", { opacity: 0, x: -16, duration: 0.4, stagger: 0.08 }, "-=0.4");

      gsap.fromTo(
        ".timeline-fill",
        { scaleY: 0 },
        { scaleY: 1, duration: 1.2, ease: "power2.out", delay: 0.6 }
      );

      gsap.to(".map-pin", {
        y: -8,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, root);
    return () => ctx.revert();
  }, [id]);

  const doneCount = order.timeline.filter((t) => t.done).length;

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="max-w-5xl mx-auto px-6 md:px-10 py-10">
        <Link
          to="/orders"
          className="text-sm text-ink-soft hover:text-ink transition-colors flex items-center gap-1.5 mb-4"
        >
          ← Back to Orders
        </Link>

        <div className="order-heading flex items-start justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Order #{order.id}
            </h1>
            <p className="text-sm text-ink-soft mt-1">Placed on {order.date}</p>
          </div>
          <span
            className={`text-xs font-medium px-3 py-1.5 rounded-full shrink-0 ${statusStyle[order.status]}`}
          >
            {order.status}
          </span>
        </div>

        <div className="grid md:grid-cols-[1fr_320px] gap-6">
          <div>
            {order.status !== "Delivered" && (
              <div className="otp-box bg-forest rounded-2xl p-6 mb-6">
                <p className="text-cream text-sm font-medium flex items-center gap-2 mb-1">
                  🔑 Delivery OTP
                </p>
                <p className="text-cream/60 text-xs mb-4">
                  Share this with your delivery partner
                </p>
                <div className="flex gap-2">
                  {order.otp.split("").map((d, i) => (
                    <span
                      key={i}
                      className="otp-digit w-10 h-12 rounded-lg bg-cream/10 text-cream font-display text-xl flex items-center justify-center"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="order-map relative rounded-2xl overflow-hidden aspect-[16/9] bg-white border border-line/70 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 bg-[linear-gradient(#e7dfcf_1px,transparent_1px),linear-gradient(90deg,#e7dfcf_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />
              <span className="map-pin text-3xl relative">📍</span>
              <span className="absolute bottom-2 right-3 text-[10px] text-ink-soft/60">
                Map preview
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-line/70 p-6 mb-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-6">
                Delivery Progress
              </h2>
              <div className="relative pl-9">
                <div className="absolute left-3.5 top-2 bottom-2 w-px bg-line" />
                <div
                  className="timeline-fill absolute left-3.5 top-2 w-px bg-forest origin-top"
                  style={{
                    height: `${(doneCount / order.timeline.length) * 100}%`,
                  }}
                />
                {order.timeline.map((step) => (
                  <div key={step.label} className="timeline-step relative pb-9 last:pb-0">
                    <span
                      className={`absolute -left-9 top-0 w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                        step.done ? "bg-forest text-cream" : "bg-line text-ink-soft"
                      }`}
                    >
                      {step.done ? "✓" : ""}
                    </span>
                    <p
                      className={`text-sm font-medium ${
                        step.done ? "text-ink" : "text-ink-soft"
                      }`}
                    >
                      {step.label}
                    </p>
                    {step.time && (
                      <p className="text-xs text-ink-soft mt-0.5">{step.time}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-line/70 p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center font-medium">
                  {order.partner[0]}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{order.partner}</p>
                  <p className="text-xs text-ink-soft">Delivery Partner</p>
                </div>
              </div>
              <button className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-ink hover:bg-line transition-colors">
                📞
              </button>
            </div>
          </div>

          <div>
            <div className="summary-card bg-white rounded-2xl border border-line/70 p-6 mb-6">
              <p className="text-sm font-medium text-ink flex items-center gap-1.5 mb-3">
                📍 Delivery Address
              </p>
              <p className="text-sm text-ink-soft leading-relaxed">
                {order.address.label}
                <br />
                {order.address.line1}
                <br />
                {order.address.line2}
              </p>
            </div>

            <div className="summary-card bg-white rounded-2xl border border-line/70 p-6">
              <p className="text-sm font-medium text-ink mb-4">
                Items ({lineItems.length})
              </p>
              <div className="space-y-4 mb-4">
                {lineItems.map(({ id, qty, product }) => {
                  if (!product) return null;
                  return (
                    <div key={id} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-line/70 shrink-0">
                        <SmartImg
                          src={product.img}
                          alt={product.name}
                          label={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-ink truncate">
                          {product.name} {product.unit}
                        </p>
                        <p className="text-xs text-ink-soft">x{qty}</p>
                      </div>
                      <span className="text-sm text-ink font-medium shrink-0">
                        ${(product.price * qty).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-line pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-ink-soft">
                  <span>Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Delivery</span>
                  <span>{order.delivery === 0 ? "Free" : `$${order.delivery.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-display font-semibold text-ink pt-2 border-t border-line">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
