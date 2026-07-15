"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { CheckCircle2, Clock, Edit3, MessageSquare, Plus, Send, Trash2 } from "lucide-react";
import CustomButton from "@/components/CustomButton";
import DashboardSidebar from "@/components/DashboardSidebar";
import InputField from "@/components/InputField";
import PropertyCard from "@/components/PropertyCard";
import { listings } from "@/lib/data";

export default function DashboardPage() {
  const [role, setRole] = useState("tenant");
  const [active, setActive] = useState("saved");
  const [step, setStep] = useState(1);
  const [ownedListings, setOwnedListings] = useState(listings.slice(0, 2));
  const [draft, setDraft] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "1",
    type: "Apartment"
  });

  const sidebarActive = useMemo(() => {
    if (role === "tenant" && !["saved", "inquiries", "messages", "rental"].includes(active)) return "saved";
    if (role === "landlord" && !["add", "applications", "listings", "messages"].includes(active)) return "add";
    return active;
  }, [active, role]);

  const switchRole = (nextRole) => {
    setRole(nextRole);
    setActive(nextRole === "tenant" ? "saved" : "add");
  };

  const addListing = (event) => {
    event.preventDefault();
    const newListing = {
      ...listings[0],
      id: `draft-${Date.now()}`,
      title: draft.title || "New Hearthlane Residence",
      location: draft.location || "Private market",
      price: Number(draft.price) || 3200,
      bedrooms: Number(draft.bedrooms),
      type: draft.type,
      match: 82,
      rating: 4.8,
      preference: "New applicants"
    };
    setOwnedListings([newListing, ...ownedListings]);
    setDraft({ title: "", location: "", price: "", bedrooms: "1", type: "Apartment" });
    setStep(1);
    setActive("listings");
  };

  return (
    <section className="container-shell py-10">
      <div className="mb-8 flex flex-col justify-between gap-5 rounded-[2rem] bg-charcoal p-6 text-porcelain shadow-luxe md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bronze">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Manage every step of the rental relationship.</h1>
        </div>
        <div className="grid grid-cols-2 rounded-full bg-porcelain/10 p-1">
          {["tenant", "landlord"].map((item) => (
            <button
              key={item}
              onClick={() => switchRole(item)}
              className={`rounded-full px-5 py-3 text-sm font-semibold capitalize transition ${
                role === item ? "bg-bronze text-porcelain" : "text-porcelain/70 hover:text-porcelain"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-7 lg:grid-cols-[280px_1fr]">
        <DashboardSidebar role={role} active={sidebarActive} setActive={setActive} />
        <div className="min-h-[580px] rounded-[2rem] border border-ink/10 bg-porcelain p-5 shadow-soft sm:p-7">
          {role === "tenant" ? (
            <TenantPanel active={sidebarActive} />
          ) : (
            <LandlordPanel
              active={sidebarActive}
              step={step}
              setStep={setStep}
              draft={draft}
              setDraft={setDraft}
              addListing={addListing}
              ownedListings={ownedListings}
              setOwnedListings={setOwnedListings}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function TenantPanel({ active }) {
  if (active === "saved") {
    return (
      <Panel title="Saved properties" eyebrow="Tenant workspace">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {listings.slice(0, 3).map((property) => <PropertyCard key={property.id} property={property} compact />)}
        </div>
      </Panel>
    );
  }

  if (active === "inquiries") {
    return (
      <Panel title="Pending inquiries" eyebrow="Application flow">
        <div className="grid gap-4">
          {[
            ["Atelier Loft with Private Courtyard", "Awaiting landlord response", "Sent today"],
            ["Willow Townhouse with Garden Suite", "Tour window proposed", "Sent yesterday"],
            ["Juniper Studio beside the Greenway", "Documents requested", "Updated 2 days ago"]
          ].map(([title, status, date]) => (
            <div key={title} className="flex flex-col justify-between gap-4 rounded-3xl bg-cream p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-stone">{status}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-porcelain px-4 py-2 text-sm text-stone">
                <Clock size={16} /> {date}
              </span>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  if (active === "messages") {
    return <MessagesPanel />;
  }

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

function LandlordPanel({ active, step, setStep, draft, setDraft, addListing, ownedListings, setOwnedListings }) {
  if (active === "add") {
    return (
      <Panel title="Add new property" eyebrow={`Step ${step} of 3`}>
        <div className="mb-6 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((item) => (
            <button key={item} onClick={() => setStep(item)} className={`h-2 rounded-full ${step >= item ? "bg-bronze" : "bg-mist"}`} aria-label={`Go to step ${item}`} />
          ))}
        </div>
        <form onSubmit={addListing} className="grid gap-5">
          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField label="Property title" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Garden loft near transit" />
              <InputField label="Location" value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} placeholder="Chicago, Illinois" />
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-3">
              <InputField label="Monthly rent" type="number" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="3400" />
              <InputField label="Bedrooms" type="number" min="0" value={draft.bedrooms} onChange={(event) => setDraft({ ...draft, bedrooms: event.target.value })} />
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-stone">Type</span>
                <select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value })} className="min-h-12 w-full rounded-2xl border border-ink/10 bg-porcelain px-4 py-3 text-sm">
                  <option>Apartment</option>
                  <option>Townhouse</option>
                  <option>Loft</option>
                  <option>House</option>
                  <option>Studio</option>
                </select>
              </label>
            </div>
          )}
          {step === 3 && (
            <div className="rounded-3xl bg-cream p-6">
              <h3 className="font-semibold">Review listing preview</h3>
              <p className="mt-2 text-sm text-stone">
                {draft.title || "Untitled property"} · {draft.location || "No location yet"} · ${Number(draft.price || 0).toLocaleString()} /mo
              </p>
            </div>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            {step > 1 && <CustomButton variant="secondary" onClick={() => setStep(step - 1)}>Back</CustomButton>}
            {step < 3 ? (
              <CustomButton onClick={() => setStep(step + 1)} className="gap-2">Continue <Plus size={17} /></CustomButton>
            ) : (
              <CustomButton type="submit" className="gap-2">Publish listing <Send size={17} /></CustomButton>
            )}
          </div>
        </form>
      </Panel>
    );
  }

  if (active === "applications") {
    return (
      <Panel title="Incoming tenant applications" eyebrow="Applicant pipeline">
        <div className="grid gap-4">
          {[
            ["Priya Shah", "Atelier Loft", "96% fit", "Ready for tour"],
            ["Owen Miller", "Crescent Residence", "89% fit", "Income verified"],
            ["Camille Brooks", "Willow Townhouse", "93% fit", "Pet profile attached"]
          ].map(([name, property, fit, status], index) => (
            <div key={name} className="flex flex-col gap-4 rounded-3xl bg-cream p-5 sm:flex-row sm:items-center">
              <Image src={`https://images.unsplash.com/photo-${index === 0 ? "1494790108377-be9c29b29330" : index === 1 ? "1500648767791-00dcc994a43e" : "1534528741775-53994a69daeb"}?auto=format&fit=crop&w=300&q=85`} alt={name} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
              <div className="flex-1">
                <h3 className="font-semibold">{name}</h3>
                <p className="text-sm text-stone">{property} · {status}</p>
              </div>
              <span className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-porcelain">{fit}</span>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  if (active === "listings") {
    return (
      <Panel title="Active listings manager" eyebrow={`${ownedListings.length} properties`}>
        <div className="grid gap-4">
          {ownedListings.map((property) => (
            <div key={property.id} className="flex flex-col gap-4 rounded-3xl bg-cream p-4 md:flex-row md:items-center">
              <Image src={property.image} alt={property.title} width={120} height={90} className="h-24 w-full rounded-2xl object-cover md:w-32" />
              <div className="flex-1">
                <h3 className="font-semibold">{property.title}</h3>
                <p className="text-sm text-stone">{property.location} · ${property.price.toLocaleString()} /mo</p>
              </div>
              <div className="flex gap-2">
                <button className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-stone hover:text-ink" aria-label="Edit listing"><Edit3 size={17} /></button>
                <button onClick={() => setOwnedListings(ownedListings.filter((item) => item.id !== property.id))} className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-stone hover:text-wine" aria-label="Delete listing"><Trash2 size={17} /></button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    );
  }

  return <MessagesPanel />;
}

function MessagesPanel() {
  return (
    <Panel title="Message center" eyebrow="Conversations">
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <div className="grid gap-3">
          {["Mara Elian", "Priya Shah", "Daniel Park"].map((name) => (
            <button key={name} className="rounded-3xl bg-cream p-4 text-left">
              <span className="block font-semibold">{name}</span>
              <span className="text-sm text-stone">Latest message about tour timing.</span>
            </button>
          ))}
        </div>
        <div className="flex min-h-80 flex-col rounded-3xl bg-cream p-5">
          <div className="flex-1 space-y-3">
            <p className="max-w-sm rounded-3xl bg-porcelain p-4 text-sm text-stone">Thanks for sharing your timeline. Are evenings better for a tour?</p>
            <p className="ml-auto max-w-sm rounded-3xl bg-ink p-4 text-sm text-porcelain">Yes, after 6 PM works best. I can also send documents today.</p>
          </div>
          <div className="mt-5 flex gap-2">
            <input className="flex-1 rounded-full border border-ink/10 bg-porcelain px-5 py-3 text-sm outline-none" placeholder="Write a message" />
            <button className="grid h-12 w-12 place-items-center rounded-full bg-bronze text-porcelain" aria-label="Send message">
              <MessageSquare size={18} />
            </button>
          </div>
        </div>
      </div>
    </Panel>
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
