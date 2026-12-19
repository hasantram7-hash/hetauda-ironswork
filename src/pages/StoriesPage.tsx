import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { container, pad, Heading, DetailHero } from "../components/shared";
import { getPublishedStories, type Story } from "../lib/stories";
import { formatDate } from "../lib/stories";

const icons = {
  arrowRight: "M5 12h14M12 5l7 7-7 7",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7a2 2 0 0 1 0 4h.01M7 7H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3",
};

function Icon({ name, size = 20, className = "" }: { name: keyof typeof icons; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={icons[name]} />
    </svg>
  );
}

const categories = [
  "Daily Business Update",
  "New Products",
  "Completed Projects",
  "Workshop Activities",
  "Welding & Fabrication",
  "Business Announcements",
  "Offers and News",
] as Story["category"][];

export function StoriesPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Story["category"] | "all">("all");

  useEffect(() => {
    async function fetchStories() {
      try {
        const published = await getPublishedStories(50);
        setStories(published);
      } catch (error) {
        console.error("Failed to fetch stories:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStories();
  }, []);

  const filteredStories = filter === "all"
    ? stories
    : stories.filter((s) => s.category === filter);

  if (loading) {
    return (
      <section className={`${container} ${pad} scroll-mt-17`}>
        <Heading tag="Stories & Updates" title="Latest News & Updates" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <article key={i} className="bg-white border border-line rounded-[3px] overflow-hidden animate-pulse">
              <div className="aspect-[16/9] bg-graphite" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-1/3 bg-graphite rounded" />
                <div className="h-6 w-3/4 bg-graphite rounded" />
                <div className="h-4 w-full bg-graphite rounded" />
                <div className="h-4 w-2/3 bg-graphite rounded" />
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <>
      <DetailHero
        label="Stories & Updates"
        title="Latest News & Updates"
        copy="Stay informed about our latest projects, workshop activities, and business announcements."
        image="workshop"
      />

      <section className={`${container} ${pad} scroll-mt-17`}>
        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter stories by category">
          <button
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-[3px] text-sm font-semibold transition-colors ${
              filter === "all"
                ? "bg-foundry text-white"
                : "bg-white border border-line hover:border-foundry"
            }`}
          >
            All Updates
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-[3px] text-sm font-semibold transition-colors ${
                filter === cat
                  ? "bg-foundry text-white"
                  : "bg-white border border-line hover:border-foundry"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStories.length > 0 ? (
            filteredStories.map((story) => (
              <article
                key={story.id}
                className="bg-white border border-line rounded-[3px] overflow-hidden hover:border-copper/30 transition-colors"
              >
                {story.coverImageUrl && (
                  <Link
                    to={`/story/${story.slug}`}
                    className="block aspect-[16/9] overflow-hidden"
                  >
                    <img
                      src={story.coverImageUrl}
                      alt=""
                      className="w-full h-full object-cover hover:scale-[1.025] transition-transform duration-500"
                      loading="lazy"
                    />
                  </Link>
                )}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-oxide">
                    <span className="px-2 py-0.5 bg-oxide/10 rounded">{story.category}</span>
                    <time className="text-[#4d5050]">{formatDate(story.publishedAt || story.createdAt)}</time>
                  </div>
                  <Link to={`/story/${story.slug}`} className="block">
                    <h3 className="text-xl font-bold text-foundry hover:text-copper transition-colors line-clamp-2">
                      {story.title}
                    </h3>
                  </Link>
                  <p className="text-sm leading-6 text-[#4d5050] line-clamp-3">{story.excerpt}</p>
                  <Link
                    to={`/story/${story.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper hover:underline"
                  >
                    Read More <Icon name="arrowRight" size={14} />
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <Icon name="tag" size={48} className="mx-auto text-oxide/30" />
              <h3 className="mt-4 text-xl font-bold">No stories found</h3>
              <p className="mt-2 text-[#4d5050]">
                {filter === "all"
                  ? "Check back soon for updates from our workshop."
                  : `No stories in "${filter}" category.`}
              </p>
              {filter !== "all" && (
                <button
                  onClick={() => setFilter("all")}
                  className="mt-4 text-copper hover:underline font-semibold"
                >
                  Show all categories
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}