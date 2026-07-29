import { supabase, supabaseConfigError } from "@/lib/supabase";
import { propertyTypes } from "@/lib/constants";

const fallbackImage = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9";
const fallbackAvatar = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85";

export { propertyTypes, fallbackImage, fallbackAvatar };

export function getValidImageUrl(url, fallback = fallbackImage) {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("blob:") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }
  return fallback;
}

export function normalizeProperty(property) {
  if (!property) return null;

  // 💡 FIX: Safely extract custom images from array, stringified array, or single image column
  let parsedImages = [];

  if (Array.isArray(property.images) && property.images.length > 0) {
    parsedImages = property.images;
  } else if (typeof property.images === "string" && property.images.trim().length > 0) {
    try {
      // Handles cases where images was saved as a JSON string like '["https://..."]'
      const jsonParsed = JSON.parse(property.images);
      if (Array.isArray(jsonParsed) && jsonParsed.length > 0) {
        parsedImages = jsonParsed;
      } else {
        parsedImages = [property.images];
      }
    } catch {
      // Handles comma or newline separated string
      parsedImages = property.images.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
    }
  }

  // Fallback to property.image if property.images was empty
  if (parsedImages.length === 0 && property.image) {
    parsedImages = [property.image];
  }

  // Sanitize each extracted image item to filter out non-URL text or indexes (like "2")
  const validImages = parsedImages
    .map((img) => getValidImageUrl(img, null))
    .filter(Boolean);

  // Final fallback to default image if nothing valid was found
  const images = validImages.length > 0 ? validImages : [fallbackImage];

  return {
    ...property,
    id: property.id,
    title: property.title,
    location: property.location,
    price: Number(property.price || 0),
    bedrooms: Number(property.bedrooms || 0),
    baths: Number(property.bathrooms || 0),
    bathrooms: Number(property.bathrooms || 0),
    type: property.property_type || "Apartment",
    pets: Boolean(property.pet_friendly),
    pet_friendly: Boolean(property.pet_friendly),
    image: images[0],
    images,
    gallery: images,
    match: 92,
    rating: 4.9,
    preference: property.pet_friendly ? "Pet-friendly tenants" : "Prepared applicants",
    amenities: property.pet_friendly
      ? ["Pet friendly", "Digital lease", "Responsive maintenance", "Verified landlord"]
      : ["Digital lease", "Responsive maintenance", "Verified landlord", "Clear lease terms"],
    landlord: property.users?.full_name || "Verified landlord",
    landlordRole: property.users?.role === "LANDLORD" ? "Verified landlord" : "Hearthlane member",
    landlordImage: getValidImageUrl(property.users?.avatar_url, fallbackAvatar)
  };
}

export async function getProperties(filters = {}) {
  if (supabaseConfigError) return { data: [], error: supabaseConfigError };

  let query = supabase
    .from("properties")
    .select("*, users:landlord_id(full_name, avatar_url, role)")
    .order("created_at", { ascending: false });

  if (filters.location) query = query.ilike("location", `%${filters.location}%`);
  if (filters.maxPrice) query = query.lte("price", Number(filters.maxPrice));
  if (filters.type && filters.type !== "Any") query = query.eq("property_type", filters.type);
  if (filters.bedrooms && filters.bedrooms !== "Any") query = query.gte("bedrooms", Number(filters.bedrooms));
  if (filters.pets === "on" || filters.pets === true) query = query.eq("pet_friendly", true);

  let result;
  try {
    result = await query;
  } catch {
    return { data: [], error: "Supabase is unreachable from this environment. Check network access and the project URL." };
  }

  const { data, error } = result;
  if (error) return { data: [], error: error.message };

  return { data: data.map(normalizeProperty), error: null };
}

export async function getPropertyById(id) {
  if (supabaseConfigError) return { data: null, error: supabaseConfigError };

  let result;
  try {
    result = await supabase
      .from("properties")
      .select("*, users:landlord_id(full_name, avatar_url, role)")
      .eq("id", id)
      .maybeSingle();
  } catch {
    return { data: null, error: "Supabase is unreachable from this environment. Check network access and the project URL." };
  }

  const { data, error } = result;
  if (error) return { data: null, error: error.message };
  return { data: normalizeProperty(data), error: null };
}