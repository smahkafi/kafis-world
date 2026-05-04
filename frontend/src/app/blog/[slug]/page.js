import Container from "../../../components/Container";
import BlogTableOfContents from "../../../components/BlogTableOfContents";
import BlogReadingProgress from "../../../components/BlogReadingProgress";
import BlogShareButtons from "../../../components/BlogShareButtons";
import { getSingleBlog } from "../../../services/blogService";
import Link from "next/link";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const FRONTEND_URL =
  process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");
const API_ROOT = API_BASE_URL.endsWith("/api")
  ? API_BASE_URL
  : `${API_BASE_URL}/api`;

function formatDate(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getISODate(dateString) {
  if (!dateString) return undefined;

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return undefined;

  return date.toISOString();
}

function calculateReadingTime(blog) {
  if (!blog) return 1;

  let text = "";

  if (blog.excerpt) text += `${blog.excerpt} `;

  if (blog.sections?.length) {
    blog.sections.forEach((section) => {
      if (section.title) text += `${section.title} `;
      if (section.paragraph) text += `${section.paragraph} `;
      if (section.listItems?.length) {
        text += `${section.listItems.join(" ")} `;
      }
    });
  }

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 200);

  return minutes || 1;
}

function getImageUrl(image) {
  if (!image || image.trim() === "") {
    return `${FRONTEND_URL}/default-og.png`; // fallback image
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${BACKEND_ORIGIN}${image}`;
  }

  return image;
}

function createSectionId(title, index) {
  if (!title) return `section-${index + 1}`;

  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function createBlogPlainText(blog) {
  if (!blog) return "";

  let text = "";

  if (blog.excerpt) text += `${blog.excerpt} `;

  if (blog.sections?.length) {
    blog.sections.forEach((section) => {
      if (section.title) text += `${section.title} `;
      if (section.paragraph) text += `${section.paragraph} `;
      if (section.listItems?.length) {
        text += `${section.listItems.join(" ")} `;
      }
    });
  }

  return text.trim();
}

function createBlogSchema(blog, imageUrl, blogUrl) {
  const publishedDate = getISODate(blog.publishDate || blog.createdAt);
  const modifiedDate = getISODate(blog.updatedAt || blog.publishDate || blog.createdAt);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt || "Read this blog post from Kafi's World.",
    image: imageUrl ? [imageUrl] : undefined,
    datePublished: publishedDate,
    dateModified: modifiedDate,
    author: {
      "@type": "Person",
      name: "S. M. Abdulla Hil Kafi",
      url: FRONTEND_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Kafi's World",
      logo: {
        "@type": "ImageObject",
        url: `${FRONTEND_URL}/default-og.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": blogUrl,
    },
    articleSection: blog.category || "Blog",
    articleBody: createBlogPlainText(blog),
  };
}

function createBreadcrumbSchema(blog, blogUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: FRONTEND_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${FRONTEND_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: blogUrl,
      },
    ],
  };
}

async function getRelatedBlogs(currentSlug, currentCategory) {
  try {
    const res = await fetch(`${API_ROOT}/blogs/public`, {
      cache: "no-store",
    });

    const data = await res.json();
    const blogs = Array.isArray(data?.data) ? data.data : [];

    return blogs
      .filter((item) => item.slug !== currentSlug)
      .filter(
        (item) =>
          item.category?.toLowerCase().trim() ===
          currentCategory?.toLowerCase().trim()
      )
      .slice(0, 4);
  } catch (error) {
    return [];
  }
}

/* ================= SEO ================= */

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const res = await getSingleBlog(slug);
  const blog = res?.data;

  if (!blog) {
    return {
      title: "Blog Not Found | Kafi's World",
      description: "The blog post you are looking for is not available.",
    };
  }

  const imageUrl = getImageUrl(blog.image);
  const description =
    blog.excerpt || "Read this blog post from Kafi's World.";

  const url = `${FRONTEND_URL}/blog/${blog.slug}`;

  return {
    title: `${blog.title} | Kafi's World`,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: blog.title,
      description,
      url,
      siteName: "Kafi's World",
      type: "article",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
      images: [imageUrl],
    },
  };
}

/* ================= PAGE ================= */

