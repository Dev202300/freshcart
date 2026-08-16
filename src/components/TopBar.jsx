import { useState } from "react";

export default function TopBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="bg-forest text-cream text-xs md:text-sm py-2 px-4 flex items-center justify-center gap-3 relative">
      <span className="flex items-center gap-1.5">🚚 Free delivery on orders above $20</span>
      <span className="opacity-40">|</span>
      <span className="hidden sm:flex items-center gap-1.5">⚡ Farm-fresh produce delivered daily</span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 text-cream/70 hover:text-cream transition-colors"
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}
