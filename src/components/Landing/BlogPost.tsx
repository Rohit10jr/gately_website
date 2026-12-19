import { Link } from "@tanstack/react-router";
import { BackgroundLayout } from "../Layouts/BackgroundLayout";
import Header from "../Layouts/Header";
import Footer from "./Footer";
import { getPostBySlug } from "./blogData";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

interface Props {
  slug: string;
}

// Anchor id for a heading, e.g. "Pre-Registration and QR Codes" -> "pre-registration-and-qr-codes"
const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function BlogPost({ slug }: Props) {
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <>
        <Header />
        <div className="flex min-h-screen flex-col justify-between overflow-hidden bg-gray-900">
          <div className="relative isolate flex flex-1 items-center justify-center px-6 pb-24 pt-32">
            <BackgroundLayout />
            <div className="text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Post not found
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-300">
                Sorry, we couldn't find the blog post you're looking for.
              </p>
              <div className="mt-10 flex items-center justify-center">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                  Back to blog
                </Link>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </>
    );
  }

  const headings = post.content.flatMap((block) =>
    block.type === "heading" && block.text
      ? [{ id: headingId(block.text), text: block.text }]
      : [],
  );

  return (
    <>
      <Header />

      <div className="flex min-h-screen flex-col justify-between bg-gray-900">
        <div className="relative isolate pt-12">
          <div className="py-16 sm:py-24">
            <div className="mx-auto max-w-3xl px-6 lg:px-8">
              {/* Back link */}
              <Link
                to="/blog"
                className="group mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-400"
              >
                <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                Back to blog
              </Link>

              {/* Category + date */}
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-400">
                  {post.category.title}
                </span>
                <time
                  dateTime={post.datetime}
                  className="text-sm text-gray-500"
                >
                  {post.date}
                </time>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold leading-snug tracking-tight text-white sm:text-4xl">
                {post.title}
              </h1>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-white"
                >
                  {post.author.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-200">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-gray-500">{post.author.role}</p>
                </div>
              </div>

              {/* Cover image */}
              <div className="mt-10 overflow-hidden rounded-2xl ring-1 ring-white/10">
                <img
                  src={post.image}
                  alt={post.title}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              {/* Description lead */}
              <p className="mt-10 border-l-2 border-emerald-500 pl-5 text-lg italic leading-8 text-gray-300">
                {post.description}
              </p>

              {/* On this page */}
              {headings.length > 0 && (
                <nav
                  aria-labelledby="on-this-page"
                  className="mt-10 rounded-xl border border-white/10 bg-white/[2.5%] px-5 py-4"
                >
                  <p
                    id="on-this-page"
                    className="text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    On this page
                  </p>
                  <ul className="mt-3 space-y-2">
                    {headings.map((heading) => (
                      <li key={heading.id}>
                        <Link
                          to="/blog/$slug"
                          params={{ slug }}
                          hash={heading.id}
                          // The Header smooth-scrolls to the hash with an offset for the fixed header
                          hashScrollIntoView={false}
                          resetScroll={false}
                          className="text-sm text-gray-400 transition-colors hover:text-emerald-400"
                        >
                          {heading.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {/* Content blocks */}
              <div className="mt-10 space-y-6">
                {post.content.map((block, i) => {
                  if (block.type === "heading" && block.text) {
                    return (
                      <h2
                        key={i}
                        id={headingId(block.text)}
                        className="pt-4 text-xl font-bold text-white"
                      >
                        {block.text}
                      </h2>
                    );
                  }

                  if (block.type === "paragraph") {
                    return (
                      <p key={i} className="text-base leading-8 text-gray-300">
                        {block.text}
                      </p>
                    );
                  }

                  if (block.type === "list" && block.items) {
                    return (
                      <ul key={i} className="space-y-3 pl-1">
                        {block.items.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-3 text-base leading-7 text-gray-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  return null;
                })}
              </div>

              {/* Bottom nav */}
              <div className="mt-16 flex items-center justify-between border-t border-white/5 pt-8">
                <Link
                  to="/blog"
                  className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-400"
                >
                  <ArrowLeftIcon className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  All posts
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
