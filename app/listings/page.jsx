import { PawPrint, SlidersHorizontal } from "lucide-react";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import SubmitButton from "@/components/SubmitButton";
import { getProperties, propertyTypes } from "@/lib/properties";

export const dynamic = "force-dynamic";

export default async function ListingsPage({ searchParams }) {
  const params = await searchParams;
  const filters = {
    location: params?.location || "",
    maxPrice: params?.maxPrice || "",
    type: params?.type || "Any",
    bedrooms: params?.bedrooms || "Any",
    pets: params?.pets || ""
  };
  const { data: filtered, error } = await getProperties(filters);

  return (
    <section className="container-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronzeDark">Listings gallery</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Homes curated by lifestyle, lease fit, and landlord standards.</h1>
      </div>
      <FilterBar filters={filters} />
      <div className="mt-8 grid gap-7 lg:grid-cols-[300px_1fr]">
        <aside className="h-fit rounded-[1.75rem] border border-ink/10 bg-porcelain p-5 shadow-soft lg:sticky lg:top-28">
          <form action="/listings">
            <input type="hidden" name="location" value={filters.location} />
            <input type="hidden" name="maxPrice" value={filters.maxPrice} />
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={18} />
              <h2 className="font-semibold">Advanced filters</h2>
            </div>
            <div className="mt-5 grid gap-5">
              <label>
                <span className="text-sm font-semibold">Minimum bedrooms</span>
                <select name="bedrooms" defaultValue={filters.bedrooms} className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-sm">
                  <option>Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </label>
              <div>
                <span className="text-sm font-semibold">Property type</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Any", ...propertyTypes].map((type) => (
                    <label key={type} className={`cursor-pointer rounded-full px-3 py-2 text-xs font-semibold ${filters.type === type ? "bg-ink text-porcelain" : "bg-cream text-stone"}`}>
                      <input type="radio" name="type" value={type} defaultChecked={filters.type === type} className="sr-only" />
                      {type}
                    </label>
                  ))}
                </div>
              </div>
              <label className="flex items-center justify-between rounded-2xl bg-cream px-4 py-3 text-sm font-semibold">
                <span className="inline-flex items-center gap-2"><PawPrint size={16} /> Pet friendly</span>
                <input type="checkbox" name="pets" defaultChecked={filters.pets === "on"} className="h-5 w-5 accent-bronze" />
              </label>
              <SubmitButton pendingText="Applying..." variant="dark" className="h-11">Apply filters</SubmitButton>
            </div>
          </form>
        </aside>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-stone">{filtered.length} refined matches</p>
            <p className="text-sm text-stone">Sorted by newest</p>
          </div>
          {error && (
            <div className="rounded-[1.75rem] border border-ink/10 bg-porcelain p-10 text-center">
              <h2 className="text-xl font-semibold">Unable to load listings</h2>
              <p className="mt-2 text-stone">{error}</p>
            </div>
          )}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          {!error && filtered.length === 0 && (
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
