import { Link } from "@tanstack/react-router";
import { DecorativeBackground } from "../Layouts/DecorativeBackground";
import { blogPosts } from "./blogData";

export default function Blog() {
  return (
    <div className="relative isolate flex-1 pt-12">
      <DecorativeBackground grid="fine" blob="hero" />

      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our latest blog posts
            </h1>
            <p className="mt-2 text-lg leading-8 text-muted-foreground">
              Learn about all the ways Gately can help
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Link key={post.id} to="/blog/$slug" params={{ slug: post.slug }}>
                <article className="group flex flex-col items-start justify-between rounded-2xl bg-gray-500/10 p-4 transition-colors duration-300 hover:bg-gray-500/15 dark:hover:bg-gray-200/10">
                  <div className="relative w-full">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="aspect-[16/9] w-full rounded-2xl bg-surface object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                  </div>
                  <div className="max-w-xl">
                    <div className="mt-8 flex items-center gap-x-4 text-xs">
                      <time
                        dateTime={post.datetime}
                        className="text-muted-foreground"
                      >
                        {post.date}
                      </time>
                    </div>
                    <div className="relative">
                      <h3 className="mt-3 text-lg font-semibold leading-6 text-foreground transition-colors group-hover:text-accent-hover">
                        {post.title}
                      </h3>
                      <p className="mt-5 line-clamp-3 text-sm leading-6 text-secondary-foreground">
                        {post.description}
                      </p>
                    </div>
                    <div className="relative mt-8 flex items-center gap-x-4">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-white"
                      >
                        {post.author.initials}
                      </span>
                      <div className="text-sm leading-6">
                        <p className="font-semibold text-secondary-foreground">
                          {post.author.name}
                        </p>
                        <p className="text-muted-foreground">
                          {post.author.role}
                        </p>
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
  );
}
