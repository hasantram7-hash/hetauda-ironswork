import { useState, useEffect } from "react";
import { uploadStoryImage, validateImageFile } from "../../lib/storage";

const icons = {
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  image: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  copy: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M8 6H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z",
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

type MediaItem = {
  id: string;
  url: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
  usedIn: string[];
};

export function MediaLibrary() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("rka-media-library");
    if (saved) {
      const data = JSON.parse(saved);
      setMedia(data.map((m: MediaItem) => ({ ...m, uploadedAt: new Date(m.uploadedAt) })));
    }
  }, []);

  const saveMedia = () => {
    localStorage.setItem("rka-media-library", JSON.stringify(media));
  };

  const handleUpload = async (files: FileList) => {
    setUploading(true);
    const newItems: MediaItem[] = [];

    for (const file of Array.from(files)) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        alert(validation.error);
        continue;
      }

      try {
        const result = await uploadStoryImage(file, `media-${Date.now()}`, "additional");
        const newItem: MediaItem = {
          id: `media-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          url: result.url,
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date(),
          usedIn: [],
        };
        newItems.push(newItem);
      } catch (error) {
        console.error("Upload failed:", error);
        alert(`Failed to upload ${file.name}`);
      }
    }

    setMedia((prev) => [...newItems, ...prev]);
    setUploading(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this image?")) return;
    setMedia((prev) => prev.filter((m) => m.id !== id));
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    alert("URL copied to clipboard!");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const filteredMedia = media.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-8 w-48 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="aspect-square bg-white/5 border border-white/10 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Media Library</h1>
          <p className="mt-1 text-white/60">Manage all your uploaded images and assets</p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors cursor-pointer">
          <Icon name="upload" size={18} />
          Upload Images
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => e.target.files && handleUpload(e.target.files)}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>

      {/* Search & View Controls */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Icon name="search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search media..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-copper/20 text-copper" : "text-white/50 hover:text-white hover:bg-white/10"}`}
              title="Grid view"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-copper/20 text-copper" : "text-white/50 hover:text-white hover:bg-white/10"}`}
              title="List view"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Media Grid/List */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        {filteredMedia.length > 0 ? (
          viewMode === "grid" ? (
            <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredMedia.map((item) => (
                <div
                  key={item.id}
                  className="relative group aspect-square rounded-lg overflow-hidden bg-white/5 border border-white/10 hover:border-copper/30 transition-colors"
                  onClick={() => setSelectedMedia(item)}
                >
                  <img
                    src={item.url}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyUrl(item.url);
                      }}
                      className="p-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-colors"
                      title="Copy URL"
                    >
                      <Icon name="copy" size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                      className="p-2 bg-red-500/20 rounded-lg text-red-400 hover:bg-red-500/30 transition-colors"
                      title="Delete"
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-xs text-white truncate">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Preview</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden md:table-cell">Size</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden lg:table-cell">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/60 hidden lg:table-cell">Uploaded</th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-white/60 pr-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredMedia.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <img
                          src={item.url}
                          alt={item.name}
                          className="h-12 w-12 object-cover rounded-lg"
                          loading="lazy"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-white truncate max-w-xs">{item.name}</p>
                        <p className="text-xs text-white/40">{item.usedIn.length > 0 ? `Used in: ${item.usedIn.join(", ")}` : "Not used"}</p>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell text-white/60 text-sm">{formatSize(item.size)}</td>
                      <td className="px-6 py-4 hidden lg:table-cell text-white/60 text-sm">{item.type}</td>
                      <td className="px-6 py-4 hidden lg:table-cell text-white/60 text-sm">{item.uploadedAt.toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => copyUrl(item.url)}
                            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                            title="Copy URL"
                          >
                            <Icon name="copy" size={16} />
                          </button>
                          <button
                            onClick={() => setSelectedMedia(item)}
                            className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                            title="View"
                          >
                            <Icon name="eye" size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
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
          )
        ) : (
          <div className="p-12 text-center">
            <Icon name="image" size={48} className="mx-auto text-white/30" />
            <h3 className="mt-4 text-lg font-medium text-white">
              {searchQuery ? "No images match your search" : "No images uploaded yet"}
            </h3>
            <p className="mt-1 text-white/50">
              {searchQuery ? "Try a different search term" : "Upload your first image to get started"}
            </p>
            {!searchQuery && (
              <label className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors cursor-pointer">
                <Icon name="upload" size={16} />
                Upload Images
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => e.target.files && handleUpload(e.target.files)}
                  className="hidden"
                />
              </label>
            )}
          </div>
        )}

        {/* Image Modal */}
        {selectedMedia && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedMedia(null)}
          >
            <div className="relative max-w-4xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              >
                <Icon name="check" size={20} />
              </button>
              <img
                src={selectedMedia.url}
                alt={selectedMedia.name}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-lg">
                <h4 className="font-medium text-white">{selectedMedia.name}</h4>
                <div className="mt-2 flex flex-wrap gap-4 text-sm text-white/60">
                  <span>Size: {formatSize(selectedMedia.size)}</span>
                  <span>Type: {selectedMedia.type}</span>
                  <span>Uploaded: {selectedMedia.uploadedAt.toLocaleDateString()}</span>
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => copyUrl(selectedMedia.url)}
                    className="px-4 py-2 bg-copper text-foundry font-medium rounded-lg hover:bg-copper/90 transition-colors"
                  >
                    <Icon name="copy" size={16} className="mr-1" />
                    Copy URL
                  </button>
                  <button
                    onClick={() => {
                      handleDelete(selectedMedia.id);
                      setSelectedMedia(null);
                    }}
                    className="px-4 py-2 bg-red-500/20 text-red-400 font-medium rounded-lg hover:bg-red-500/30 transition-colors"
                  >
                    <Icon name="trash" size={16} className="mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}