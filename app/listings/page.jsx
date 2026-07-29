import { Building2, LayoutGrid, PawPrint, Search, SlidersHorizontal, Sparkles } from "lucide-react";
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

  const hasFilters =
    filters.location || filters.maxPrice || filters.type !== "Any" ||
    filters.bedrooms !== "Any" || filters.pets;

  return (
    <section className="container-shell py-10">

      {/* ── Page Header ── */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-bronze">
          <Sparkles size={12} />
          Listings gallery
        </div>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-ink lg:text-5xl">
          Homes curated by lifestyle,&nbsp;lease fit, and landlord standards.
        </h1>
        <p className="mt-3 text-stone">
          Every listing is matched to what tenants and landlords actually value — not just price.
        </p>
      </div>

      {/* ── Search Bar ── */}
      <FilterBar filters={filters} />

      {/* ── Main Grid ── */}
      <div className="mt-8 grid gap-7 lg:grid-cols-[280px_1fr]">

        {/* ── Sidebar ── */}
        <aside className="h-fit rounded-[1.75rem] border border-ink/10 bg-porcelain p-6 shadow-soft lg:sticky lg:top-28">
          <form action="/listings">
            {/* Carry over search bar values */}
            <input type="hidden" name="location" value={filters.location} />
            <input type="hidden" name="maxPrice" value={filters.maxPrice} />

            <div className="flex items-center gap-2 text-ink">
              <SlidersHorizontal size={16} className="text-bronze" />
              <h2 className="font-semibold">Refine results</h2>
            </div>

            <div className="mt-5 grid gap-5">
              {/* Bedrooms */}
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-stone">
                  Min. bedrooms
                </span>
                <select
                  name="bedrooms"
                  defaultValue={filters.bedrooms}
                  className="w-full cursor-pointer rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-bronze focus:ring-offset-1 transition"
                >
                  <option value="Any">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </label>

              {/* Property type */}
              <div>
                <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-stone">
                  Property type
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Any", ...propertyTypes].map((type) => (
                    <label
                      key={type}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        filters.type === type
                          ? "bg-ink text-porcelain"
                          : "bg-mist text-stone hover:bg-sand hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name="type"
                        value={type}
                        defaultChecked={filters.type === type}
                        className="sr-only"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              {/* Pet friendly */}
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-ink/10 bg-cream px-4 py-3 text-sm font-semibold transition hover:bg-mist">
                <span className="inline-flex items-center gap-2 text-ink">
                  <PawPrint size={15} className="text-bronze" />
                  Pet friendly
                </span>
                <input
                  type="checkbox"
                  name="pets"
                  defaultChecked={filters.pets === "on"}
                  className="h-4 w-4 cursor-pointer accent-bronze"
                />
              </label>

              <SubmitButton
                pendingText="Applying…"
                variant="dark"
                className="h-11 w-full rounded-2xl text-sm"
              >
                <Search size={15} /> Apply filters
              </SubmitButton>

              {hasFilters && (
                <a
                  href="/listings"
                  className="block text-center text-xs font-semibold text-stone underline-offset-2 hover:text-ink hover:underline"
                >
                  Clear all filters
                </a>
              )}
            </div>
          </form>
        </aside>

        {/* ── Results Panel ── */}
        <div>
          {/* Results meta row */}
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LayoutGrid size={15} className="text-stone" />
              <p className="text-sm text-stone">
                <span className="font-semibold text-ink">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "match" : "refined matches"}
              </p>
            </div>
            <p className="text-sm text-stone">Sorted by newest</p>
          </div>

          {/* Error state */}
          {error && (
            <div className="rounded-[1.75rem] border border-ink/10 bg-porcelain p-10 text-center shadow-soft">
              <Building2 size={40} className="mx-auto mb-4 text-stone/40" />
              <h2 className="text-xl font-semibold text-ink">Unable to load listings</h2>
              <p className="mt-2 text-sm text-stone">{error}</p>
            </div>
          )}

          {/* Property grid */}
          {!error && filtered.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!error && filtered.length === 0 && (
            <div className="rounded-[1.75rem] border border-ink/10 bg-porcelain p-12 text-center shadow-soft">
              <Search size={40} className="mx-auto mb-4 text-stone/40" />
              <h2 className="text-xl font-semibold text-ink">No matches yet</h2>
              <p className="mt-2 text-sm text-stone">
                Adjust your filters to widen the search, or{" "}
                <a href="/listings" className="font-semibold text-bronzeDark underline-offset-2 hover:underline">
                  clear all filters
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
