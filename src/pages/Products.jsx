import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

gsap.registerPlugin(ScrollTrigger);

const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Top Rated"];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("Newest");
  const root = useRef(null);

  const filtered = useMemo(() => {
    let list = [...products];
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (activeCategory !== "All Categories") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (minPrice) list = list.filter((p) => p.price >= Number(minPrice));
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice));

    if (sort === "Price: Low to High") list.sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list.sort((a, b) => b.price - a.price);
    if (sort === "Top Rated") list.sort((a, b) => b.rating - a.rating);
    if (sort === "Newest") list.sort((a, b) => b.id - a.id);

    return list;
  }, [query, activeCategory, minPrice, maxPrice, sort]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".products-heading", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power3.out",
      });
      gsap.from(".sidebar-item", {
        opacity: 0,
        x: -12,
        duration: 0.4,
        stagger: 0.04,
        ease: "power3.out",
        delay: 0.15,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".product-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: { each: 0.04, grid: "auto", from: "start" },
          ease: "power3.out",
        }
      );
    }, root);
    return () => ctx.revert();
  }, [filtered]);

  return (
    <div ref={root} className="bg-cream min-h-screen">
      <TopBar />
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        <div className="flex items-center gap-1.5 text-xs text-ink-soft mb-6">
          <Link to="/" className="hover:text-ink transition-colors">🏠</Link>
          <span>/</span>
          <span className="text-ink">All Products</span>
        </div>

        <div className="grid md:grid-cols-[220px_1fr] gap-8">
          <aside>
            <p className="text-sm font-medium text-ink mb-3">Categories</p>
            <ul className="space-y-1 mb-8">
              <li>
                <button
                  onClick={() => setActiveCategory("All Categories")}
                  className={`sidebar-item w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                    activeCategory === "All Categories"
                      ? "bg-forest text-cream"
                      : "text-ink-soft hover:bg-white"
                  }`}
                >
                  All Categories
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.name}>
                  <button
                    onClick={() => setActiveCategory(c.name)}
                    className={`sidebar-item w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                      activeCategory === c.name
                        ? "bg-forest text-cream"
                        : "text-ink-soft hover:bg-white"
                    }`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>

            <p className="text-sm font-medium text-ink mb-3">Price Range</p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-white border border-line rounded-lg px-3 py-2 text-sm outline-none placeholder:text-ink-soft/60"
              />
              <span className="text-ink-soft text-sm">—</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-white border border-line rounded-lg px-3 py-2 text-sm outline-none placeholder:text-ink-soft/60"
              />
            </div>
          </aside>

          <div>
            <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
              <div>
                <h1 className="products-heading font-display text-2xl font-semibold text-ink">
                  {query
                    ? `Results for "${query}"`
                    : activeCategory === "All Categories"
                    ? "All Products"
                    : activeCategory}
                </h1>
                <p className="text-sm text-ink-soft mt-1 flex items-center gap-2">
                  {filtered.length} products found
                  {query && (
                    <button
                      onClick={() => setSearchParams({})}
                      className="text-orange hover:text-orange-dark underline underline-offset-2"
                    >
                      Clear search
                    </button>
                  )}
                </p>
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-white border border-line rounded-lg px-3 py-2 text-sm text-ink-soft outline-none"
              >
                {sortOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            {filtered.length === 0 ? (
              <p className="text-sm text-ink-soft">
                No products match those filters.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
