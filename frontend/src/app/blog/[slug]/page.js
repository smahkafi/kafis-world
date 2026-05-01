import Container from "../../../components/Container";
import { getSingleBlog } from "../../../services/blogService";
import Link from "next/link";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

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

function getImageUrl(image) {
  if (!image || image.trim() === "") {
    return "";
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${API_BASE_URL}${image}`;
  }

  return image;
}

export default async function BlogDetails({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const res = await getSingleBlog(slug);
  const blog = res?.data;

  if (!blog) {
    return (
      <section className="bg-slate-950 text-white py-20 min-h-screen">
        <Container>
          <div className="text-center text-white py-20">Blog not found</div>
        </Container>
      </section>
    );
  }

  const imageUrl = getImageUrl(blog.image);
  const publishDate = formatDate(blog.publishDate || blog.createdAt);

  return (
    <section className="bg-slate-950 text-white py-20 min-h-screen">
      <Container>
        <Link href="/blog" className="text-blue-400 text-sm mb-6 inline-block">
          ← Back to Blog
        </Link>

        <p className="text-center text-sm text-indigo-400 mb-2">
          {blog.category}
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
          {blog.title}
        </h1>

        {publishDate && (
          <p className="text-center text-sm text-slate-400 mb-8">
            {publishDate}
          </p>
        )}

        {imageUrl && (
          <div className="mb-10 overflow-hidden rounded-xl">
            <img
              src={imageUrl}
              alt={blog.title}
              className="h-[360px] w-full object-cover"
            />
          </div>
        )}

        <div className="space-y-10 max-w-3xl mx-auto">
          {blog.sections?.map((section, index) => (
            <div key={index}>
              <h2 className="text-xl font-semibold mb-3">{section.title}</h2>

              <p className="text-slate-300 leading-7 mb-4">
                {section.paragraph}
              </p>

              {section.listItems?.length > 0 && (
                <ul className="list-disc pl-6 text-slate-300 space-y-2">
                  {section.listItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}