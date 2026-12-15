const IMAGE_PROJECTION = `{
  "url": asset->url,
  alt,
  caption,
  usageRightsConfirmed
}`;

export const PROJECTS_LIST_QUERY = `*[_type == "project" && archived != true && count(gallery[usageRightsConfirmed == true]) > 0] | order(featured desc, _createdAt desc) {
  "id": _id,
  title,
  "slug": slug.current,
  category,
  propertyType,
  city,
  state,
  areaDisplay,
  year,
  archived,
  featured,
  summary,
  concept,
  scopeDelivered,
  "heroImage": heroImage ${IMAGE_PROJECTION},
  "gallery": gallery[usageRightsConfirmed == true] ${IMAGE_PROJECTION},
  "floorPlans": floorPlans[usageRightsConfirmed == true] ${IMAGE_PROJECTION},
  materialsPalette
}`;

export const PROJECT_BY_SLUG_QUERY = `*[_type == "project" && slug.current == $slug && archived != true][0] {
  "id": _id,
  title,
  "slug": slug.current,
  category,
  propertyType,
  city,
  state,
  areaDisplay,
  year,
  archived,
  featured,
  summary,
  clientBrief,
  concept,
  scopeDelivered,
  "heroImage": heroImage ${IMAGE_PROJECTION},
  "gallery": gallery[usageRightsConfirmed == true] ${IMAGE_PROJECTION},
  "floorPlans": floorPlans[usageRightsConfirmed == true] ${IMAGE_PROJECTION},
  materialsPalette
}`;

export const TESTIMONIALS_QUERY = `*[_type == "testimonial" && permissionConfirmed == true] | order(_createdAt desc) {
  "id": _id,
  quote,
  authorLabel,
  projectType,
  city,
  permissionConfirmed
}`;

export const INSIGHTS_LIST_QUERY = `*[_type == "insightArticle"] | order(publishedAt desc) {
  "id": _id,
  title,
  "slug": slug.current,
  category,
  publishedAt,
  excerpt,
  "coverImage": coverImage ${IMAGE_PROJECTION},
  sections
}`;

export const INSIGHT_BY_SLUG_QUERY = `*[_type == "insightArticle" && slug.current == $slug][0] {
  "id": _id,
  title,
  "slug": slug.current,
  category,
  publishedAt,
  excerpt,
  "coverImage": coverImage ${IMAGE_PROJECTION},
  sections
}`;

export const CITY_BY_SLUG_QUERY = `*[_type == "cityPage" && slug.current == $slug && genuinelyServed == true][0] {
  "id": _id,
  city,
  "slug": slug.current,
  genuinelyServed,
  headline,
  localContext,
  climaticConsiderations,
  serviceFocus,
  uniqueNarrative,
  faqs
}`;

export const ACTIVE_CITIES_QUERY = `*[_type == "cityPage" && genuinelyServed == true] {
  "slug": slug.current,
  city
}`;

export const TEAM_MEMBERS_QUERY = `*[_type == "teamMember"] | order(orderRank asc, _createdAt asc) {
  "id": _id,
  name,
  role,
  division,
  bio,
  "portrait": portrait ${IMAGE_PROJECTION}
}`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0] {
  phone,
  email,
  whatsappUrl,
  officeAddress,
  instagramUrl,
  linkedinUrl
}`;
