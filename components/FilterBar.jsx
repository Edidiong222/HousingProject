import { Search, SlidersHorizontal } from "lucide-react";
import SubmitButton from "@/components/SubmitButton";

export default function FilterBar({ filters = {}, action = "/listings" }) {
  return (
    <form action={action} className="rounded-[2rem] border border-ink/10 bg-porcelain p-3 shadow-luxe">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <label className="rounded-3xl bg-cream px-5 py-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Location</span>
          <input
            name="location"
            defaultValue={filters.location || ""}
            placeholder="City, neighborhood, or state"
            className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-stone"
          />
        </label>
        <label className="rounded-3xl bg-cream px-5 py-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Max rent</span>
          <select
            name="maxPrice"
            defaultValue={filters.maxPrice || ""}
            className="mt-1 w-full bg-transparent text-sm outline-none"
          >
            <option value="">Any budget</option>
            <option value={2500}>Up to $2,500</option>
            <option value={4000}>Up to $4,000</option>
            <option value={5500}>Up to $5,500</option>
          </select>
        </label>
        <label className="rounded-3xl bg-cream px-5 py-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Property type</span>
          <select
            name="type"
            defaultValue={filters.type || "Any"}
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
        <SubmitButton pendingText="Searching..." className="h-full min-h-14 rounded-3xl px-7">
          <Search size={18} /> Search
        </SubmitButton>
      </div>
      <div className="mt-3 flex items-center gap-2 px-2 text-xs text-stone">
        <SlidersHorizontal size={15} />
        Matching by rent, lifestyle expectations, landlord responsiveness, and lease preferences.
      </div>
    </form>
  );
}
