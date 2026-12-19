import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  type DocumentData,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";

export type StoryCategory =
  | "Daily Business Update"
  | "New Products"
  | "Completed Projects"
  | "Workshop Activities"
  | "Welding & Fabrication"
  | "Business Announcements"
  | "Offers and News";

export interface Story {
  id: string;
  title: string;
  description: string;
  content: string;
  coverImageUrl: string;
  coverImagePath: string;
  additionalImages: { url: string; path: string; caption?: string }[];
  category: StoryCategory;
  status: "draft" | "published" | "scheduled";
  publishedAt: Date | null;
  scheduledAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  slug: string;
  excerpt: string;
}

export interface StoryFormData {
  title: string;
  description: string;
  content: string;
  coverImage: File | null;
  additionalImages: File[];
  category: StoryCategory;
  status: "draft" | "published" | "scheduled";
  scheduledAt: Date | null;
}

const STORIES_COLLECTION = "stories";
const CATEGORIES_COLLECTION = "categories";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function docToStory(doc: QueryDocumentSnapshot<DocumentData>): Story {
  const data = doc.data();
  return {
    id: doc.id,
    title: data.title,
    description: data.description,
    content: data.content,
    coverImageUrl: data.coverImageUrl,
    coverImagePath: data.coverImagePath,
    additionalImages: data.additionalImages || [],
    category: data.category,
    status: data.status,
    publishedAt: data.publishedAt?.toDate() || null,
    scheduledAt: data.scheduledAt?.toDate() || null,
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || new Date(),
    authorId: data.authorId,
    slug: data.slug,
    excerpt: data.excerpt,
  };
}

export async function getPublishedStories(limitCount = 10): Promise<Story[]> {
  const q = query(
    collection(db, STORIES_COLLECTION),
    where("status", "==", "published"),
    orderBy("publishedAt", "desc"),
    limit(limitCount)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(docToStory);
}

export async function getAllStories(): Promise<Story[]> {
  const q = query(
    collection(db, STORIES_COLLECTION),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(docToStory);
}

export async function getStoryBySlug(slug: string): Promise<Story | null> {
  const q = query(
    collection(db, STORIES_COLLECTION),
    where("slug", "==", slug),
    limit(1)
  );
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  return docToStory(snapshot.docs[0]);
}

export async function getStoryById(id: string): Promise<Story | null> {
  const docRef = doc(db, STORIES_COLLECTION, id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return docToStory(snapshot);
}

export async function createStory(
  data: Omit<Story, "id" | "createdAt" | "updatedAt" | "slug" | "excerpt">
): Promise<string> {
  const slug = slugify(data.title);
  const excerpt = data.description.slice(0, 160);
  const now = Timestamp.now();

  const docRef = await addDoc(collection(db, STORIES_COLLECTION), {
    ...data,
    slug,
    excerpt,
    createdAt: now,
    updatedAt: now,
    publishedAt: data.status === "published" ? now : null,
  });

  return docRef.id;
}

export async function updateStory(
  id: string,
  data: Partial<Story>
): Promise<void> {
  const docRef = doc(db, STORIES_COLLECTION, id);
  const updateData = {
    ...data,
    updatedAt: Timestamp.now(),
    ...(data.status === "published" && { publishedAt: Timestamp.now() }),
  };
  await updateDoc(docRef, updateData);
}

export async function deleteStory(id: string): Promise<void> {
  const docRef = doc(db, STORIES_COLLECTION, id);
  await deleteDoc(docRef);
}

export async function getCategories(): Promise<StoryCategory[]> {
  const q = query(collection(db, CATEGORIES_COLLECTION), orderBy("order"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => doc.data().name as StoryCategory);
}

export const DEFAULT_CATEGORIES: StoryCategory[] = [
  "Daily Business Update",
  "New Products",
  "Completed Projects",
  "Workshop Activities",
  "Welding & Fabrication",
  "Business Announcements",
  "Offers and News",
];

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
}