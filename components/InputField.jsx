"use client";

export default function InputField({ label, className = "", as = "input", ...props }) {
  const Component = as;

  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-stone">
        {label}
      </span>
      <Component
        className="focus-ring min-h-12 w-full rounded-2xl border border-ink/10 bg-porcelain px-4 py-3 text-sm text-ink placeholder:text-stone"
        {...props}
      />
    </label>
  );
}
