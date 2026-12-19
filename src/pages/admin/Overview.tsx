import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllStories } from "../../lib/stories";
import type { Story } from "../../lib/stories";

const icons = {
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
  check: "M20 6L9 17l-5-5",
  clock: "M12 6v6l4 2",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z",
  plus: "M12 5v14M5 12h14",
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

function StatCard({
  title,
  value,
  icon,
  color,
  trend,
  href,
}: {
  title: string;
  value: string | number;
  icon: keyof typeof icons;
  color: string;
  trend?: string;
  href?: string;
}) {
  return (
    <Link
      to={href || "#"}
      className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:border-copper/30 hover:bg-white/10 transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-white/60">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
          {trend && <p className="mt-1 text-sm text-copper">{trend}</p>}
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon name={icon} size={24} className="text-white" />
        </div>
      </div>
    </Link>
  );
}

function RecentStoryRow({ story }: { story: Story }) {
  const statusColors = {
    published: "bg-green-500/20 text-green-400 border-green-500/30",
    draft: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    scheduled: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  };

  return (
    <Link
      to={`/admin/stories/${story.id}/edit`}
      className="group flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-copper/30 hover:bg-white/10 transition-all duration-300"
    >
      {story.coverImageUrl && (
        <img
          src={story.coverImageUrl}
          alt=""
          className="h-16 w-16 object-cover rounded-lg shrink-0"
          loading="lazy"
        />
      )}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-white truncate group-hover:text-copper transition-colors">
          {story.title}
        </h4>
        <p className="mt-1 text-sm text-white/50 truncate">{story.excerpt}</p>
        <div className="mt-2 flex items-center gap-3 text-xs text-white/40">
          <span className="flex items-center gap-1">
            <Icon name="file" size={12} />
            {story.category}
          </span>
          <span className="flex items-center gap-1">
            <Icon name="eye" size={12} />
            Published
          </span>
        </div>
      </div>
      <span
        className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[story.status]}`}
      >
        {story.status}
      </span>
    </Link>
  );
}

export function Overview() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0,
    scheduled: 0,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const allStories = await getAllStories();
        setStories(allStories);
        setStats({
          total: allStories.length,
          published: allStories.filter((s) => s.status === "published").length,
          drafts: allStories.filter((s) => s.status === "draft").length,
          scheduled: allStories.filter((s) => s.status === "scheduled").length,
        });
      } catch (error) {
        console.error("Failed to fetch stories:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const recentStories = stories.slice(0, 5);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 animate-pulse">
              <div className="h-4 w-1/3 bg-white/10 rounded mb-4" />
              <div className="h-8 w-1/2 bg-white/10 rounded" />
            </div>
          ))}
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Stories</h2>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-white/5 rounded-lg animate-pulse" />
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
          <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
          <p className="mt-1 text-white/60">Welcome back! Here's what's happening with your stories.</p>
        </div>
        <Link
          to="/admin/stories/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors"
        >
          <Icon name="plus" size={18} />
          Create Story
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Stories"
          value={stats.total}
          icon="file"
          color="bg-blue-500/20"
          href="/admin/stories"
        />
        <StatCard
          title="Published"
          value={stats.published}
          icon="check"
          color="bg-green-500/20"
          href="/admin/stories?status=published"
        />
        <StatCard
          title="Drafts"
          value={stats.drafts}
          icon="file"
          color="bg-yellow-500/20"
          href="/admin/stories?status=draft"
        />
        <StatCard
          title="Scheduled"
          value={stats.scheduled}
          icon="clock"
          color="bg-blue-500/20"
          href="/admin/stories?status=scheduled"
        />
      </div>

      {/* Recent Stories */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white">Recent Stories</h2>
          <Link
            to="/admin/stories"
            className="text-sm font-medium text-copper hover:text-copper/80 transition-colors"
          >
            View all
          </Link>
        </div>
        <div className="divide-y divide-white/10">
          {recentStories.length > 0 ? (
            recentStories.map((story) => <RecentStoryRow key={story.id} story={story} />)
          ) : (
            <div className="p-12 text-center">
              <Icon name="file" size={48} className="mx-auto text-white/30" />
              <h3 className="mt-4 text-lg font-medium text-white">No stories yet</h3>
              <p className="mt-1 text-white/50">Create your first story to get started.</p>
              <Link
                to="/admin/stories/create"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors"
              >
                <Icon name="plus" size={16} />
                Create Story
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/admin/stories/create"
          className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-copper/30 hover:bg-white/10 transition-all duration-300 text-center"
        >
          <div className="p-3 rounded-xl bg-copper/20 text-copper mx-auto w-fit mb-4">
            <Icon name="plus" size={24} />
          </div>
          <h3 className="font-semibold text-white">Create Story</h3>
          <p className="mt-1 text-sm text-white/50">Write and publish a new business update</p>
        </Link>
        <Link
          to="/admin/media"
          className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-copper/30 hover:bg-white/10 transition-all duration-300 text-center"
        >
          <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400 mx-auto w-fit mb-4">
            <Icon name="image" size={24} />
          </div>
          <h3 className="font-semibold text-white">Media Library</h3>
          <p className="mt-1 text-sm text-white/50">Manage uploaded images and assets</p>
        </Link>
        <Link
          to="/admin/social"
          className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-copper/30 hover:bg-white/10 transition-all duration-300 text-center"
        >
          <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 mx-auto w-fit mb-4">
            <Icon name="share" size={24} />
          </div>
          <h3 className="font-semibold text-white">Social Media Hub</h3>
          <p className="mt-1 text-sm text-white/50">Prepare content for Instagram, Facebook, TikTok</p>
        </Link>
      </div>
    </div>
  );
}