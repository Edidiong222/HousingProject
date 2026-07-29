import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bath, BedDouble, CalendarDays, CheckCircle2, MapPin, MessageSquare, ShieldCheck, Sparkles, Star } from "lucide-react";
import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import PropertyCard from "@/components/PropertyCard";
import StatusToast from "@/components/StatusToast";
import SubmitButton from "@/components/SubmitButton";
import { createInquiry } from "@/app/actions";
import { getProperties, getPropertyById, getValidImageUrl, fallbackImage, fallbackAvatar } from "@/lib/properties";

export const dynamic = "force-dynamic";

export default async function PropertyDetailsPage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;
  const { data: property, error } = await getPropertyById(id);

  if (!property && !error) notFound();

  const { data: allProperties } = await getProperties();
  const related = allProperties.filter((item) => item.id !== property?.id).slice(0, 3);

  if (error) {
    return (
      <section className="container-shell py-10">
        <div className="rounded-[1.75rem] border border-ink/10 bg-porcelain p-10 text-center">
          <h1 className="text-2xl font-semibold">Unable to load this listing</h1>
          <p className="mt-2 text-stone">{error}</p>
          <Link href="/listings" className="mt-5 inline-flex font-semibold text-bronzeDark">Back to listings</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-shell py-8">
      <div className="mb-6">
        {query?.inquiry === "sent" && <StatusToast type="success" title="Inquiry sent" description="You can track the status from your dashboard." />}
        {query?.inquiry === "error" && <StatusToast type="error" title="Inquiry was not sent" description="Check your Supabase URL, schema, and table policies." />}
        {query?.inquiry === "missing" && <StatusToast type="warning" title="Message required" description="Add a short message before sending an inquiry." />}
        <Link href="/listings" className="text-sm font-semibold text-bronzeDark">Back to listings</Link>
        <div className="mt-3 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">{property.title}</h1>
            <p className="mt-2 flex items-center gap-2 text-stone"><MapPin size={17} /> {property.location}</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 font-semibold"><Star size={16} fill="currentColor" /> {property.rating}</span>
            <span className="rounded-full bg-bronze px-4 py-2 text-sm font-semibold text-porcelain">{property.match}% match</span>
          </div>
        </div>
      </div>

      <div className="grid gap-3 overflow-hidden rounded-[2rem] lg:grid-cols-4 lg:grid-rows-2">
        {property.gallery.slice(0, 4).map((image, index) => {
          const galleryUrl = getValidImageUrl(image, fallbackImage);
          return (
            <div key={`gallery-${index}`} className={`relative min-h-64 overflow-hidden ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}>
              <Image src={galleryUrl} alt={`${property.title} view ${index + 1}`} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" priority={index === 0} />
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-wrap gap-3 border-b border-ink/10 pb-8">
            {[
              [BedDouble, property.bedrooms === 0 ? "Studio" : `${property.bedrooms} bedrooms`],
              [Bath, `${property.baths} baths`],
              [Sparkles, property.type],
              [ShieldCheck, property.landlordRole]
            ].map(([Icon, text]) => (
              <span key={text} className="inline-flex items-center gap-2 rounded-full bg-porcelain px-4 py-2 text-sm shadow-soft">
                <Icon size={16} /> {text}
              </span>
            ))}
          </div>

          <div className="border-b border-ink/10 py-8">
            <h2 className="text-2xl font-semibold">About this residence</h2>
            <p className="mt-4 max-w-3xl leading-8 text-stone">{property.description}</p>
          </div>

          <div className="border-b border-ink/10 py-8">
            <h2 className="text-2xl font-semibold">Amenities and standards</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 rounded-2xl bg-porcelain px-4 py-4">
                  <CheckCircle2 className="text-bronzeDark" size={19} />
                  <span className="text-sm font-semibold">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-b border-ink/10 py-8">
            <h2 className="text-2xl font-semibold">Landlord profile</h2>
            <div className="mt-5 flex flex-col gap-5 rounded-[1.75rem] bg-porcelain p-6 shadow-soft sm:flex-row sm:items-center">
              <Image src={getValidImageUrl(property.landlordImage, fallbackAvatar)} alt={property.landlord} width={96} height={96} className="h-24 w-24 rounded-full object-cover" />
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{property.landlord}</h3>
                <p className="text-stone">{property.landlordRole}</p>
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                  <span><strong>98%</strong><br />response rate</span>
                  <span><strong>2 hrs</strong><br />avg response</span>
                  <span><strong>12</strong><br />verified leases</span>
                </div>
              </div>
              <CustomButton variant="secondary" className="gap-2"><MessageSquare size={17} /> Contact</CustomButton>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-[2rem] border border-ink/10 bg-porcelain p-6 shadow-luxe lg:sticky lg:top-28">
          <div className="flex items-end justify-between">
            <p className="text-3xl font-semibold">${property.price.toLocaleString()}<span className="text-base font-normal text-stone"> /mo</span></p>
            <p className="text-sm text-stone">{property.type}</p>
          </div>
          {query?.inquiry === "sent" && (
            <div className="mt-5 rounded-2xl bg-mist p-4 text-sm text-stone">
              <strong className="text-ink">Inquiry sent.</strong> You can track the status from your dashboard.
            </div>
          )}
          {query?.inquiry === "error" && (
            <div className="mt-5 rounded-2xl bg-mist p-4 text-sm text-stone">
              We could not save the inquiry. Check the Supabase schema and try again.
            </div>
          )}
          <form action={createInquiry} className="mt-6 grid gap-4">
            <input type="hidden" name="propertyId" value={property.id} />
            <InputField label="Move-in window" name="moveIn" type="text" placeholder="August 2026" />
            <InputField label="Household size" name="householdSize" type="number" min="1" placeholder="2" />
            <InputField label="Message" name="message" as="textarea" rows="4" placeholder="Share your timeline, income readiness, pets, and tour availability." required />
            <SubmitButton pendingText="Sending inquiry..." className="w-full gap-2"><CalendarDays size={18} /> Request inquiry</SubmitButton>
          </form>
          <div className="mt-5 space-y-3 text-sm text-stone">
            <div className="flex justify-between"><span>Application readiness</span><strong className="text-ink">Strong</strong></div>
            <div className="flex justify-between"><span>Landlord response</span><strong className="text-ink">Within 2 hours</strong></div>
            <div className="flex justify-between"><span>Lease flexibility</span><strong className="text-ink">12-24 months</strong></div>
          </div>
        </aside>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold">Similar landlord-tenant matches</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {related.map((item) => <PropertyCard key={item.id} property={item} compact />)}
        </div>
      </div>
    </section>
  );
}
