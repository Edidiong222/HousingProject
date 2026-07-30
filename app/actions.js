"use server";
import { uploadPropertyImages } from "@/lib/storage";
import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabase, supabaseConfigError } from "@/lib/supabase";

function cleanRole(role) {
  return role === "LANDLORD" ? "LANDLORD" : "TENANT";
}

function fallbackUserFromClerk(user) {
  const metadataRole = user.publicMetadata?.role || user.unsafeMetadata?.role;
  const email = user.primaryEmailAddress?.emailAddress || user.emailAddresses?.[0]?.emailAddress || "";

  return {
    id: user.id,
    email,
    role: cleanRole(String(metadataRole || "TENANT").toUpperCase()),
    full_name: user.fullName || [user.firstName, user.lastName].filter(Boolean).join(" ") || email,
    avatar_url: user.imageUrl
  };
}

export async function syncCurrentUser() {
  const user = await currentUser();
  if (!user) return null;
  const fallbackUser = fallbackUserFromClerk(user);
  if (supabaseConfigError) return fallbackUser;

  try {
    const { data, error } = await supabase
      .from("users")
      .upsert(fallbackUser, { onConflict: "id" })
      .select()
      .single();

    if (error) return fallbackUser;

    return data;
  } catch {
    return fallbackUser;
  }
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

  let error;
  try {
    const result = await supabase.from("inquiries").insert({
      property_id: propertyId,
      tenant_id: userId,
      message: fullMessage,
      status: "PENDING"
    });
    error = result.error;
  } catch {
    error = true;
  }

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

  // Extract file list from FormData
  const imageFiles = formData.getAll("imageFiles");

  // Upload files to Supabase Storage
  const uploadedUrls = await uploadPropertyImages(imageFiles, userId);

  const defaultImage = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80";
  const finalImages = uploadedUrls.length > 0 ? uploadedUrls : [defaultImage];

  const payload = {
    landlord_id: userId,
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    price: Number(formData.get("price") || 0),
    location: String(formData.get("location") || "").trim(),
    bedrooms: Number(formData.get("bedrooms") || 1),
    bathrooms: Number(formData.get("bathrooms") || 1),
    property_type: String(formData.get("propertyType") || "Apartment"),
    pet_friendly: formData.get("petFriendly") === "on" || formData.get("petFriendly") === "true",
    image: finalImages[0],
    images: finalImages
  };

  const { error } = await supabase.from("properties").insert(payload);

  if (error) {
    console.error("🔴 SUPABASE PROPERTIES INSERT ERROR:", error);
    redirect("/dashboard?tab=add&property=error");
  }

  revalidatePath("/");
  revalidatePath("/listings");
  revalidatePath("/dashboard");
  redirect("/dashboard?tab=listings&property=created");
}

export async function deleteProperty(propertyId) {
  const { userId } = await auth();
  if (!userId) return { error: "Not authenticated." };
  if (supabaseConfigError) return { error: supabaseConfigError };

  // 1. Fetch the property to verify ownership and collect image paths
  let property;
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("id, landlord_id, image, images")
      .eq("id", propertyId)
      .maybeSingle();

    if (error) return { error: error.message };
    if (!data) return { error: "Property not found." };
    if (data.landlord_id !== userId) return { error: "You do not own this property." };

    property = data;
  } catch {
    return { error: "Database is unreachable." };
  }

  // 2. Extract Supabase Storage paths from image URLs
  //    Public URL format: .../storage/v1/object/public/property-images/<path>
  const allUrls = [
    ...(Array.isArray(property.images) ? property.images : []),
    property.image
  ].filter(Boolean);

  const storagePaths = allUrls
    .map((url) => {
      try {
        const decoded = decodeURI(url);
        const marker = "/property-images/";
        const idx = decoded.indexOf(marker);
        if (idx === -1) return null;
        return decoded.slice(idx + marker.length);
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  // 3. Remove files from Supabase Storage (non-fatal if some fail)
  if (storagePaths.length > 0) {
    const { error: storageError } = await supabase.storage
      .from("property-images")
      .remove(storagePaths);
    if (storageError) {
      console.warn("⚠️ Storage cleanup partial failure:", storageError.message);
    } else {
      console.log("🗑️ Deleted storage paths:", storagePaths);
    }
  }

  // 4. Delete the database row
  try {
    const { error: dbError } = await supabase
      .from("properties")
      .delete()
      .eq("id", propertyId)
      .eq("landlord_id", userId); // double-check ownership at DB level

    if (dbError) return { error: dbError.message };
  } catch {
    return { error: "Failed to delete property record." };
  }

  // 5. Revalidate affected pages
  revalidatePath("/");
  revalidatePath("/listings");
  revalidatePath("/dashboard");

  return { success: true };
}