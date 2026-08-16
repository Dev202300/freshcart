export default function Footer() {
  return (
    <footer className="bg-forest text-cream/80 pt-14 pb-6 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 pb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
              <circle cx="7" cy="21" r="2.4" fill="#FAF3E7" />
              <circle cx="19" cy="21" r="2.4" fill="#FAF3E7" />
              <path
                d="M3 6h3l2.4 12.2a1.5 1.5 0 0 0 1.47 1.2h9.6a1.5 1.5 0 0 0 1.47-1.18L23 9H7"
                stroke="#FAF3E7"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display font-semibold text-lg text-cream">FreshCart</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Bringing fresh, organic groceries straight from local farms to
            your doorstep. Nourish your home with Earth's finest.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="#FAF3E7" strokeWidth="1.7" />
                <circle cx="12" cy="12" r="4.2" stroke="#FAF3E7" strokeWidth="1.7" />
                <circle cx="17.3" cy="6.7" r="1.1" fill="#FAF3E7" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M14.5 8.5h2V5.3c-.35-.05-1.54-.15-2.94-.15-2.9 0-4.9 1.77-4.9 5.02V13H6v3.6h3.16V23h3.7v-6.4h3.03l.48-3.6h-3.51v-2.4c0-1.04.28-1.75 1.64-1.75Z"
                  fill="#FAF3E7"
                />
              </svg>
            </a>
            <a
              href="#"
              aria-label="X"
              className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center hover:bg-cream/20 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M2.5 2.5l7.6 9.7L2.9 21.5h2.3l6.6-7.6 5.3 7.6h4.4l-8-10.2 6.9-7.8h-2.3l-6 6.9-4.7-6.9H2.5Z"
                  fill="#FAF3E7"
                />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-cream mb-4">Quick Links</p>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-cream transition-colors">All Products</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Flash Deals</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Track Order</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Delivery Partner</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-cream mb-4">Customer Service</p>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-cream transition-colors">My Account</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Order History</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Addresses</a></li>
            <li><a href="#" className="hover:text-cream transition-colors">Help Center</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-cream mb-4">Contact Us</p>
          <ul className="space-y-2.5 text-sm">
            <li>123 Green Valley Rd, Portland</li>
            <li>+1 (111) 123-4567</li>
            <li>hello@freshcart.example</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-cream/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/60">
        <p>© 2026 FreshCart. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
