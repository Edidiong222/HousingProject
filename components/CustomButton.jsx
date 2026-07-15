"use client";

export default function CustomButton({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  const variants = {
    primary: "bg-bronze text-porcelain hover:bg-bronzeDark",
    secondary: "border border-ink/15 bg-porcelain text-ink hover:border-bronze hover:text-bronzeDark",
    dark: "bg-ink text-porcelain hover:bg-charcoal",
    ghost: "text-ink hover:bg-mist"
  };

  return (
    <button
      type={type}
      className={`focus-ring inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
