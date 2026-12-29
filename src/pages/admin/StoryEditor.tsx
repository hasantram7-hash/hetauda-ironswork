import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { createStory, updateStory, getStoryById, type Story, type StoryCategory } from "../../lib/stories";
import { uploadStoryImage, uploadMultipleImages, deleteStoryImage, validateImageFile } from "../../lib/storage";
import { Timestamp } from "firebase/firestore";

const icons = {
  arrowLeft: "M19 12H5M12 19l-7-7 7-7",
  save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",
  publish: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z",
  image: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z",
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  check: "M20 6L9 17l-5-5",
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

const STATUS_OPTIONS = [
  { value: "draft", label: "Save as Draft" },
  { value: "published", label: "Publish Now" },
  { value: "scheduled", label: "Schedule for Later" },
] as const;

export function StoryEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = !!id;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<StoryCategory>("Daily Business Update");
  const [status, setStatus] = useState<"draft" | "published" | "scheduled">("draft");
  const [scheduledAt, setScheduledAt] = useState<Date | null>(null);
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
  const [coverImagePath, setCoverImagePath] = useState<string | null>(null);
  const [additionalImages, setAdditionalImages] = useState<{ file: File; preview: string; caption: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const additionalFileInputRef = useRef<HTMLInputElement>(null);

  // Load story if editing
  useEffect(() => {
    if (isEditing && id) {
      async function loadStory() {
        setLoading(true);
        try {
          const story = await getStoryById(id);
          if (story) {
            setTitle(story.title);
            setDescription(story.description);
            setContent(story.content);
            setCategory(story.category);
            setStatus(story.status);
            setScheduledAt(story.scheduledAt);
            setCoverImageUrl(story.coverImageUrl);
            setCoverImagePath(story.coverImagePath);
            setAdditionalImages(
              story.additionalImages.map((img) => ({
                file: new File([], img.path.split("/").pop() || "image.webp"),
                preview: img.url,
                caption: img.caption || "",
              }))
            );
          }
        } catch (error) {
          console.error("Failed to load story:", error);
          setError("Failed to load story");
        } finally {
          setLoading(false);
        }
      }
      loadStory();
    } else {
      setLoading(false);
    }
  }, [id, isEditing]);

  const handleCoverImageChange = async (file: File) => {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error || "Invalid file");
      return;
    }
    setCoverImage(file);
    setCoverImageUrl(URL.createObjectURL(file));
    setError("");
  };

  const handleAdditionalImagesChange = (files: FileList) => {
    const newImages: { file: File; preview: string; caption: string }[] = [];
    Array.from(files).forEach((file) => {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        setError(validation.error || "Invalid file");
        return;
      }
      newImages.push({
        file,
        preview: URL.createObjectURL(file),
        caption: "",
      });
    });
    setAdditionalImages((prev) => [...prev, ...newImages]);
    setError("");
  };

  const removeAdditionalImage = (index: number) => {
    setAdditionalImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeCoverImage = () => {
    setCoverImage(null);
    setCoverImageUrl(null);
    setCoverImagePath(null);
  };

  const handleSave = async (newStatus?: "draft" | "published" | "scheduled") => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    if (!description.trim()) {
      setError("Description is required");
      return;
    }
    if (!coverImage && !coverImageUrl) {
      setError("Cover image is required");
      return;
    }
    if (newStatus === "scheduled" && !scheduledAt) {
      setError("Please select a date and time for scheduling");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      let finalCoverImageUrl = coverImageUrl || "";
      let finalCoverImagePath = coverImagePath || "";
      const finalAdditionalImages = [] as { url: string; path: string; caption?: string }[];

      // Upload cover image if new
      if (coverImage && isEditing && coverImagePath) {
        // Delete old cover image
        await deleteStoryImage(coverImagePath);
      }
      if (coverImage) {
        const tempId = isEditing ? id! : `temp-${Date.now()}`;
        const result = await uploadStoryImage(coverImage, tempId, "cover");
        finalCoverImageUrl = result.url;
        finalCoverImagePath = result.path;
      }

      // Upload additional images
      const newImages = additionalImages.filter((img) => img.file.size > 0);
      if (newImages.length > 0) {
        const tempId = isEditing ? id! : `temp-${Date.now()}`;
        const results = await uploadMultipleImages(
          newImages.map((img) => img.file),
          tempId
        );
        finalAdditionalImages.push(
          ...results.map((r, i) => ({
            url: r.url,
            path: r.path,
            caption: newImages[i].caption,
          }))
        );
      }

      // Keep existing additional images
      const existingImages = additionalImages
        .filter((img) => img.file.size === 0)
        .map((img, i) => {
          const originalStory = additionalImages[i];
          return {
            url: originalStory.preview,
            path: originalStory.file.name, // This would need to be stored properly
            caption: img.caption,
          };
        });
      finalAdditionalImages.push(...existingImages);

      const storyData = {
        title,
        description,
        content,
        coverImageUrl: finalCoverImageUrl,
        coverImagePath: finalCoverImagePath,
        additionalImages: finalAdditionalImages,
        category,
        status: newStatus || status,
        scheduledAt: newStatus === "scheduled" || status === "scheduled" ? Timestamp.fromDate(scheduledAt!) : null,
        authorId: user?.uid || "unknown",
      };

      if (isEditing && id) {
        await updateStory(id, storyData);
        setSuccess("Story updated successfully!");
      } else {
        const newId = await createStory(storyData as Omit<Story, "id" | "createdAt" | "updatedAt" | "slug" | "excerpt">);
        setSuccess("Story created successfully!");
        navigate(`/admin/stories/${newId}/edit`);
      }
    } catch (error) {
      console.error("Failed to save story:", error);
      setError("Failed to save story. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!isEditing || !id) return;
    if (!confirm("Are you sure you want to delete this story? This action cannot be undone.")) return;

    try {
      // Delete images from storage
      if (coverImagePath) await deleteStoryImage(coverImagePath);
      for (const img of additionalImages) {
        if (img.file.size === 0) {
          // This is an existing image, would need the path
        }
      }
      await deleteStory(id);
      navigate("/admin/stories");
    } catch (error) {
      console.error("Failed to delete story:", error);
      setError("Failed to delete story");
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-8 w-48 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="space-y-6">
            <div className="h-64 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
            <div className="h-96 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/admin/stories"
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <Icon name="arrowLeft" size={20} />
          Back to Stories
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDelete}
            disabled={!isEditing || saving}
            className="px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg transition-colors disabled:opacity-50"
          >
            Delete
          </button>
          <button
            onClick={() => handleSave("draft")}
            disabled={saving}
            className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white bg-white/5 border border-white/10 rounded-lg transition-colors disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            onClick={() => handleSave("published")}
            disabled={saving}
            className="px-4 py-2 text-sm font-medium text-foundry bg-copper hover:bg-copper/90 rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Saving...
              </span>
            ) : (
              "Publish"
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError("")} className="text-red-400 hover:text-red-300">×</button>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 flex items-center justify-between">
          <span>{success}</span>
          <button onClick={() => setSuccess("")} className="text-green-400 hover:text-green-300">×</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & Description */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-semibold text-white">Story Content</h2>

            <div>
              <label htmlFor="title" className="block text-sm font-medium text-white/80 mb-1.5">
                Title <span className="text-copper">*</span>
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter story title"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
                maxLength={100}
              />
              <p className="mt-1 text-xs text-white/40 text-right">{title.length}/100</p>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-white/80 mb-1.5">
                Short Description / Excerpt <span className="text-copper">*</span>
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary for previews and SEO (max 300 characters)"
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all resize-none"
                maxLength={300}
              />
              <p className="mt-1 text-xs text-white/40 text-right">{description.length}/300</p>
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-white/80 mb-1.5">
                Full Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your story content here... (supports basic formatting)"
                rows={12}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all resize-none font-mono text-sm leading-relaxed"
              />
              <div className="mt-2 flex gap-2 text-xs text-white/40">
                <span>Tip: Use blank lines for paragraphs</span>
                <span>•</span>
                <span>Line breaks are preserved</span>
              </div>
            </div>
          </div>

          {/* Category & Status */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
            <h2 className="text-lg font-semibold text-white">Publishing Options</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-white/80 mb-1.5">
                  Category <span className="text-copper">*</span>
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as StoryCategory)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all appearance-none bg-no-repeat bg-right pr-8"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundPosition: "right 0.5rem center",
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-1.5">
                  Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStatus(opt.value as "draft" | "published" | "scheduled")}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                        status === opt.value
                          ? "bg-copper/20 border-copper/50 text-copper"
                          : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {status === "scheduled" && (
              <div>
                <label htmlFor="scheduledAt" className="block text-sm font-medium text-white/80 mb-1.5">
                  Schedule Date & Time <span className="text-copper">*</span>
                </label>
                <input
                  id="scheduledAt"
                  type="datetime-local"
                  value={scheduledAt ? scheduledAt.toISOString().slice(0, 16) : ""}
                  onChange={(e) => setScheduledAt(e.target.value ? new Date(e.target.value) : null)}
                  min={new Date().toISOString().slice(0, 16)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
                />
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Images */}
        <div className="space-y-6">
          {/* Cover Image */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Cover Image</h2>
              {coverImageUrl && (
                <button
                  onClick={removeCoverImage}
                  className="p-1.5 rounded-lg text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  title="Remove cover image"
                >
                  <Icon name="trash" size={14} />
                </button>
              )}
            </div>

            <div
              className={`relative aspect-[16/9] rounded-lg overflow-hidden bg-white/5 border-2 border-dashed ${
                coverImageUrl ? "border-transparent" : "border-white/20"
              }`}
            >
              {coverImageUrl ? (
                <img
                  src={coverImageUrl}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <label
                  htmlFor="cover-image-input"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/50 cursor-pointer hover:text-white transition-colors p-4"
                >
                  <Icon name="upload" size={32} />
                  <span className="text-sm">Click or drag to upload cover image</span>
                  <span className="text-xs">Recommended: 1200x675px, max 5MB</span>
                  <input
                    id="cover-image-input"
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleCoverImageChange(e.target.files[0])}
                    className="hidden"
                    ref={fileInputRef}
                  />
                </label>
              )}
            </div>

            {coverImageUrl && (
              <p className="text-xs text-white/40 text-center">
                Cover image will be used in story cards and social previews
              </p>
            )}
          </div>

          {/* Additional Images */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Additional Images</h2>
              <label
                htmlFor="additional-images-input"
                className="px-3 py-1.5 text-sm font-medium text-foundry bg-copper hover:bg-copper/90 rounded-lg cursor-pointer transition-colors"
              >
                <Icon name="plus" size={14} className="mr-1" />
                Add Images
                <input
                  id="additional-images-input"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => e.target.files && handleAdditionalImagesChange(e.target.files)}
                  className="hidden"
                  ref={additionalFileInputRef}
                />
              </label>
            </div>

            {additionalImages.length > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                {additionalImages.map((img, index) => (
                  <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-white/5">
                    <img
                      src={img.preview}
                      alt={`Additional image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeAdditionalImage(index)}
                      className="absolute top-1 right-1 p-1 rounded-full bg-black/50 text-white hover:bg-red-500 transition-colors"
                    >
                      <Icon name="trash" size={12} />
                    </button>
                    <input
                      type="text"
                      value={img.caption}
                      onChange={(e) => {
                        setAdditionalImages((prev) =>
                          prev.map((i, idx) => (idx === index ? { ...i, caption: e.target.value } : i))
                        );
                      }}
                      placeholder="Caption (optional)"
                      className="absolute bottom-0 left-0 right-0 p-2 bg-black/70 text-white text-xs border-none outline-none"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-white/40 py-8">
                No additional images added yet
              </p>
            )}

            <p className="text-xs text-white/40 text-center">
              Add up to 10 additional images for your story gallery
            </p>
          </div>

          {/* SEO Preview */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white">SEO Preview</h2>
            <div className="bg-foundry/50 border border-white/10 rounded-lg p-4 space-y-2">
              <div className="text-copper text-sm font-medium truncate">
                {title || "Story Title"}
              </div>
              <div className="text-white/60 text-sm line-clamp-2">
                {description || "Description will appear here..."}
              </div>
              <div className="text-white/40 text-xs">
                {category} · {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
