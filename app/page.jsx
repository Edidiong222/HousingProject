import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, MessageSquare, Search, ShieldCheck } from "lucide-react";
import CustomButton from "@/components/CustomButton";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import { getProperties } from "@/lib/properties";
import { testimonials } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data: properties, error } = await getProperties();
  const featured = properties.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-porcelain">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
            alt="Elegant modern residence"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/72 to-ink/20" />
        </div>
        <div className="container-shell relative min-h-[720px] py-16 sm:py-20">
          <div className="max-w-3xl pt-16">
            <p className="mb-5 inline-flex rounded-full border border-porcelain/20 bg-porcelain/10 px-4 py-2 text-sm text-porcelain/85 backdrop-blur">
              Verified homes. Aligned expectations. Better rental relationships.
            </p>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Match with the right home and the right person behind it.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-porcelain/78">
              Hearthlane helps tenants and landlords evaluate fit before the tour, combining premium listings with communication style, lease preferences, and trust signals.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/listings">
                <CustomButton className="gap-2">
                  Explore listings <ArrowRight size={18} />
                </CustomButton>
              </Link>
              <Link href="/signup" className="focus-ring inline-flex h-12 items-center justify-center rounded-full border border-porcelain/25 px-6 text-sm font-semibold hover:bg-porcelain/10">
                Create matching profile
              </Link>
            </div>
          </div>
          <div className="absolute bottom-2 left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8">
            <FilterBar />
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronzeDark">Featured matches</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Residences with exceptional landlord fit</h2>
          </div>
          <Link href="/listings" className="inline-flex items-center gap-2 text-sm font-semibold text-bronzeDark">
            View all listings <ArrowRight size={16} />
          </Link>
        </div>
        {error && <Notice title="Listings unavailable" copy={error} />}
        {!error && featured.length === 0 && <Notice title="No listings yet" copy="Landlord listings will appear here once they are published." />}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="bg-porcelain py-16">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronzeDark">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Built for both sides of the rental relationship.</h2>
              <p className="mt-4 text-stone">
                Tenants get clarity beyond the listing. Landlords get stronger applicants with expectations aligned up front.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [Search, "Tenants discover fit", "Filter homes by rent, pet policy, lease terms, and landlord responsiveness."],
                [MessageSquare, "Conversation starts warmer", "Inquiry forms carry the context landlords need to respond with confidence."],
                [Building2, "Landlords present standards", "Show maintenance style, application requirements, and ideal renter preferences."],
                [ShieldCheck, "Both sides reduce risk", "Verified profiles and transparent expectations make decisions easier."]
              ].map(([Icon, title, copy]) => (
                <div key={title} className="rounded-[1.75rem] border border-ink/10 bg-cream p-6">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-ink text-bronze">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] bg-charcoal p-8 text-porcelain lg:col-span-1">
            <BadgeCheck className="text-bronze" size={34} />
            <h2 className="mt-6 text-3xl font-semibold tracking-tight">Premium signals, practical decisions.</h2>
            <p className="mt-4 text-sm leading-6 text-porcelain/70">
              Every profile emphasizes the operational details that make rentals work: response time, expectations, readiness, and care standards.
            </p>
          </div>
          <div className="grid gap-6 lg:col-span-2">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="rounded-[2rem] border border-ink/10 bg-porcelain p-7 shadow-soft">
                <p className="text-lg leading-8">"{item.quote}"</p>
                <footer className="mt-5 text-sm text-stone">
                  <span className="font-semibold text-ink">{item.name}</span> - {item.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Notice({ title, copy }) {
  return (
    <div className="mt-8 rounded-[1.75rem] border border-ink/10 bg-porcelain p-6 text-sm text-stone">
      <strong className="block text-base text-ink">{title}</strong>
      <span className="mt-1 block">{copy}</span>
    </div>
  );
}
