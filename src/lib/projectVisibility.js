export const hiddenProjectSlugs = [
  "library-management-system",
  "payload-ecommerce",
  "portfolio-website",
];

export const visibleProjectWhere = { slug: { notIn: hiddenProjectSlugs } };

export function isVisibleProjectSlug(slug) {
  return !hiddenProjectSlugs.includes(slug);
}
