"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Heart, MapPin, PawPrint, Star, TrendingUp } from "lucide-react";
import { useState } from "react";

// ─── Image Source Sanitization ────────────────────────────────────────────────
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80";

function isValidUrl(str) {
  if (!str || typeof str !== "string") return false;
  const t = str.trim();
  return t.startsWith("http://") || t.startsWith("https://") || t.startsWith("/");
}

/** Returns true for Supabase Storage URLs so we can set unoptimized={true} */
function isSupabaseUrl(str) {
  if (!str || typeof str !== "string") return false;
  return str.includes(".supabase.co/storage/");
}

/**
 * Resolves the best valid image URL from a property object.
 * Applies encodeURI so special characters never produce a 400.
 */
export function getImageSrc(property) {
  // 1. Try property.image directly
  if (isValidUrl(property?.image)) return encodeURI(property.image.trim());

  // 2. Try first element of property.images array
  if (Array.isArray(property?.images)) {
    const first = property.images.find(isValidUrl);
    if (first) return encodeURI(first.trim());
  }

  // 3. Fallback
  return FALLBACK_IMAGE;
}

// ─── PropertyCard ──────────────────────────────────────────────────────────────
export default function PropertyCard({ property, compact = false }) {
  const [saved, setSaved] = useState(false);

  const src = getImageSrc(property);
  const isSupabase = isSupabaseUrl(src);
  const price = Number(property?.price || 0);
  const bedrooms = Number(property?.bedrooms ?? 0);
  const baths = Number(property?.baths ?? property?.bathrooms ?? 0);
  const match = Number(property?.match || 0);
  const rating = Number(property?.rating || 0);
  const title = property?.title || "Property";
  const location = property?.location || "";
  const preference = property?.preference || "";
  const pets = Boolean(property?.pets || property?.pet_friendly);

  // Debug: inspect the exact URL being rendered
  console.log("SUPABASE IMAGE URL:", src);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-porcelain shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-luxe">
      {/* ── Image Container ── */}
      <div className="relative w-full h-52 overflow-hidden rounded-t-[1.75rem]">
        <Link href={`/listings/${property.id}`} tabIndex={-1} aria-hidden>
          <Image
            src={src}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            priority={false}
            unoptimized={isSupabase}
          />
          {/* Subtle gradient overlay for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent pointer-events-none" />
        </Link>

        {/* Match badge */}
        {match > 0 && (
          <div className="absolute left-3.5 top-3.5 flex items-center gap-1 rounded-full bg-porcelain/95 px-2.5 py-1 text-[11px] font-semibold shadow-soft backdrop-blur-sm">
            <TrendingUp size={11} className="text-bronze" />
            {match}% match
          </div>
        )}

        {/* Save button */}
        <button
          onClick={() => setSaved((v) => !v)}
          className={`focus-ring absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full shadow-soft backdrop-blur-sm transition-all duration-200 ${
            saved
              ? "bg-bronze text-porcelain scale-110"
              : "bg-porcelain/95 text-ink hover:bg-porcelain"
          }`}
          aria-label={saved ? "Unsave property" : "Save property"}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>

        {/* Property type pill pinned to bottom-left */}
        {property?.type && (
          <span className="absolute bottom-3 left-3.5 rounded-full bg-ink/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-porcelain/90 backdrop-blur-sm">
            {property.type}
          </span>
        )}
      </div>

      {/* ── Card Body ── */}
      <div className="flex flex-1 flex-col p-5">
        {/* Title + Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/listings/${property.id}`}
              className="block truncate font-semibold leading-snug text-ink transition-colors hover:text-bronzeDark"
            >
              {title}
            </Link>
            <p className="mt-1 flex items-center gap-1 truncate text-xs text-stone">
              <MapPin size={11} />
              {location}
            </p>
          </div>
          {rating > 0 && (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-semibold">
              <Star size={12} fill="currentColor" className="text-bronze" />
              {rating.toFixed(1)}
            </span>
          )}
        </div>

        {/* Specs chips */}
        {!compact && (
          <div className="mt-3.5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-stone">
              <BedDouble size={12} />
              {bedrooms === 0 ? "Studio" : `${bedrooms} bed`}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-stone">
              <Bath size={12} />
              {baths} bath
            </span>
            {pets && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-stone">
                <PawPrint size={12} />
                Pets OK
              </span>
            )}
          </div>
        )}

        {/* Divider */}
        <div className="my-4 h-px bg-ink/5" />

        {/* Price + Preference */}
        <div className="mt-auto flex items-end justify-between gap-2">
          <p className="text-xs text-stone leading-snug line-clamp-2 max-w-[55%]">{preference}</p>
          <div className="text-right">
            <p className="text-lg font-bold leading-none text-ink">
              ${price.toLocaleString()}
            </p>
            <p className="mt-0.5 text-[11px] font-normal text-stone">/mo</p>
          </div>
        </div>

        {/* CTA */}
        <Link
          href={`/listings/${property.id}`}
          className="mt-4 block w-full rounded-2xl bg-ink py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-porcelain transition-all duration-200 hover:bg-bronzeDark"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
