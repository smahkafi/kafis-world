import Container from "../../components/Container";
import { getPublicBlogs } from "../../services/blogService";
import Link from "next/link";

async function getBlogs() {
  const res = await getPublicBlogs();
  return res?.data || [];
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <section className="py-20 bg-slate-950 min-h-screen">
      <Container>
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Blog</h1>
          <p className="text-slate-400">
            Insights, tutorials, and ideas from my journey
          </p>
        </div>

        {blogs.length === 0 ? (
          <p className="text-center text-slate-400">No blogs found</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => {
              const imageUrl = blog.image
                ? `http://localhost:5000${blog.image}`
                : null;

              return (
                <Link key={blog._id} href={`/blog/${blog.slug}`}>
                  <div className="group cursor-pointer rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-slate-700 transition">

                    {/* Image */}
                    <div className="h-48 w-full overflow-hidden bg-gradient-to-br from-indigo-600/20 to-purple-600/20 flex items-center justify-center">

                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={blog.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      ) : (
                        <span className="text-sm text-slate-400">
                          No Image
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <p className="text-sm text-indigo-400 mb-2">
                        {blog.category}
                      </p>

                      <h2 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-400 transition">
                        {blog.title}
                      </h2>

                      <p className="text-sm text-slate-400 line-clamp-3">
                        {blog.excerpt}
                      </p>

                      <div className="mt-4 text-indigo-400 text-sm">
                        Read More →
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}