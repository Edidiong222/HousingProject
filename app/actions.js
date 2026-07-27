"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase, supabaseConfigError } from "@/lib/supabase";

function cleanRole(role) {
  return role === "LANDLORD" ? "LANDLORD" : "TENANT";
}

export async function syncCurrentUser() {
  const user = await currentUser();
  if (!user) return null;
  if (supabaseConfigError) {
    return {
      id: user.id,
      email: user.primaryEmailAddress?.emailAddress || "",
      role: cleanRole(String(user.publicMetadata?.role || user.unsafeMetadata?.role || "TENANT").toUpperCase()),
      full_name: user.fullName,
      avatar_url: user.imageUrl
    };
  }

  const metadataRole = user.publicMetadata?.role || user.unsafeMetadata?.role;
  const role = cleanRole(String(metadataRole || "TENANT").toUpperCase());
  const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses?.[0]?.emailAddress || "";
  const fullName = user.fullName || [user.firstName, user.lastName].filter(Boolean).join(" ") || email;

  const { data, error } = await supabase
    .from("users")
    .upsert(
      {
        id: user.id,
        email,
        role,
        full_name: fullName,
        avatar_url: user.imageUrl
      },
      { onConflict: "id" }
    )
    .select()
    .single();

  if (error) {
    console.error("User sync failed:", error.message);
    return null;
  }

  return data;
}

export async function createInquiry(formData) {
  const { userId } = await auth();
  if (!userId) redirect("/login");

  await syncCurrentUser();
  const propertyId = formData.get("propertyId");
  if (supabaseConfigError) redirect(`/listings/${propertyId}?inquiry=error`);

  const message = String(formData.get("message") || "").trim();
  const moveIn = String(formData.get("moveIn") || "").trim();
  const householdSize = String(formData.get("householdSize") || "").trim();
  const fullMessage = [message, moveIn && `Move-in window: ${moveIn}`, householdSize && `Household size: ${householdSize}`]
    .filter(Boolean)
    .join("\n\n");

  if (!propertyId || !fullMessage) {
    redirect(`/listings/${propertyId}?inquiry=missing`);
  }

  const { error } = await supabase.from("inquiries").insert({
    property_id: propertyId,
    tenant_id: userId,
    message: fullMessage,
    status: "PENDING"
  });

  if (error) {
    redirect(`/listings/${propertyId}?inquiry=error`);
  }

  revalidatePath(`/listings/${propertyId}`);
  revalidatePath("/dashboard");
  redirect(`/listings/${propertyId}?inquiry=sent`);
}

export async function createProperty(formData) {
  const { userId } = await auth();
  if (!userId) redirect("/login");

  await syncCurrentUser();
  if (supabaseConfigError) redirect("/dashboard?tab=add&property=error");

  const images = String(formData.get("images") || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  const payload = {
    landlord_id: userId,
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    price: Number(formData.get("price") || 0),
    location: String(formData.get("location") || "").trim(),
    bedrooms: Number(formData.get("bedrooms") || 0),
    bathrooms: Number(formData.get("bathrooms") || 1),
    property_type: String(formData.get("propertyType") || "Apartment"),
    pet_friendly: formData.get("petFriendly") === "on",
    images
  };

  if (!payload.title || !payload.description || !payload.location || !payload.price) {
    redirect("/dashboard?tab=add&property=missing");
  }

  const { error } = await supabase.from("properties").insert(payload);

  if (error) {
    redirect("/dashboard?tab=add&property=error");
  }

  revalidatePath("/");
  revalidatePath("/listings");
  revalidatePath("/dashboard");
  redirect("/dashboard?tab=listings&property=created");
}
