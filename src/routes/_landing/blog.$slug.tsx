import { createFileRoute } from "@tanstack/react-router";
import BlogPost from "@components/Landing/BlogPost";

export const Route = createFileRoute("/_landing/blog/$slug")({
  component: function BlogPostRoute() {
    const { slug } = Route.useParams();
    return <BlogPost slug={slug} />;
  },
});
