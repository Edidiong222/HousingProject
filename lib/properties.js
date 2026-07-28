import { supabase, supabaseConfigError } from "@/lib/supabase";
import { propertyTypes } from "@/lib/constants";

const fallbackImage = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85";

export { propertyTypes };

export function normalizeProperty(property) {
  if (!property) return null;

  const images = Array.isArray(property.images) && property.images.length > 0 ? property.images : [fallbackImage];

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
    landlordImage: property.users?.avatar_url || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85"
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