export default async function BlogDetails({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const res = await getSingleBlog(slug);
  const blog = res?.data;

  if (!blog) {
    return (
      <section className="min-h-screen bg-slate-950 py-20 text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold">Blog not found</h1>
          </div>
        </Container>
      </section>
    );
  }

  const imageUrl = getImageUrl(blog.image);
  const publishDate = formatDate(blog.publishDate || blog.createdAt);
  const readingTime = calculateReadingTime(blog);
  const relatedBlogs = await getRelatedBlogs(blog.slug, blog.category);
  const blogUrl = `${FRONTEND_URL}/blog/${blog.slug}`;
  const blogSchema = createBlogSchema(blog, imageUrl, blogUrl);
  const breadcrumbSchema = createBreadcrumbSchema(blog, blogUrl);

  const tableOfContentsItems = [
    ...(blog.excerpt ? [{ id: "introduction", title: "Introduction" }] : []),
    ...(blog.sections || []).map((section, index) => ({
      id: createSectionId(section.title, index),
      title: section.title || `Section ${index + 1}`,
    })),
  ];

  return (
    <section className="min-h-screen bg-slate-950 pb-56 pt-16 text-white md:pt-20">
      <BlogReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <Container>
        <div className="mx-auto max-w-[1180px]">
          <Link
            href="/blog"
            className="mb-12 inline-flex rounded-full border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-white"
          >
            ← Back to Blog
          </Link>

          <header className="max-w-4xl">
            <div className="mb-6 flex flex-wrap gap-3">
              {blog.category && (
                <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-blue-300">
                  {blog.category}
                </span>
              )}

              {blog.featured && (
                <span className="rounded-full border border-white/50 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white">
                  Featured
                </span>
              )}
            </div>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white md:text-6xl">
              {blog.title}
            </h1>

            <div className="mt-7 flex flex-wrap gap-6 text-sm text-slate-400">
              {publishDate && <span>{publishDate}</span>}
              <span>{readingTime} min read</span>
              <span>By Kafi&apos;s World</span>
            </div>

            <BlogShareButtons title={blog.title} />
          </header>

          {imageUrl && (
            <div className="mt-12 overflow-hidden rounded-[22px] border border-slate-800/70 bg-slate-900 shadow-2xl shadow-black/20">
              <img
                src={imageUrl}
                alt={blog.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-28 grid gap-20 lg:grid-cols-[minmax(0,760px)_320px] lg:items-start lg:justify-between">
            <main className="space-y-24">
              {blog.excerpt && (
                <section id="introduction" className="scroll-mt-28">
                  <h2 className="mb-6 text-2xl font-bold text-white md:text-3xl">
                    Introduction
                  </h2>

                  <p className="max-w-3xl text-base leading-9 text-slate-400 md:text-lg">
                    {blog.excerpt}
                  </p>
                </section>
              )}

              {blog.sections?.map((section, index) => (
                <section
                  key={index}
                  id={createSectionId(section.title, index)}
                  className="scroll-mt-28"
                >
                  {section.title && (
                    <h2 className="mb-6 text-2xl font-bold leading-tight text-white md:text-3xl">
                      {section.title}
                    </h2>
                  )}

                  {section.paragraph && (
                    <p className="max-w-3xl text-base leading-9 text-slate-400 md:text-lg">
                      {section.paragraph}
                    </p>
                  )}

                  {section.listItems?.length > 0 && (
                    <ul className="mt-9 space-y-4">
                      {section.listItems.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-4 text-base leading-7 text-slate-400"
                        >
                          <span className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-blue-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </main>

            <aside className="lg:sticky lg:top-24">
              <BlogTableOfContents items={tableOfContentsItems} />
            </aside>
          </div>

          {relatedBlogs.length > 0 && (
            <section className="mt-48 pb-40">
              <h2 className="mb-14 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                Related Blog
              </h2>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {relatedBlogs.map((relatedBlog) => {
                  const relatedImageUrl = getImageUrl(relatedBlog.image);
                  const relatedDate = formatDate(
                    relatedBlog.publishDate || relatedBlog.createdAt
                  );

                  return (
                    <Link
                      key={relatedBlog._id}
                      href={`/blog/${relatedBlog.slug}`}
                      className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-300 hover:border-blue-500/50 hover:bg-slate-900/90"
                    >
                      {relatedImageUrl ? (
                        <img
                          src={relatedImageUrl}
                          alt={relatedBlog.title}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      ) : (
                        <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-xs font-semibold uppercase tracking-widest text-slate-500">
                          Blog
                        </div>
                      )}

                      <div className="p-6">
                        <div className="mb-5 flex justify-between gap-3 text-xs text-slate-500">
                          <span>{relatedBlog.category}</span>
                          {relatedDate && <span>{relatedDate}</span>}
                        </div>

                        <h3 className="line-clamp-3 text-lg font-bold leading-snug text-white transition group-hover:text-blue-300">
                          {relatedBlog.title}
                        </h3>

                        <p className="mt-6 text-sm font-semibold text-slate-300">
                          Read Now →
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </Container>
    </section>
  );
}