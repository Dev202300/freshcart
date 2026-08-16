import { useState } from "react";

/**
 * Renders an image and gracefully falls back to a generated placeholder
 * (with the item's label) if the primary source fails to load — so the
 * layout never breaks with a broken-image icon.
 */
export default function SmartImg({ src, alt, label, className }) {
  const [failed, setFailed] = useState(false);
  const fallback = `https://placehold.co/600x600/EFE6D0/6E7C73?font=poppins&text=${encodeURIComponent(
    label || alt || "FreshCart"
  )}`;

  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
