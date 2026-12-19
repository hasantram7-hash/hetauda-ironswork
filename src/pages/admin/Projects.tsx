import { useState, useEffect } from "react";
import { getAllStories, type Story } from "../../lib/stories";

const icons = {
  folder: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z",
  plus: "M12 5v14M5 12h14",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
  trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  image: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z",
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

export function Projects() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStories() {
      try {
        const allStories = await getAllStories();
        // Filter for completed projects category
        const projectStories = allStories.filter(
          (s) => s.category === "Completed Projects"
        );
        setStories(projectStories);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchStories();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      // Delete from stories
      const { deleteStory } = await import("../../lib/stories");
      await deleteStory(id);
      setStories((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Failed to delete project:", error);
      alert("Failed to delete project");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-8 w-48 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <div className="h-10 w-64 bg-white/5 rounded animate-pulse" />
          </div>
          <div className="divide-y divide-white/10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Projects</h1>
          <p className="mt-1 text-white/60">Manage completed project showcases</p>
        </div>
        <button
          onClick={() => window.open("/admin/stories/create", "_blank")}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors"
        >
          <Icon name="plus" size={18} />
          Add Project
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        {stories.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Project</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden md:table-cell">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden lg:table-cell">Published</th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-white/60 pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {stories.map((story) => (
                    <tr key={story.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <a
                          href={`/admin/stories/${story.id}/edit`}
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
                        </a>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                            story.status === "published"
                              ? "bg-green-500/20 text-green-400 border-green-500/30"
                              : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                          }`}
                        >
                          {story.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell text-white/50 text-sm">
                        {story.publishedAt
                          ? story.publishedAt.toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`/admin/stories/${story.id}/edit`}
                            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                            title="Edit"
                          >
                            <Icon name="edit" size={16} />
                          </a>
                          <a
                            href={`/story/${story.slug}`}
                            target="_blank"
                            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                            title="View"
                          >
                            <Icon name="image" size={16} />
                          </a>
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
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="p-12 text-center">
            <Icon name="folder" size={48} className="mx-auto text-white/30" />
            <h3 className="mt-4 text-lg font-medium text-white">No projects yet</h3>
            <p className="mt-1 text-white/50">Create project stories to showcase your completed work.</p>
            <button
              onClick={() => window.open("/admin/stories/create", "_blank")}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors"
            >
              <Icon name="plus" size={16} />
              Add Project
            </button>
          </div>
        )}
      </div>
    </div>
  );
}