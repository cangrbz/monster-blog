import type { Story } from "../content/types";
import { hrefForStory } from "../lib/data";
import { Link } from "../lib/router";
import { Tag } from "./ui";

export function StoryRow({ story }: { story: Story }) {
  const href = hrefForStory(story);
  return (
    <article className="story-row">
      <Link href={href} className="story-image">
        <img src={story.image} alt="" />
      </Link>
      <div>
        <Tag>{story.category}</Tag>
        <h3>
          <Link href={href}>{story.title}</Link>
        </h3>
        <p className="meta">
          {story.date} · {story.readTime ?? "5 dk okuma"}
        </p>
        {story.excerpt && <p className="excerpt">{story.excerpt}</p>}
      </div>
    </article>
  );
}
