import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import DashboardClient from "@/components/DashboardClient";
import { syncCurrentUser } from "@/app/actions";
import { supabase } from "@/lib/supabase";
import { supabaseConfigError } from "@/lib/supabase";
import { normalizeProperty } from "@/lib/properties";

export const dynamic = "force-dynamic";

async function loadDashboardData(userId) {
  if (supabaseConfigError) {
    return {
      properties: [],
      tenantInquiries: [],
      landlordInquiries: [],
      databaseError: supabaseConfigError
    };
  }

  try {
    const [{ data: properties }, { data: tenantInquiries }, { data: landlordInquiries }] = await Promise.all([
      supabase
        .from("properties")
        .select("*, users:landlord_id(full_name, avatar_url, role)")
        .eq("landlord_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("inquiries")
        .select("*, properties(title, location)")
        .eq("tenant_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("inquiries")
        .select("*, properties!inner(title, location, landlord_id), users:tenant_id(full_name, email, avatar_url)")
        .eq("properties.landlord_id", userId)
        .order("created_at", { ascending: false })
    ]);

    return {
      properties: properties || [],
      tenantInquiries: tenantInquiries || [],
      landlordInquiries: landlordInquiries || [],
      databaseError: null
    };
  } catch {
    return {
      properties: [],
      tenantInquiries: [],
      landlordInquiries: [],
      databaseError: "Supabase is unreachable from this machine. Verify NEXT_PUBLIC_SUPABASE_URL in .env and confirm the project is active."
    };
  }
}

export default async function DashboardPage({ searchParams }) {
  const { userId } = await auth();
  if (!userId) redirect("/login");

  const params = await searchParams;
  const dbUser = await syncCurrentUser();
  const role = dbUser?.role || "TENANT";
  const { properties, tenantInquiries, landlordInquiries, databaseError } = await loadDashboardData(userId);

  return (
    <DashboardClient
      role={role}
      user={dbUser}
      ownedListings={(properties || []).map(normalizeProperty)}
      tenantInquiries={tenantInquiries || []}
      landlordInquiries={landlordInquiries || []}
      initialTab={params?.tab}
      status={{ property: params?.property, databaseError }}
    />
  );
}
