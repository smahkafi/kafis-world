"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { getPublicBlogs } from "@/services/blogService";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const BACKEND_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

const DEFAULT_BLOG_IMAGE = "/images/default-blog.png";

function getImageUrl(image) {
  if (!image || image.trim() === "") {
    return DEFAULT_BLOG_IMAGE;
  }

  if (image.startsWith("http")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${BACKEND_ORIGIN}${image}`;
  }

  return image;
}

export default function FeaturedBlogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const loadBlogs = async () => {
      const res = await getPublicBlogs();

      if (res.success && Array.isArray(res.data)) {
        const sortedBlogs = res.data
          .sort((a, b) => {
            if (a.featured !== b.featured) {
              return a.featured ? -1 : 1;
            }

            return (a.order || 0) - (b.order || 0);
          })
          .slice(0, 3);

        setBlogs(sortedBlogs);
      }
    };

    loadBlogs();
  }, []);

  if (!blogs.length) return null;

  return (
    <section id="blogs" className="py-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-indigo-400">
            Blogs
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Latest Insights & Articles
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Thoughts, tutorials, and experiences from real projects and growth.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogs.map((blog) => (
            <Link
              key={blog._id}
              href={`/blog/${blog.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-400/60 hover:bg-slate-900"
            >
              <div className="h-56 overflow-hidden bg-slate-800">
                <img
                  src={getImageUrl(blog.image)}
                  alt={blog.title || "Blog image"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
                  {blog.category}
                </p>

                <h3 className="text-xl font-bold leading-snug text-white">
                  {blog.title}
                </h3>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-300">
                  {blog.excerpt || "Explore insights from this blog post."}
                </p>

                <div className="mt-6 inline-flex items-center text-sm font-semibold text-indigo-300 transition-colors group-hover:text-indigo-200">
                  Read More →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/blog">
            <button className="cursor-pointer rounded-full bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700">
              View All Blogs →
            </button>
          </Link>
        </div>
      </Container>
    </section>
  );
}