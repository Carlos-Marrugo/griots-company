import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://griots.com"

  // Static pages
  const routes = ["", "/about", "/services", "/portfolio", "/blog", "/contact", "/live", "/radio", "/social"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" || route === "/blog" ? ("daily" as const) : ("weekly" as const),
      priority: route === "" ? 1 : route === "/live" || route === "/radio" ? 0.9 : 0.8,
    }),
  )

  return routes
}
