const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://smahkafi.xyz";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/login"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}