import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import SmartImg from "./SmartImg";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const btnRef = useRef(null);
  const { addItem } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product.id, 1);
    gsap.fromTo(
      btnRef.current,
      { scale: 1 },
      { scale: 1.35, duration: 0.15, yoyo: true, repeat: 1, ease: "power1.inOut" }
    );
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card block bg-white rounded-2xl p-4 border border-line/70 hover:shadow-md transition-shadow"
    >
      <div className="relative rounded-xl overflow-hidden aspect-square mb-4 bg-cream">
        <span className="absolute top-2 left-2 bg-orange text-white text-[11px] font-medium px-2 py-1 rounded-full z-10">
          {product.off}
        </span>
        <SmartImg
          src={product.img}
          alt={product.name}
          label={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <p className="text-sm text-ink font-medium mb-1">{product.name}</p>
      <div className="flex items-center gap-1 text-xs text-ink-soft mb-2">
        <span className="text-orange">★</span> {product.rating} ({product.reviews})
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="text-ink font-display font-semibold">
            ${product.price.toFixed(1)}
          </span>
          <span className="text-xs text-ink-soft">/{product.unit}</span>
          <span className="text-xs text-ink-soft/60 line-through">
            ${product.was.toFixed(1)}
          </span>
        </div>
        <button
          ref={btnRef}
          onClick={handleAdd}
          className="w-7 h-7 rounded-full bg-orange text-white flex items-center justify-center text-lg leading-none hover:bg-orange-dark transition-colors shrink-0"
          aria-label={`Add ${product.name} to cart`}
        >
          +
        </button>
      </div>
    </Link>
  );
}
