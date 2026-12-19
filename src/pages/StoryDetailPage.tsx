import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { container, pad, DetailHero, Kicker } from "../components/shared";
import { getStoryBySlug, getPublishedStories, type Story } from "../lib/stories";
import { formatDate } from "../lib/stories";

const icons = {
  arrowLeft: "M19 12H5M12 19l-7-7 7-7",
  calendar: "M8 2v4M16 2v4M3 10h18M3 14h18M3 18h18M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7a2 2 0 0 1 0 4h.01M7 7H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3",
  share: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v10",
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.126-.128-.556-1.233-.779-1.632C21.519 4.355 19.786 2.92 12 2.92 11.269 2.92 10.708 2.962 10.195 3.047c.24.232.651.826.893 1.35.243.524.582 1.062.895 1.35C10.709 5.08 11.27 5.122 12 5.122c1.036 0 1.584-.048 2.045-.132.462-.084.902-.275 1.281-.556.378-.28.546-.633.546-1.195 0-.909-.082-1.68-.221-2.165-.14-.485-.363-1.057-.676-1.43-.312-.37-.631-.758-.963-1.06-.331-.304-.676-.55-.895-.743C13.586 2.963 13.026 2.92 12 2.92z",
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  copy: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M8 6H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2",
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

export function StoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [relatedStories, setRelatedStories] = useState<Story[]>([]);

  useEffect(() => {
    async function fetchStory() {
      if (!slug) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      try {
        const foundStory = await getStoryBySlug(slug);
        if (foundStory && foundStory.status === "published") {
          setStory(foundStory);
          // Fetch related stories (same category, excluding current)
          const allPublished = await getPublishedStories(10);
          const related = allPublished
            .filter((s) => s.category === foundStory.category && s.id !== foundStory.id)
            .slice(0, 3);
          setRelatedStories(related);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error("Failed to fetch story:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    fetchStory();
  }, [slug]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!");
  };

  const shareOn = (platform: "instagram" | "facebook") => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${story?.title} - ${story?.description}`);
    const shareUrls = {
      instagram: `https://www.instagram.com/`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
    };
    window.open(shareUrls[platform], "_blank", "width=600,height=400");
  };

  if (loading) {
    return (
      <section className={`${container} ${pad} scroll-mt-17`}>
        <DetailHero
          label="Story"
          title="Loading..."
          copy=""
          image="workshop"
        />
        <div className="max-w-3xl mx-auto space-y-6 animate-pulse">
          <div className="aspect-[16/9] bg-graphite rounded-[3px]" />
          <div className="h-6 w-1/3 bg-graphite rounded" />
          <div className="h-8 w-3/4 bg-graphite rounded" />
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-6 w-full bg-graphite rounded" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (notFound || !story) {
    return (
      <section className={`${container} ${pad} scroll-mt-17 min-h-[60vh] flex items-center justify-center`}>
        <div className="text-center">
          <Icon name="tag" size={64} className="mx-auto text-oxide/30" />
          <h1 className="mt-4 text-3xl font-bold">Story Not Found</h1>
          <p className="mt-2 text-[#4d5050] max-w-md mx-auto">
            This story doesn't exist or hasn't been published yet.
          </p>
          <Link to="/stories" className="mt-6 inline-flex items-center gap-2 bg-copper text-foundry font-semibold rounded-[3px] px-5 py-3 hover:bg-[#dd875c] transition-colors">
            <Icon name="arrowLeft" size={17} />
            Back to Stories
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <DetailHero
        label={story.category}
        title={story.title}
        copy={story.description}
        image={story.coverImageUrl ? "workshop" : "workshop"}
      />

      <section className={`${container} ${pad} scroll-mt-17`}>
        <div className="max-w-3xl mx-auto">
          {/* Story Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b border-line">
            <span className="px-3 py-1 bg-oxide/10 text-oxide text-sm font-semibold rounded">
              {story.category}
            </span>
            <time className="text-[#4d5050] text-sm">{formatDate(story.publishedAt || story.createdAt)}</time>
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <button
                onClick={() => shareOnFacebook(story)}
                className="p-2 rounded-lg bg-white/5 border border-line hover:bg-white/10 hover:border-copper/30 transition-colors"
                title="Share on Facebook"
              >
                <Icon name="facebook" size={18} />
              </button>
              <button
                onClick={copyLink}
                className="p-2 rounded-lg bg-white/5 border border-line hover:bg-white/10 hover:border-copper/30 transition-colors"
                title="Copy Link"
              >
                <Icon name="copy" size={18} />
              </button>
            </div>
          </div>

          {/* Story Content */}
          <div className="prose prose-foundry max-w-none">
            {story.coverImageUrl && (
              <figure className="mb-8">
                <img
                  src={story.coverImageUrl}
                  alt={story.title}
                  className="w-full aspect-[16/9] object-cover rounded-[3px]"
                />
              </figure>
            )}

            <div className="whitespace-pre-wrap leading-8 text-[#4d5050] text-base">
              {story.content}
            </div>

            {/* Additional Images */}
            {story.additionalImages && story.additionalImages.length > 0 && (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {story.additionalImages.map((img, index) => (
                  <figure key={index} className="rounded-[3px] overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.caption || `${story.title} - Image ${index + 1}`}
                      className="w-full aspect-[4/3] object-cover"
                      loading="lazy"
                    />
                    {img.caption && (
                      <figcaption className="mt-2 text-sm text-[#4d5050] text-center">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-line">
            <h3 className="text-lg font-semibold mb-4">Share this story</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={shareOnFacebook}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Icon name="facebook" size={18} />
                Share on Facebook
              </button>
              <button
                onClick={copyLink}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-line text-white/80 rounded-lg hover:bg-white/10 hover:border-copper/30 transition-colors"
              >
                <Icon name="copy" size={18} />
                Copy Link
              </button>
            </div>
          </div>

          {/* Related Stories */}
          {relatedStories.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Related Stories</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedStories.map((related) => (
                  <Link
                    key={related.id}
                    to={`/story/${related.slug}`}
                    className="bg-white border border-line rounded-[3px] overflow-hidden hover:border-copper/30 transition-colors"
                  >
                    {related.coverImageUrl && (
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={related.coverImageUrl}
                          alt=""
                          className="w-full h-full object-cover hover:scale-[1.025] transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-oxide">
                        <span className="px-2 py-0.5 bg-oxide/10 rounded">{related.category}</span>
                        <time className="text-[#4d5050]">{formatDate(related.publishedAt || related.createdAt)}</time>
                      </div>
                      <h3 className="text-xl font-bold text-foundry hover:text-copper transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                      <p className="text-sm leading-6 text-[#4d5050] line-clamp-2">{related.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back Link */}
          <div className="mt-12 pt-8 border-t border-line">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 text-copper hover:underline font-semibold"
            >
              <Icon name="arrowLeft" size={17} />
              Back to All Stories
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function shareOnFacebook(story: Story) {
  if (typeof window !== "undefined") {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`${story.title} - ${story.description}`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, "_blank", "width=600,height=400");
  }
}