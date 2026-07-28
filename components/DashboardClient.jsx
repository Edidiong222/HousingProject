"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { CheckCircle2, Clock, Edit3, MessageSquare, Plus, Send, Trash2 } from "lucide-react";
import CustomButton from "@/components/CustomButton";
import DashboardSidebar from "@/components/DashboardSidebar";
import InputField from "@/components/InputField";
import PropertyCard from "@/components/PropertyCard";
import StatusToast from "@/components/StatusToast";
import SubmitButton from "@/components/SubmitButton";
import { createProperty } from "@/app/actions";
import { propertyTypes } from "@/lib/constants";

export default function DashboardClient({ role, user, ownedListings, landlordInquiries, tenantInquiries, initialTab, status }) {
  const roleKey = role === "LANDLORD" ? "landlord" : "tenant";
  const [active, setActive] = useState(initialTab || (roleKey === "tenant" ? "inquiries" : "add"));
  const [step, setStep] = useState(1);
  const [propertyDraft, setPropertyDraft] = useState({
    title: "",
    location: "",
    description: "",
    price: "",
    bedrooms: "1",
    bathrooms: "1",
    propertyType: "Apartment",
    petFriendly: false,
    images: ""
  });

  const sidebarActive = useMemo(() => {
    if (roleKey === "tenant" && !["saved", "inquiries", "messages", "rental"].includes(active)) return "inquiries";
    if (roleKey === "landlord" && !["add", "applications", "listings", "messages"].includes(active)) return "add";
    return active;
  }, [active, roleKey]);

  return (
    <section className="container-shell py-10">
      <div className="mb-8 flex flex-col justify-between gap-5 rounded-[2rem] bg-charcoal p-6 text-porcelain shadow-luxe md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronze">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Manage every step of the rental relationship.</h1>
          <p className="mt-2 text-sm text-porcelain/70">{user?.full_name || "Hearthlane member"} - {roleKey}</p>
        </div>
        <div className="rounded-full bg-porcelain/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-bronze">
          {role}
        </div>
      </div>

      {status?.property === "created" && <Notice title="Property published" copy="Your new listing is now available in search." />}
      {status?.property === "error" && <Notice title="Property was not saved" copy="Check your Supabase table policies and required fields." />}
      {status?.property === "missing" && <Notice title="Property is incomplete" copy="Fill in the required title, location, description, and rent fields before publishing." />}
      {status?.databaseError && <Notice title="Database unavailable" copy={status.databaseError} />}
      {status?.property === "created" && <StatusToast type="success" title="Property published" description="Your listing is now available in search." />}
      {status?.property === "error" && <StatusToast type="error" title="Property was not saved" description="Check your Supabase URL, schema, and table policies." />}
      {status?.property === "missing" && <StatusToast type="warning" title="Property is incomplete" description="Complete all required property fields before publishing." />}
      {status?.databaseError && <StatusToast type="error" title="Database unavailable" description={status.databaseError} />}

      <div className="grid gap-7 lg:grid-cols-[280px_1fr]">
        <DashboardSidebar role={roleKey} active={sidebarActive} setActive={setActive} />
        <div className="min-h-[580px] rounded-[2rem] border border-ink/10 bg-porcelain p-5 shadow-soft sm:p-7">
          {roleKey === "tenant" ? (
            <TenantPanel active={sidebarActive} inquiries={tenantInquiries} />
          ) : (
            <LandlordPanel
              active={sidebarActive}
              step={step}
              setStep={setStep}
              draft={propertyDraft}
              setDraft={setPropertyDraft}
              ownedListings={ownedListings}
              inquiries={landlordInquiries}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function TenantPanel({ active, inquiries }) {
  if (active === "saved") {
    return (
      <Panel title="Saved properties" eyebrow="Tenant workspace">
        <EmptyState title="Saved homes are local to each browser for now" copy="Open listings to browse active homes and submit inquiries." />
      </Panel>
    );
  }

  if (active === "inquiries") {
    return (
      <Panel title="Submitted inquiries" eyebrow="Application flow">
        {inquiries.length === 0 ? (
          <EmptyState title="No inquiries yet" copy="Submit an inquiry from a property page and it will appear here." />
        ) : (
          <div className="grid gap-4">
            {inquiries.map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-4 rounded-3xl bg-cream p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-semibold">{item.properties?.title || "Property inquiry"}</h3>
                  <p className="mt-1 text-sm text-stone">{item.message}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-porcelain px-4 py-2 text-sm font-semibold text-stone">
                  <Clock size={16} /> {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </Panel>
    );
  }

  if (active === "messages") return <MessagesPanel />;

  return (
    <Panel title="Active rental status" eyebrow="Lease readiness">
      <div className="grid gap-5 md:grid-cols-3">
        {["Identity verified", "Income packet ready", "References pending"].map((item, index) => (
          <div key={item} className="rounded-3xl bg-cream p-6">
            <CheckCircle2 className={index < 2 ? "text-bronzeDark" : "text-stone"} size={28} />
            <h3 className="mt-5 font-semibold">{item}</h3>
            <p className="mt-2 text-sm text-stone">{index < 2 ? "Complete and visible to landlords." : "Add one more reference to strengthen applications."}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function LandlordPanel({ active, step, setStep, draft, setDraft, ownedListings, inquiries }) {
  const updateDraft = (field) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const goToStep = (event, nextStep) => {
    const form = event.currentTarget.form;
    if (nextStep > step && form && !form.reportValidity()) return;
    setStep(nextStep);
  };

  if (active === "add") {
    return (
      <Panel title="Add new property" eyebrow={`Step ${step} of 3`}>
        <div className="mb-6 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((item) => (
            <button key={item} type="button" onClick={() => setStep(item)} className={`h-2 rounded-full ${step >= item ? "bg-bronze" : "bg-mist"}`} aria-label={`Go to step ${item}`} />
          ))}
        </div>
        <form
          action={createProperty}
          className="grid gap-5"
          onSubmit={(event) => {
            if (step < 3) {
              event.preventDefault();
              setStep((current) => Math.min(current + 1, 3));
            }
          }}
        >
          <input type="hidden" name="title" value={draft.title} />
          <input type="hidden" name="location" value={draft.location} />
          <input type="hidden" name="description" value={draft.description} />
          <input type="hidden" name="price" value={draft.price} />
          <input type="hidden" name="bedrooms" value={draft.bedrooms} />
          <input type="hidden" name="bathrooms" value={draft.bathrooms} />
          <input type="hidden" name="propertyType" value={draft.propertyType} />
          <input type="hidden" name="images" value={draft.images} />
          {draft.petFriendly && <input type="hidden" name="petFriendly" value="on" />}
          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField label="Property title" value={draft.title} onChange={updateDraft("title")} placeholder="Garden loft near transit" required />
              <InputField label="Location" value={draft.location} onChange={updateDraft("location")} placeholder="Chicago, Illinois" required />
              <InputField label="Description" value={draft.description} onChange={updateDraft("description")} as="textarea" rows="4" className="sm:col-span-2" placeholder="Describe the home, lease expectations, and landlord standards." required />
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-3">
              <InputField label="Monthly rent" value={draft.price} onChange={updateDraft("price")} type="number" min="0" placeholder="3400" required />
              <InputField label="Bedrooms" value={draft.bedrooms} onChange={updateDraft("bedrooms")} type="number" min="0" required />
              <InputField label="Bathrooms" value={draft.bathrooms} onChange={updateDraft("bathrooms")} type="number" min="0" step="0.5" required />
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Type</span>
                <select value={draft.propertyType} onChange={updateDraft("propertyType")} className="min-h-12 w-full rounded-2xl border border-ink/10 bg-porcelain px-4 py-3 text-sm">
                  {propertyTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </label>
              <label className="flex min-h-12 items-center justify-between rounded-2xl border border-ink/10 bg-porcelain px-4 py-3 text-sm font-semibold">
                Pet friendly
                <input checked={draft.petFriendly} onChange={updateDraft("petFriendly")} type="checkbox" className="h-5 w-5 accent-bronze" />
              </label>
            </div>
          )}
          {step === 3 && (
            <div className="grid gap-4">
              <InputField label="Image URLs" value={draft.images} onChange={updateDraft("images")} as="textarea" rows="5" placeholder="One image URL per line. Use Unsplash or your hosted property photos." />
              <div className="rounded-3xl bg-cream p-6">
                <h3 className="font-semibold">Ready to publish</h3>
                <p className="mt-2 text-sm text-stone">
                  {draft.title || "Untitled property"} - {draft.location || "No location"} - ${Number(draft.price || 0).toLocaleString()} /mo
                </p>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            {step > 1 && <CustomButton variant="secondary" onClick={() => setStep(step - 1)}>Back</CustomButton>}
            {step < 3 ? (
              <CustomButton onClick={(event) => goToStep(event, step + 1)} className="gap-2">Continue <Plus size={17} /></CustomButton>
            ) : (
              <SubmitButton pendingText="Publishing..." className="gap-2">Publish listing <Send size={17} /></SubmitButton>
            )}
          </div>
        </form>
      </Panel>
    );
  }

  if (active === "applications") {
    return (
      <Panel title="Incoming tenant applications" eyebrow="Applicant pipeline">
        {inquiries.length === 0 ? (
          <EmptyState title="No tenant inquiries yet" copy="New property inquiries will appear here after tenants submit them." />
        ) : (
          <div className="grid gap-4">
            {inquiries.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-3xl bg-cream p-5 sm:flex-row sm:items-center">
                <Image src={item.users?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85"} alt={item.users?.full_name || "Tenant"} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.users?.full_name || item.users?.email || "Tenant"}</h3>
                  <p className="text-sm text-stone">{item.properties?.title} - {item.message}</p>
                </div>
                <span className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-porcelain">{item.status}</span>
              </div>
            ))}
          </div>
        )}
      </Panel>
    );
  }

  if (active === "listings") {
    return (
      <Panel title="Active listings manager" eyebrow={`${ownedListings.length} properties`}>
        {ownedListings.length === 0 ? (
          <EmptyState title="No published properties" copy="Use Add property to publish your first listing." />
        ) : (
          <div className="grid gap-4">
            {ownedListings.map((property) => (
              <div key={property.id} className="flex flex-col gap-4 rounded-3xl bg-cream p-4 md:flex-row md:items-center">
                <Image src={property.image} alt={property.title} width={120} height={90} className="h-24 w-full rounded-2xl object-cover md:w-32" />
                <div className="flex-1">
                  <h3 className="font-semibold">{property.title}</h3>
                  <p className="text-sm text-stone">{property.location} - ${property.price.toLocaleString()} /mo</p>
                </div>
                <div className="flex gap-2">
                  <button className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-stone hover:text-ink" aria-label="Edit listing"><Edit3 size={17} /></button>
                  <button className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-stone hover:text-wine" aria-label="Delete listing"><Trash2 size={17} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>
    );
  }

  return <MessagesPanel />;
}

function MessagesPanel() {
  return (
    <Panel title="Message center" eyebrow="Conversations">
      <EmptyState title="Messaging is ready for a future realtime layer" copy="Inquiries are persisted now; realtime chat can be added on top of Supabase channels." />
    </Panel>
  );
}

function EmptyState({ title, copy }) {
  return (
    <div className="rounded-[1.75rem] border border-ink/10 bg-cream p-10 text-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-stone">{copy}</p>
    </div>
  );
}

function Notice({ title, copy }) {
  return (
    <div className="mb-6 rounded-2xl bg-mist p-4 text-sm text-stone">
      <strong className="text-ink">{title}.</strong> {copy}
    </div>
  );
}

function Panel({ title, eyebrow, children }) {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronzeDark">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
      </div>
      {children}
    </div>
  );
}
