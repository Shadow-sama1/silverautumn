import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { newsSeed } from "@/data/site";
import { useBrowserJson } from "@/lib/use-browser-json";

export const Route = createFileRoute("/news/$slug")({
  head: () => ({ meta: [{ title: "SACT News & Events" }] }),
  component: NewsStory,
});
function NewsStory() {
  const { slug } = Route.useParams();
  const [activities] = useBrowserJson<
    Array<{
      title: string;
      category: string;
      date: string;
      description: string;
      image?: string;
    }>
  >("sact-activities", []);
  const story = [...activities, ...newsSeed].find(
    (item) =>
      item.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") === slug,
  );
  const title = story?.title || decodeURIComponent(slug).replace(/-/g, " ");
  return (
    <article className="story-page">
      <Link to="/news" className="text-link">
        <ArrowLeft size={15} /> Back to all stories
      </Link>
      <span className="eyebrow">
        {story?.category || "SACT COMMUNITY"} · {story?.date || "2026"}
      </span>
      <h1>{title}</h1>
      <p className="story-lead">
        {story?.description ||
          "The people and ideas shaping life at Silver-Autumn College of Technology."}
      </p>
      <img
        src={
          story?.image ||
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85"
        }
        alt="Students gathered on the Silver-Autumn campus"
      />
      <p>
        At Silver-Autumn, every story begins with people willing to ask a better
        question. This moment on campus reflects the generous spirit of our
        community: open-minded, practical and ready to make a positive
        difference.
      </p>
      <p>
        We are proud of the students, staff and partners who bring our mission
        to life every day. Their commitment reminds us that meaningful progress
        is something we create together.
      </p>
    </article>
  );
}
