import { Routes, Route, Navigate } from "react-router-dom";
import { AdminLayout } from "../../components/admin/AdminLayout";
import { Overview } from "./Overview";
import { Login } from "./Login";
import { StoriesList } from "./StoriesList";
import { StoryEditor } from "./StoryEditor";
import { SocialMediaHub } from "./SocialMediaHub";
import { Projects } from "./Projects";
import { MediaLibrary } from "./MediaLibrary";
import { BusinessInfo } from "./BusinessInfo";
import { Settings } from "./Settings";

export function AdminRoutes() {
  return (
    <Routes>
      <Route path="/admin/login" element={<Login />} />
      <Route element={<AdminLayout />}>
        <Route path="/admin" element={<Navigate to="/admin/overview" replace />} />
        <Route path="/admin/overview" element={<Overview />} />
        <Route path="/admin/stories" element={<StoriesList />} />
        <Route path="/admin/stories/create" element={<StoryEditor />} />
        <Route path="/admin/stories/:id/edit" element={<StoryEditor />} />
        <Route path="/admin/social" element={<SocialMediaHub />} />
        <Route path="/admin/projects" element={<Projects />} />
        <Route path="/admin/media" element={<MediaLibrary />} />
        <Route path="/admin/business" element={<BusinessInfo />} />
        <Route path="/admin/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}