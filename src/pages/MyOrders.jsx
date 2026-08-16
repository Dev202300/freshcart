import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SmartImg from "../components/SmartImg";
import { orders } from "../data/orders";
import { products } from "../data/products";

const tabs = ["All Orders", "Placed", "Out for Delivery", "Delivered"];

const statusStyle = {
  Delivered: "bg-green-100 text-green-700",
  "Out for Delivery": "bg-orange/15 text-orange-dark",
  Placed: "bg-blue-100 text-blue-700",
};

export default function MyOrders() {
  const [tab, setTab] = useState("All Orders");
  const root = useRef(null);

  const filtered =
    tab === "All Orders" ? orders : orders.filter((o) => o.status === tab);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".orders-heading, .orders-tabs", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".order-card", {
        opacity: 0,
        y: 24,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, [tab]);

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="max-w-5xl mx-auto px-6 md:px-10 py-10">
        <h1 className="orders-heading font-display text-3xl font-semibold text-ink mb-6">
          My Orders
        </h1>

        <div className="orders-tabs flex flex-wrap gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`text-sm px-4 py-2 rounded-full transition-colors ${
                tab === t
                  ? "bg-forest text-cream"
                  : "bg-white border border-line text-ink-soft hover:border-orange/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-ink-soft">No orders in this category yet.</p>
        ) : (
          <div className="space-y-5">
            {filtered.map((order) => (
              <Link
                to={`/orders/${order.id}`}
                key={order.id}
                className="order-card block bg-white rounded-2xl border border-line/70 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-medium text-ink">Order #{order.id}</p>
                    <p className="text-xs text-ink-soft flex items-center gap-1.5 mt-1">
                      📅 {order.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-medium px-3 py-1.5 rounded-full ${statusStyle[order.status]}`}
                    >
                      {order.status}
                    </span>
                    <span className="text-ink-soft">→</span>
                  </div>
                </div>

                <div className="flex gap-3 mb-4">
                  {order.items.map((it) => {
                    const p = products.find((x) => x.id === it.id);
                    if (!p) return null;
                    return (
                      <div
                        key={it.id}
                        className="w-16 h-16 rounded-lg overflow-hidden border border-line/70"
                      >
                        <SmartImg
                          src={p.img}
                          alt={p.name}
                          label={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-soft">{order.items.length} items</span>
                  <span className="font-display font-semibold text-ink">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
