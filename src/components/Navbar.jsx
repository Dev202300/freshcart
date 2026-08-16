import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? "text-orange font-medium" : "text-ink-soft hover:text-ink"
    }`;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <header className="bg-white border-b border-line/70 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center gap-6 px-6 md:px-10 py-4">
        <NavLink to="/" end>
          <Logo dark />
        </NavLink>

        <nav className="hidden md:flex items-center gap-7 ml-2">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Products</NavLink>
          <NavLink to="/deals" className={linkClass}>Deals</NavLink>
        </nav>

        <form
          onSubmit={handleSearch}
          className="flex-1 hidden sm:flex items-center bg-cream rounded-full px-4 py-2.5 ml-2"
        >
          <button type="submit" aria-label="Search" className="shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-ink-soft">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for groceries..."
            className="bg-transparent outline-none text-sm px-3 w-full placeholder:text-ink-soft/70"
          />
        </form>

        <div className="flex items-center gap-4 ml-auto md:ml-0">
          <Link to="/cart" className="relative" aria-label="Cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-ink">
              <path
                d="M3 4h2l2.4 12.2A2 2 0 0 0 9.36 18h8.28a2 2 0 0 0 1.96-1.6L21 8H6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.5" cy="21.5" r="1.4" fill="currentColor" />
              <circle cx="17.5" cy="21.5" r="1.4" fill="currentColor" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-orange text-white text-[10px] rounded-full w-4.5 h-4.5 flex items-center justify-center min-w-[18px] min-h-[18px]">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-1"
            >
              <div className="w-8 h-8 rounded-full bg-forest text-cream flex items-center justify-center text-sm font-medium">
                J
              </div>
              <span className="text-ink-soft text-xs">▾</span>
            </button>
            {menuOpen && (
              <div
                onMouseLeave={() => setMenuOpen(false)}
                className="absolute right-0 top-full mt-2 w-44 bg-white border border-line rounded-xl shadow-md py-2 z-50"
              >
                <Link
                  to="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm text-ink hover:bg-cream transition-colors"
                >
                  My Orders
                </Link>
                <Link
                  to="/account"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm text-ink hover:bg-cream transition-colors"
                >
                  My Account
                </Link>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-ink hover:bg-cream transition-colors"
                >
                  Sign Out
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
