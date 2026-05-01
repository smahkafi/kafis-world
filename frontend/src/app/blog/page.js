import Link from "next/link";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

async function getBlogs() {
  const res = await fetch(`${API_BASE}/api/blogs/public`, {
    cache: "no-store",
  });

  const data = await res.json();
  return data?.data || [];
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <section className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold">Blog</h1>
          <p className="mt-3 text-slate-400">
            Insights, tutorials, and ideas from my journey
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => {
            const imageUrl = blog.image
              ? blog.image.startsWith("http")
                ? blog.image
                : `${API_BASE}${blog.image}`
              : "/default-blog.jpg";

            return (
              <div
                key={blog._id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg"
              >
                {/* IMAGE */}
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={blog.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <p className="text-sm text-blue-400">{blog.category}</p>

                  <h2 className="mt-2 text-lg font-semibold">
                    {blog.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    {blog.excerpt}
                  </p>

                  <Link
                    href={`/blog/${blog.slug}`}
                    className="mt-4 inline-block text-blue-400 hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}