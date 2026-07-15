"use client";

import { Building, ClipboardList, Heart, Home, MessageSquare, PlusCircle } from "lucide-react";

const tenantItems = [
  { id: "saved", label: "Saved homes", icon: Heart },
  { id: "inquiries", label: "Inquiries", icon: ClipboardList },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "rental", label: "Rental status", icon: Home }
];

const landlordItems = [
  { id: "add", label: "Add property", icon: PlusCircle },
  { id: "applications", label: "Applications", icon: ClipboardList },
  { id: "listings", label: "Listings", icon: Building },
  { id: "messages", label: "Messages", icon: MessageSquare }
];

export default function DashboardSidebar({ role, active, setActive }) {
  const items = role === "tenant" ? tenantItems : landlordItems;

  return (
    <aside className="rounded-[1.75rem] border border-ink/10 bg-porcelain p-3 shadow-soft">
      <div className="mb-3 px-3 py-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">
          {role === "tenant" ? "Tenant console" : "Landlord studio"}
        </p>
      </div>
      <div className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                active === item.id ? "bg-ink text-porcelain" : "text-stone hover:bg-mist hover:text-ink"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
