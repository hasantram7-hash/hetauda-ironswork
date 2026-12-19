import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getAllStories, deleteStory, type Story, type StoryCategory } from "../../lib/stories";
import { formatRelativeTime } from "../../lib/stories";

const icons = {
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  plus: "M12 5v14M5 12h14",
  filter: "M3 3h18v18H3zM7 7h10M7 11h10M7 15h10",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
  trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z",
  chevronDown: "M6 9l6 6 6-6",
};

function Icon({ name, size = 18, className = "" }: { name: keyof typeof icons; size?: number; className?: string }) {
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

const CATEGORIES: StoryCategory[] = [
  "Daily Business Update",
  "New Products",
  "Completed Projects",
  "Workshop Activities",
  "Welding & Fabrication",
  "Business Announcements",
  "Offers and News",
];

const STATUS_OPTIONS = ["all", "published", "draft", "scheduled"] as const;

export function StoriesList() {
  const [stories, setStories] = useState<Story[]>([]);
  const [filteredStories, setFilteredStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<typeof STATUS_OPTIONS[number]>("all");
  const [categoryFilter, setCategoryFilter] = useState<StoryCategory | "all">("all");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    async function fetchStories() {
      try {
        const allStories = await getAllStories();
        setStories(allStories);
      } catch (error) {
        console.error("Failed to fetch stories:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStories();
  }, []);

  useEffect(() => {
    let result = stories;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.excerpt.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((s) => s.status === statusFilter);
    }

    if (categoryFilter !== "all") {
      result = result.filter((s) => s.category === categoryFilter);
    }

    setFilteredStories(result);
  }, [stories, searchQuery, statusFilter, categoryFilter]);

  const handleDelete = async (id: string) => {
    try {
      await deleteStory(id);
      setStories((prev) => prev.filter((s) => s.id !== id));
      setShowDeleteConfirm(null);
    } catch (error) {
      console.error("Failed to delete story:", error);
      alert("Failed to delete story. Please try again.");
    }
  };

  const statusColors = {
    published: "bg-green-500/20 text-green-400 border-green-500/30",
    draft: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    scheduled: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-8 w-48 bg-white/5 rounded animate-pulse" />
          <div className="h-10 w-32 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <div className="h-10 w-64 bg-white/5 rounded animate-pulse" />
          </div>
          <div className="divide-y divide-white/10">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-20 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Stories</h1>
          <p className="mt-1 text-white/60">Manage your business stories and updates</p>
        </div>
        <Link
          to="/admin/stories/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors"
        >
          <Icon name="plus" size={18} />
          Create Story
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Icon name="search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-8"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundPosition: "right 0.5rem center",
              }}
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as StoryCategory | "all")}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-8 min-w-[200px]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundPosition: "right 0.5rem center",
              }}
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stories Table */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Story</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden md:table-cell">Category</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden lg:table-cell">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden lg:table-cell">Updated</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-white/60 pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredStories.length > 0 ? (
                filteredStories.map((story) => (
                  <tr key={story.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <Link
                        to={`/admin/stories/${story.id}/edit`}
                        className="flex items-center gap-3 group"
                      >
                        {story.coverImageUrl && (
                          <img
                            src={story.coverImageUrl}
                            alt=""
                            className="h-12 w-12 object-cover rounded-lg shrink-0 group-hover:scale-105 transition-transform"
                            loading="lazy"
                          />
                        )}
                        <div className="min-w-0">
                          <h4 className="font-medium text-white truncate group-hover:text-copper transition-colors">
                            {story.title}
                          </h4>
                          <p className="text-sm text-white/50 truncate">{story.excerpt}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="px-2 py-1 text-xs font-medium bg-white/10 rounded-full text-white/70">
                        {story.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[story.status]}`}
                      >
                        {story.status.charAt(0).toUpperCase() + story.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell text-white/50 text-sm">
                      {story.updatedAt
                        ? formatRelativeTime(story.updatedAt)
                        : "—"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/stories/${story.id}/edit`}
                          className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                          title="Edit"
                        >
                          <Icon name="edit" size={16} />
                        </Link>
                        <Link
                          to={`/story/${story.slug}`}
                          target="_blank"
                          className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                          title="View"
                        >
                          <Icon name="eye" size={16} />
                        </Link>
                        <button
                          onClick={() => setShowDeleteConfirm(story.id)}
                          className="p-2 rounded-lg text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          title="Delete"
                        >
                          <Icon name="trash" size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <Icon name="file" size={48} className="mx-auto text-white/30" />
                    <h3 className="mt-4 text-lg font-medium text-white">
                      {searchQuery || statusFilter !== "all" || categoryFilter !== "all"
                        ? "No stories match your filters"
                        : "No stories yet"}
                    </h3>
                    <p className="mt-1 text-white/50">
                      {searchQuery || statusFilter !== "all" || categoryFilter !== "all"
                        ? "Try adjusting your search or filters"
                        : "Create your first story to get started."}
                    </p>
                    {(searchQuery || statusFilter !== "all" || categoryFilter !== "all") && (
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setStatusFilter("all");
                          setCategoryFilter("all");
                        }}
                        className="mt-4 text-copper hover:text-copper/80 underline text-sm"
                      >
                        Clear filters
                      </button>
                    )}
                    {!searchQuery && statusFilter === "all" && categoryFilter === "all" && (
                      <Link
                        to="/admin/stories/create"
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors"
                      >
                        <Icon name="plus" size={16} />
                        Create Story
                      </Link>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination placeholder */}
        {filteredStories.length > 10 && (
          <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
            <p className="text-sm text-white/50">
              Showing {filteredStories.length} stories
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-sm text-white/50 hover:text-white bg-white/5 border border-white/10 rounded-lg disabled:opacity-50">
                Previous
              </button>
              <button className="px-3 py-1.5 text-sm text-white/50 hover:text-white bg-white/5 border border-white/10 rounded-lg disabled:opacity-50">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}