import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const tabs = ["Profile", "Addresses", "Payment Methods", "Preferences"];

export default function Account() {
  const [tab, setTab] = useState("Profile");
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".account-heading, .account-sidebar, .account-panel", {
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
      gsap.from(".account-panel > *", {
        opacity: 0,
        y: 14,
        duration: 0.4,
        stagger: 0.05,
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
        <h1 className="account-heading font-display text-3xl font-semibold text-ink mb-8">
          My Account
        </h1>

        <div className="grid md:grid-cols-[220px_1fr] gap-8">
          <aside className="account-sidebar">
            <div className="bg-white rounded-2xl border border-line/70 p-5 mb-4 text-center">
              <div className="w-16 h-16 rounded-full bg-forest text-cream flex items-center justify-center text-xl font-medium mx-auto mb-3">
                J
              </div>
              <p className="text-sm font-medium text-ink">Jordan Alaoui</p>
              <p className="text-xs text-ink-soft">jordan@example.com</p>
            </div>
            <ul className="space-y-1">
              {tabs.map((t) => (
                <li key={t}>
                  <button
                    onClick={() => setTab(t)}
                    className={`w-full text-left text-sm px-4 py-2.5 rounded-lg transition-colors ${
                      tab === t
                        ? "bg-forest text-cream"
                        : "bg-white border border-line/70 text-ink-soft hover:border-orange/50"
                    }`}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="account-panel bg-white rounded-2xl border border-line/70 p-6 md:p-8">
            {tab === "Profile" && (
              <>
                <h2 className="font-display text-xl font-semibold text-ink mb-6">
                  Profile Details
                </h2>
                <div className="grid sm:grid-cols-2 gap-5 mb-6">
                  <div>
                    <label className="text-sm text-ink block mb-1.5">Full Name</label>
                    <input
                      defaultValue="Jordan Alaoui"
                      className="w-full bg-cream border border-line rounded-xl px-4 py-3 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-ink block mb-1.5">Email Address</label>
                    <input
                      defaultValue="jordan@example.com"
                      className="w-full bg-cream border border-line rounded-xl px-4 py-3 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-ink block mb-1.5">Phone Number</label>
                    <input
                      defaultValue="+1 (111) 123-4567"
                      className="w-full bg-cream border border-line rounded-xl px-4 py-3 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-ink block mb-1.5">Date of Birth</label>
                    <input
                      type="date"
                      className="w-full bg-cream border border-line rounded-xl px-4 py-3 text-sm outline-none"
                    />
                  </div>
                </div>
                <button className="bg-forest text-cream text-sm font-medium rounded-xl px-6 py-3 hover:bg-forest-soft transition-colors">
                  Save Changes
                </button>
              </>
            )}

            {tab === "Addresses" && (
              <>
                <h2 className="font-display text-xl font-semibold text-ink mb-6">
                  Saved Addresses
                </h2>
                <div className="space-y-4 mb-6">
                  <div className="border border-line rounded-xl p-4 flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-ink mb-1">Home</p>
                      <p className="text-sm text-ink-soft">
                        New Market Road, New York, NY 876543
                      </p>
                    </div>
                    <span className="text-xs bg-cream text-ink-soft px-2.5 py-1 rounded-full">
                      Default
                    </span>
                  </div>
                  <div className="border border-line rounded-xl p-4">
                    <p className="text-sm font-medium text-ink mb-1">Work</p>
                    <p className="text-sm text-ink-soft">
                      123 Green Valley Rd, Portland, OR 97205
                    </p>
                  </div>
                </div>
                <button className="border border-line text-ink text-sm font-medium rounded-xl px-6 py-3 hover:bg-cream transition-colors">
                  + Add New Address
                </button>
              </>
            )}

            {tab === "Payment Methods" && (
              <>
                <h2 className="font-display text-xl font-semibold text-ink mb-6">
                  Payment Methods
                </h2>
                <div className="border border-line rounded-xl p-4 flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-7 rounded bg-forest text-cream text-[10px] flex items-center justify-center font-medium">
                      VISA
                    </span>
                    <div>
                      <p className="text-sm text-ink">•••• •••• •••• 4242</p>
                      <p className="text-xs text-ink-soft">Expires 08/28</p>
                    </div>
                  </div>
                  <span className="text-xs bg-cream text-ink-soft px-2.5 py-1 rounded-full">
                    Default
                  </span>
                </div>
                <button className="border border-line text-ink text-sm font-medium rounded-xl px-6 py-3 hover:bg-cream transition-colors">
                  + Add Payment Method
                </button>
              </>
            )}

            {tab === "Preferences" && (
              <>
                <h2 className="font-display text-xl font-semibold text-ink mb-6">
                  Preferences
                </h2>
                <div className="space-y-4">
                  {[
                    "Order updates via email",
                    "Weekly newsletter",
                    "Deals and promotions",
                    "SMS delivery alerts",
                  ].map((label) => (
                    <label key={label} className="flex items-center justify-between">
                      <span className="text-sm text-ink">{label}</span>
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-orange" />
                    </label>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
