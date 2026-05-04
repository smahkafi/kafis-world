import { getPublicBlogs } from "@/services/blogService";
import { getPublicProjects } from "@/services/projectService";
import { getPublicCaseStudies } from "@/services/caseStudyService";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://smahkafi.xyz";

export default async function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/blog", priority: 0.9 },
    { path: "/projects", priority: 0.9 },
    { path: "/case-studies", priority: 0.9 },
  ];

  let blogs = [];
  let projects = [];
  let caseStudies = [];

  try {
    const blogRes = await getPublicBlogs();
    blogs = blogRes?.data || [];
  } catch {}

  try {
    const projectRes = await getPublicProjects();
    projects = projectRes?.data || [];
  } catch {}

  try {
    const csRes = await getPublicCaseStudies();
    caseStudies = csRes?.data || [];
  } catch {}

  const staticUrls = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route.priority,
  }));

  const blogUrls = blogs.map((blog) => ({
    url: `${BASE_URL}/blog/${blog.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectUrls = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project._id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyUrls = caseStudies.map((cs) => ({
    url: `${BASE_URL}/case-studies/${cs.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticUrls,
    ...blogUrls,
    ...projectUrls,
    ...caseStudyUrls,
  ];
}