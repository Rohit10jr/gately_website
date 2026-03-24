import { Link } from "@tanstack/react-router";
import { BackgroundLayout } from "../Layouts/BackgroundLayout";
import Header from "../Layouts/Header";
import Footer from "./Footer";
import { blogPosts } from "./blogData";
import blogHandshake from "@/assets/images/blog_Handshake.jpg";
import blogKiosk from "@/assets/images/blog_Kiosk.jpg";
import blogEntrance from "@/assets/images/blog_EntranceSketch.jpg";

const blogImages: Record<number, string> = {
  1: blogHandshake,
  2: blogKiosk,
  3: blogEntrance,
};

export default function Blog() {
  return (
    <>
      <Header />

      <div className="bg-gray-900 overflow-hidden border-r border-white/5 flex flex-col min-h-screen">
        <div className="relative isolate pt-12 flex-1">
          <BackgroundLayout />

          <div className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Our latest blog posts
                </h2>
                <p className="mt-2 text-lg leading-8 text-gray-400">
                  Learn about all the ways Gately can help
                </p>
              </div>
              <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                {blogPosts.map((post) => (
                  <Link
                    key={post.id}
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                  >
                    <article className="group flex flex-col items-start justify-between bg-gray-500/10 transition-colors duration-300 hover:bg-gray-200/10 rounded-2xl backdrop-blur-xs p-4">
                      <div className="relative w-full">
                        <img
                          src={blogImages[post.id]}
                          alt={post.title}
                          className="aspect-[16/9] w-full rounded-2xl bg-gray-800 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                        />
                        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                      </div>
                      <div className="max-w-xl">
                        <div className="mt-8 flex items-center gap-x-4 text-xs">
                          <time
                            dateTime={post.datetime}
                            className="text-gray-400"
                          >
                            {post.date}
                          </time>
                        </div>
                        <div className="relative">
                          <h3 className="mt-3 text-lg font-semibold leading-6 text-white group-hover:text-emerald-300 transition-colors">
                            {post.title}
                          </h3>
                          <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-300">
                            {post.description}
                          </p>
                        </div>
                        <div className="relative mt-8 flex items-center gap-x-4">
                          <img
                            src={post.author.imageUrl}
                            alt={post.author.name}
                            className="h-10 w-10 rounded-full bg-gray-100"
                          />
                          <div className="text-sm leading-6">
                            <p className="font-semibold text-gray-300">
                              {post.author.name}
                            </p>
                            <p className="text-gray-400">{post.author.role}</p>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
