"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Heart, PawPrint, Star } from "lucide-react";
import { useState } from "react";

export default function PropertyCard({ property, compact = false }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="group overflow-hidden rounded-[1.75rem] bg-porcelain shadow-soft transition hover:-translate-y-1 hover:shadow-luxe">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
        <Link href={`/listings/${property.id}`}>
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </Link>
        <div className="absolute left-4 top-4 rounded-full bg-porcelain/95 px-3 py-1 text-xs font-semibold shadow-soft">
          {property.match}% match
        </div>
        <button
          onClick={() => setSaved((value) => !value)}
          className={`focus-ring absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full shadow-soft transition ${
            saved ? "bg-bronze text-porcelain" : "bg-porcelain/95 text-ink"
          }`}
          aria-label="Save property"
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/listings/${property.id}`} className="font-semibold leading-snug hover:text-bronzeDark">
              {property.title}
            </Link>
            <p className="mt-1 text-sm text-stone">{property.location}</p>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold">
            <Star size={15} fill="currentColor" /> {property.rating}
          </span>
        </div>
        {!compact && (
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-stone">
            <span className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1">
              <BedDouble size={14} /> {property.bedrooms === 0 ? "Studio" : `${property.bedrooms} bed`}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1">
              <Bath size={14} /> {property.baths} bath
            </span>
            {property.pets && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1">
                <PawPrint size={14} /> Pets
              </span>
            )}
          </div>
        )}
        <div className="mt-5 flex items-end justify-between">
          <p className="text-sm text-stone">{property.preference}</p>
          <p className="font-semibold">${property.price.toLocaleString()}<span className="text-sm font-normal text-stone"> /mo</span></p>
        </div>
      </div>
    </article>
  );
}
