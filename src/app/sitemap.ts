import type { MetadataRoute } from "next";
import { categories, districts, districtSlug, site, tours } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/fleet", "/tours", "/list-your-vehicle", "/driver-connect", "/faq",
    ...categories.map((c) => `/fleet/${c.slug}`),
    ...tours.map((t) => `/tours/${t.slug}`),
    ...districts.map((d) => `/rent-a-car/${districtSlug(d)}`),
  ];
  return paths.map((p) => ({ url: site.url + p }));
}
