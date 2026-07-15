"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import CustomButton from "./CustomButton";

export default function FilterBar({ filters, setFilters, onSearch }) {
  return (
    <div className="rounded-[2rem] border border-ink/10 bg-porcelain p-3 shadow-luxe">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <label className="rounded-3xl bg-cream px-5 py-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Location</span>
          <input
            value={filters.location}
            onChange={(event) => setFilters({ ...filters, location: event.target.value })}
            placeholder="City, neighborhood, or state"
            className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-stone"
          />
        </label>
        <label className="rounded-3xl bg-cream px-5 py-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Max rent</span>
          <select
            value={filters.maxPrice}
            onChange={(event) => setFilters({ ...filters, maxPrice: Number(event.target.value) })}
            className="mt-1 w-full bg-transparent text-sm outline-none"
          >
            <option value={7000}>Any budget</option>
            <option value={2500}>Up to $2,500</option>
            <option value={4000}>Up to $4,000</option>
            <option value={5500}>Up to $5,500</option>
          </select>
        </label>
        <label className="rounded-3xl bg-cream px-5 py-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Property type</span>
          <select
            value={filters.type}
            onChange={(event) => setFilters({ ...filters, type: event.target.value })}
            className="mt-1 w-full bg-transparent text-sm outline-none"
          >
            <option>Any</option>
            <option>Apartment</option>
            <option>Townhouse</option>
            <option>Loft</option>
            <option>House</option>
            <option>Studio</option>
          </select>
        </label>
        <CustomButton onClick={onSearch} className="h-full min-h-14 gap-2 rounded-3xl px-7">
          <Search size={18} /> Search
        </CustomButton>
      </div>
      <div className="mt-3 flex items-center gap-2 px-2 text-xs text-stone">
        <SlidersHorizontal size={15} />
        Matching by rent, lifestyle expectations, landlord responsiveness, and lease preferences.
      </div>
    </div>
  );
}
