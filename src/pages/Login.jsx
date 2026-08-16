import { useEffect, useRef } from "react";
import gsap from "gsap";
import Logo from "../components/Logo";
import SmartImg from "../components/SmartImg";

export default function Login() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".login-visual", { opacity: 0, scale: 1.08, duration: 1 })
        .from(".login-visual-text", { opacity: 0, y: 24, duration: 0.7 }, "-=0.5")
        .from(".login-logo", { opacity: 0, y: -10, duration: 0.5 }, "-=0.6")
        .from(".login-heading", { opacity: 0, y: 16, duration: 0.6 }, "-=0.3")
        .from(".login-field", { opacity: 0, y: 16, duration: 0.5, stagger: 0.1 }, "-=0.3")
        .from(".login-submit", { opacity: 0, y: 16, duration: 0.5 }, "-=0.2");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="min-h-screen grid md:grid-cols-2">
      <div className="login-visual relative hidden md:block overflow-hidden">
        <SmartImg
          src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1200&q=80"
          alt="Fresh produce"
          label="FreshCart"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/70" />
        <div className="relative h-full flex flex-col justify-center px-14">
          <div className="login-visual-text">
            <h1 className="font-display text-4xl text-cream font-semibold mb-4 max-w-sm">
              Welcome back to FreshCart
            </h1>
            <p className="text-cream/80 max-w-sm leading-relaxed">
              Fresh groceries and organic produce, delivered to your
              doorstep.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="login-logo flex justify-center mb-8">
            <Logo dark />
          </div>
          <div className="login-heading text-center mb-8">
            <h2 className="font-display text-2xl text-ink font-semibold mb-2">
              Sign in to your account
            </h2>
            <p className="text-sm text-ink-soft">
              Don't have an account?{" "}
              <a href="#" className="text-orange font-medium hover:text-orange-dark">
                Create one
              </a>
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="login-field">
              <label className="text-sm text-ink block mb-1.5">Email Address</label>
              <div className="flex items-center bg-white border border-line rounded-xl px-4 py-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-ink-soft shrink-0">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="bg-transparent outline-none text-sm px-3 w-full placeholder:text-ink-soft/60"
                />
              </div>
            </div>

            <div className="login-field">
              <label className="text-sm text-ink block mb-1.5">Password</label>
              <div className="flex items-center bg-white border border-line rounded-xl px-4 py-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-ink-soft shrink-0">
                  <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="bg-transparent outline-none text-sm px-3 w-full placeholder:text-ink-soft/60"
                />
              </div>
            </div>

            <button
              type="submit"
              className="login-submit w-full bg-forest text-cream font-medium rounded-xl py-3.5 hover:bg-forest-soft transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
