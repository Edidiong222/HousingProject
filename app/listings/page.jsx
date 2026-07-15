"use client";

import { useMemo, useState } from "react";
import { PawPrint, SlidersHorizontal } from "lucide-react";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import { listings, propertyTypes } from "@/lib/data";

export default function ListingsPage() {
  const [filters, setFilters] = useState({
    location: "",
    maxPrice: 7000,
    type: "Any",
    bedrooms: "Any",
    pets: false,
    preference: "Any"
  });

  const filtered = useMemo(() => {
    return listings.filter((listing) => {
      const locationMatch = listing.location.toLowerCase().includes(filters.location.toLowerCase());
      const priceMatch = listing.price <= filters.maxPrice;
      const typeMatch = filters.type === "Any" || listing.type === filters.type;
      const bedMatch = filters.bedrooms === "Any" || listing.bedrooms >= Number(filters.bedrooms);
      const petMatch = !filters.pets || listing.pets;
      const preferenceMatch = filters.preference === "Any" || listing.preference === filters.preference;
      return locationMatch && priceMatch && typeMatch && bedMatch && petMatch && preferenceMatch;
    });
  }, [filters]);

  return (
    <section className="container-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronzeDark">Listings gallery</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Homes curated by lifestyle, lease fit, and landlord standards.</h1>
      </div>
      <FilterBar filters={filters} setFilters={setFilters} onSearch={() => {}} />
      <div className="mt-8 grid gap-7 lg:grid-cols-[300px_1fr]">
        <aside className="h-fit rounded-[1.75rem] border border-ink/10 bg-porcelain p-5 shadow-soft lg:sticky lg:top-28">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} />
            <h2 className="font-semibold">Advanced filters</h2>
          </div>
          <div className="mt-5 grid gap-5">
            <label>
              <span className="text-sm font-semibold">Minimum bedrooms</span>
              <select
                value={filters.bedrooms}
                onChange={(event) => setFilters({ ...filters, bedrooms: event.target.value })}
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-sm"
              >
                <option>Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </label>
            <label>
              <span className="text-sm font-semibold">Tenant preference</span>
              <select
                value={filters.preference}
                onChange={(event) => setFilters({ ...filters, preference: event.target.value })}
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-sm"
              >
                <option>Any</option>
                {[...new Set(listings.map((listing) => listing.preference))].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <div>
              <span className="text-sm font-semibold">Property type</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Any", ...propertyTypes].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilters({ ...filters, type })}
                    className={`rounded-full px-3 py-2 text-xs font-semibold ${
                      filters.type === type ? "bg-ink text-porcelain" : "bg-cream text-stone"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 text-sm font-semibold">
              <span className="inline-flex items-center gap-2"><PawPrint size={16} /> Pet friendly</span>
              <input
                type="checkbox"
                checked={filters.pets}
                onChange={(event) => setFilters({ ...filters, pets: event.target.checked })}
                className="h-5 w-5 accent-bronze"
              />
            </label>
          </div>
        </aside>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-stone">{filtered.length} refined matches</p>
            <p className="text-sm text-stone">Sorted by compatibility</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="rounded-[1.75rem] border border-ink/10 bg-porcelain p-10 text-center">
              <h2 className="text-xl font-semibold">No matches yet</h2>
              <p className="mt-2 text-stone">Adjust your filters to widen the search.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
