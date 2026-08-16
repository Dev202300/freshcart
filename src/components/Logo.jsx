export default function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="7" cy="21" r="2.4" fill={dark ? "#0E2B1E" : "#FAF3E7"} />
        <circle cx="19" cy="21" r="2.4" fill={dark ? "#0E2B1E" : "#FAF3E7"} />
        <path
          d="M3 6h3l2.4 12.2a1.5 1.5 0 0 0 1.47 1.2h9.6a1.5 1.5 0 0 0 1.47-1.18L23 9H7"
          stroke={dark ? "#0E2B1E" : "#FAF3E7"}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display font-semibold text-lg ${
          dark ? "text-forest" : "text-cream"
        }`}
      >
        FreshCart
      </span>
    </div>
  );
}
