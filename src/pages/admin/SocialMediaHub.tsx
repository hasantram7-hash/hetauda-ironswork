import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

const icons = {
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-.126-.128-.556-1.233-.779-1.632C21.519 4.355 19.786 2.92 12 2.92 11.269 2.92 10.708 2.962 10.195 3.047c.24.232.651.826.893 1.35.243.524.582 1.062.895 1.35C10.709 5.08 11.27 5.122 12 5.122c1.036 0 1.584-.048 2.045-.132.462-.084.902-.275 1.281-.556.378-.28.546-.633.546-1.195 0-.909-.082-1.68-.221-2.165-.14-.485-.363-1.057-.676-1.43-.312-.37-.631-.758-.963-1.06-.331-.304-.676-.55-.895-.743C13.586 2.963 13.026 2.92 12 2.92z",
  facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  tiktok: "M15 15v-6a3 3 0 0 0-3-3h-4v12h4a3 3 0 0 0 3-3zM14 9v6M18 12v-6a3 3 0 0 0-3-3h-4v12h4a3 3 0 0 0 3-3z",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  calendar: "M8 2v4M16 2v4M3 10h18M3 14h18M3 18h18M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z",
  copy: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M8 6H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2",
  save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z",
  check: "M20 6L9 17l-5-5",
  clock: "M12 6v6l4 2",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
  image: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z",
  video: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM14 10l-6 6v-12l6 6z",
  music: "M9 18V5l12-2v13M9 9h12v2H9z",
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

const PLATFORMS = [
  {
    id: "instagram",
    name: "Instagram",
    color: "bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500",
    icon: "instagram",
    placeholder: "https://instagram.com/yourhandle",
    charLimit: 2200,
    hashtags: true,
    features: ["Feed Posts", "Stories", "Reels", "IGTV"],
  },
  {
    id: "facebook",
    name: "Facebook",
    color: "bg-blue-600",
    icon: "facebook",
    placeholder: "https://facebook.com/yourpage",
    charLimit: 63206,
    hashtags: true,
    features: ["Posts", "Stories", "Events", "Marketplace"],
  },
  {
    id: "tiktok",
    name: "TikTok",
    color: "bg-gradient-to-br from-pink-500 to-cyan-500",
    icon: "tiktok",
    placeholder: "https://tiktok.com/@yourhandle",
    charLimit: 2200,
    hashtags: true,
    features: ["Videos", "Stories", "Live", "Duets"],
  },
];

type PlatformPost = {
  id: string;
  platform: string;
  content: string;
  media: { url: string; type: "image" | "video" }[];
  status: "draft" | "scheduled" | "published";
  scheduledAt: Date | null;
  createdAt: Date;
  profileUrl: string;
};

function PlatformCard({ platform }: { platform: typeof PLATFORMS[0] }) {
  const [profileUrl, setProfileUrl] = useState("");
  const [posts, setPosts] = useState<PlatformPost[]>([]);
  const [activeTab, setActiveTab] = useState<"compose" | "calendar" | "posts">("compose");
  const [composeContent, setComposeContent] = useState("");
  const [composeMedia, setComposeMedia] = useState<{ url: string; type: "image" | "video" }[]>([]);
  const [scheduledDate, setScheduledDate] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "scheduled" | "published">("all");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`rka-social-${platform.id}`);
    if (saved) {
      const data = JSON.parse(saved);
      setProfileUrl(data.profileUrl || "");
      setPosts(data.posts || []);
    }
  }, [platform.id]);

  const saveData = () => {
    localStorage.setItem(
      `rka-social-${platform.id}`,
      JSON.stringify({ profileUrl, posts })
    );
  };

  const handleSaveDraft = () => {
    if (!composeContent.trim() && composeMedia.length === 0) return;
    const newPost: PlatformPost = {
      id: `post-${Date.now()}`,
      platform: platform.id,
      content: composeContent,
      media: composeMedia,
      status: "draft",
      scheduledAt: null,
      createdAt: new Date(),
      profileUrl,
    };
    setPosts((prev) => [newPost, ...prev]);
    setComposeContent("");
    setComposeMedia([]);
    setScheduledDate("");
    saveData();
  };

  const handleSchedule = () => {
    if (!composeContent.trim() && composeMedia.length === 0) return;
    if (!scheduledDate) return;
    const newPost: PlatformPost = {
      id: `post-${Date.now()}`,
      platform: platform.id,
      content: composeContent,
      media: composeMedia,
      status: "scheduled",
      scheduledAt: new Date(scheduledDate),
      createdAt: new Date(),
      profileUrl,
    };
    setPosts((prev) => [newPost, ...prev]);
    setComposeContent("");
    setComposeMedia([]);
    setScheduledDate("");
    saveData();
  };

  const handlePublish = () => {
    if (!composeContent.trim() && composeMedia.length === 0) return;
    const newPost: PlatformPost = {
      id: `post-${Date.now()}`,
      platform: platform.id,
      content: composeContent,
      media: composeMedia,
      status: "published",
      scheduledAt: null,
      createdAt: new Date(),
      profileUrl,
    };
    setPosts((prev) => [newPost, ...prev]);
    setComposeContent("");
    setComposeMedia([]);
    saveData();
  };

  const handleDeletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    saveData();
  };

  const filteredPosts = posts.filter((p) => {
    if (statusFilter === "all") return true;
    return p.status === statusFilter;
  });

  const charCount = composeContent.length;
  const charLimit = platform.charLimit;

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden flex flex-col h-[700px]">
      {/* Platform Header */}
      <div className={`p-4 ${platform.color} border-b border-white/10`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Icon name={platform.icon} size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">{platform.name}</h3>
              <p className="text-white/70 text-sm">Content Management</p>
            </div>
          </div>
          <input
            type="url"
            value={profileUrl}
            onChange={(e) => {
              setProfileUrl(e.target.value);
              saveData();
            }}
            placeholder={platform.placeholder}
            className="w-64 px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 bg-white/5">
        {[
          { id: "compose", label: "Compose", icon: "save" },
          { id: "calendar", label: "Calendar", icon: "calendar" },
          { id: "posts", label: "Posts", icon: "eye" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "text-copper border-b-2 border-copper bg-white/10"
                : "text-white/50 hover:text-white hover:bg-white/10"
            }`}
          >
            <Icon name={tab.icon} size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Compose Tab */}
        {activeTab === "compose" && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <label className="block text-sm font-medium text-white/80 mb-2">
                Post Content
              </label>
              <textarea
                value={composeContent}
                onChange={(e) => setComposeContent(e.target.value)}
                placeholder={`What's happening on ${platform.name}?`}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all resize-none"
                maxLength={charLimit}
              />
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-4 text-sm text-white/50">
                  <span>{charCount}/{charLimit}</span>
                  {platform.hashtags && (
                    <span className="text-copper/70">#hashtags supported</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Icon name="image" size={18} className="text-white/60" />
                    <input
                      type="file"
                      accept="image/*,video/*"
                      multiple
                      onChange={(e) => {
                        Array.from(e.target.files || []).forEach((file) => {
                          const url = URL.createObjectURL(file);
                          const type = file.type.startsWith("video/") ? "video" : "image";
                          setComposeMedia((prev) => [...prev, { url, type }]);
                        });
                      }}
                      className="hidden"
                    />
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Icon name="video" size={18} className="text-white/60" />
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setComposeMedia((prev) => [...prev, { url, type: "video" }]);
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {composeMedia.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {composeMedia.map((media, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-white/5">
                    {media.type === "image" ? (
                      <img src={media.url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <video src={media.url} className="w-full h-full object-cover" muted />
                    )}
                    <button
                      onClick={() => setComposeMedia((prev) => prev.filter((_, i) => i !== index))}
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/50 text-white hover:bg-red-500"
                    >
                      <Icon name="check" size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={handleSaveDraft}
                disabled={!composeContent.trim() && composeMedia.length === 0}
                className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white bg-white/5 border border-white/10 rounded-lg transition-colors disabled:opacity-50"
              >
                <Icon name="save" size={14} className="mr-1" />
                Save Draft
              </button>
              <button
                onClick={handleSchedule}
                disabled={!composeContent.trim() && composeMedia.length === 0 || !scheduledDate}
                className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white bg-white/5 border border-white/10 rounded-lg transition-colors disabled:opacity-50"
              >
                <Icon name="clock" size={14} className="mr-1" />
                Schedule
              </button>
              {scheduledDate && (
                <input
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="px-3 py-2 text-sm bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-copper/50"
                />
              )}
              <button
                onClick={handlePublish}
                disabled={!composeContent.trim() && composeMedia.length === 0}
                className="px-4 py-2 text-sm font-medium text-foundry bg-copper hover:bg-copper/90 rounded-lg transition-colors disabled:opacity-50"
              >
                <Icon name="save" size={14} className="mr-1" />
                Publish Now
              </button>
            </div>
          </div>
        )}

        {/* Calendar Tab */}
        {activeTab === "calendar" && (
          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <h4 className="font-medium text-white mb-4">Content Calendar</h4>
              <div className="grid grid-cols-7 gap-1 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-xs text-white/50 py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 min-h-[200px]">
                {/* Calendar days would be generated here */}
                {Array.from({ length: 35 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square border border-white/10 rounded-lg bg-white/5 relative"
                  >
                    <span className="text-sm text-white/40 p-1">{i + 1}</span>
                    <div className="absolute bottom-1 left-1 right-1 h-2 bg-copper/20 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Posts Tab */}
        {activeTab === "posts" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-white">All Posts</h4>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-copper/50 text-sm"
              >
                <option value="all">All</option>
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
              </select>
            </div>
            {filteredPosts.length > 0 ? (
              <div className="space-y-3">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white/5 border border-white/10 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              post.status === "published"
                                ? "bg-green-500/20 text-green-400"
                                : post.status === "scheduled"
                                ? "bg-blue-500/20 text-blue-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {post.status}
                          </span>
                          <span className="text-xs text-white/40">
                            {post.createdAt.toLocaleDateString()}
                          </span>
                          {post.scheduledAt && (
                            <span className="text-xs text-blue-400">
                              → {post.scheduledAt.toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        <p className="text-white/80 line-clamp-2">{post.content}</p>
                        {post.media.length > 0 && (
                          <div className="mt-2 flex gap-2">
                            {post.media.slice(0, 4).map((media, i) => (
                              <div key={i} className="w-12 h-12 rounded-lg overflow-hidden bg-white/5">
                                {media.type === "image" ? (
                                  <img src={media.url} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <video src={media.url} className="w-full h-full object-cover" muted />
                                )}
                              </div>
                            ))}
                            {post.media.length > 4 && (
                              <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                                <span className="text-xs text-white/50">+{post.media.length - 4}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 rounded-lg text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
                      >
                        <Icon name="check" size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-white/40">
                <Icon name="eye" size={48} className="mx-auto mb-4 text-white/30" />
                <p>No {statusFilter === "all" ? "" : statusFilter} posts yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function SocialMediaHub() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Social Media Hub</h1>
        <p className="mt-1 text-white/60">
          Manage content for all your social platforms from one dashboard
        </p>
      </div>

      {/* Platform Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PLATFORMS.map((platform) => (
          <PlatformCard key={platform.id} platform={platform} />
        ))}
      </div>

      {/* Quick Links */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Platform Links</h3>
        <div className="flex flex-wrap gap-3">
          {PLATFORMS.map((platform) => (
            <a
              key={platform.id}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                platform.color
              } text-white`}
            >
              <Icon name={platform.icon} size={16} />
              Open {platform.name}
            </a>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <Icon name="alert" size={20} className="text-yellow-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-300">Important Notice</h4>
            <p className="mt-1 text-yellow-200/90 text-sm">
              This is a content preparation interface. It does <strong>not</strong> connect to official
              social media APIs for automatic publishing. You must manually copy content and post to
              each platform. Profile URLs and post content are stored locally in your browser.
            </p>
            <ul className="mt-3 list-disc list-inside text-yellow-200/80 text-sm space-y-1">
              <li>No passwords or API tokens are stored</li>
              <li>Content persists in localStorage between sessions</li>
              <li>Use "Copy" buttons to transfer content to each platform</li>
              <li>Schedule dates are for your reference only</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}