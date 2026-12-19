import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { auth } from "../../lib/firebase";
import { updatePassword, updateEmail } from "firebase/auth";

const icons = {
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 3.13a4 4 0 0 1 0 7.75",
  lock: "M18 8h-1a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1M12 17v5M8 17v5",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",
  trash: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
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

export function Settings() {
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [emailPassword, setEmailPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage({ type: "error", text: "All fields are required" });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "New passwords do not match" });
      return;
    }
    if (newPassword.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters" });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const user = auth.currentUser;
      if (!user || !user.email) throw new Error("No user logged in");

      // Re-authenticate
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      await signInWithEmailAndPassword(auth, user.email, currentPassword);

      // Update password
      await updatePassword(user, newPassword);

      setMessage({ type: "success", text: "Password updated successfully" });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: unknown) {
      const err = error as Error;
      if (err.message.includes("auth/wrong-password")) {
        setMessage({ type: "error", text: "Current password is incorrect" });
      } else if (err.message.includes("auth/requires-recent-login")) {
        setMessage({ type: "error", text: "Please log in again to change password" });
      } else {
        setMessage({ type: "error", text: err.message || "Failed to update password" });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleEmailChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !emailPassword) {
      setMessage({ type: "error", text: "All fields are required" });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const user = auth.currentUser;
      if (!user) throw new Error("No user logged in");

      // Re-authenticate
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      await signInWithEmailAndPassword(auth, user.email!, emailPassword);

      // Update email
      await updateEmail(user, newEmail);

      setMessage({ type: "success", text: "Email updated successfully" });
      setNewEmail("");
      setEmailPassword("");
    } catch (error: unknown) {
      const err = error as Error;
      if (err.message.includes("auth/email-already-in-use")) {
        setMessage({ type: "error", text: "Email already in use" });
      } else if (err.message.includes("auth/wrong-password")) {
        setMessage({ type: "error", text: "Current password is incorrect" });
      } else if (err.message.includes("auth/requires-recent-login")) {
        setMessage({ type: "error", text: "Please log in again to change email" });
      } else {
        setMessage({ type: "error", text: err.message || "Failed to update email" });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-white/60">Manage your account and preferences</p>
      </div>

      {message && (
        <div className={`p-4 rounded-lg border flex items-center justify-between ${
          message.type === "success"
            ? "bg-green-500/20 border-green-500/30 text-green-400"
            : "bg-red-500/20 border-red-500/30 text-red-400"
        }`}>
          <span>{message.text}</span>
          <button onClick={() => setMessage(null)} className="text-current hover:opacity-70">×</button>
        </div>
      )}

      {/* Profile */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-copper/20 text-copper">
            <Icon name="user" size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white">Profile</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-copper/20 flex items-center justify-center">
            <Icon name="user" size={32} className="text-copper" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white">{user?.displayName || "Admin User"}</h3>
            <p className="text-white/50">{user?.email || "No email set"}</p>
            <p className="text-xs text-white/40 mt-1">Last login: {user?.metadata.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleString() : "Unknown"}</p>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400">
            <Icon name="lock" size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white">Change Password</h2>
        </div>

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-white/80 mb-1.5">
              Current Password
            </label>
            <input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-white/80 mb-1.5">
              New Password
            </label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              placeholder="Enter new password (min 6 characters)"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/80 mb-1.5">
              Confirm New Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              placeholder="Confirm new password"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      {/* Change Email */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-green-500/20 text-green-400">
            <Icon name="mail" size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white">Change Email</h2>
        </div>

        <form onSubmit={handleEmailChange} className="space-y-4">
          <div>
            <label htmlFor="newEmail" className="block text-sm font-medium text-white/80 mb-1.5">
              New Email Address
            </label>
            <input
              id="newEmail"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              placeholder="Enter new email address"
            />
          </div>
          <div>
            <label htmlFor="emailPassword" className="block text-sm font-medium text-white/80 mb-1.5">
              Current Password (for verification)
            </label>
            <input
              id="emailPassword"
              type="password"
              value={emailPassword}
              onChange={(e) => setEmailPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              placeholder="Enter current password"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update Email"}
          </button>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-red-500/20 text-red-400">
            <Icon name="alert" size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white">Danger Zone</h2>
        </div>

        <p className="text-white/60">
          Irreversible actions. Please be careful.
        </p>

        <div className="flex items-center justify-between p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <div>
            <h4 className="font-medium text-red-400">Delete Account</h4>
            <p className="text-sm text-white/50">Permanently delete your admin account and all associated data.</p>
          </div>
          <button className="px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg transition-colors">
            Delete Account
          </button>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white">Appearance</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "Dark", value: "dark", icon: "moon" },
            { name: "Light", value: "light", icon: "sun" },
            { name: "System", value: "system", icon: "monitor" },
          ].map((theme) => (
            <button
              key={theme.value}
              className={`p-4 rounded-lg border transition-all flex flex-col items-center gap-2 ${
                theme.value === "dark"
                  ? "bg-copper/20 border-copper/50"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {theme.value === "dark" && <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />}
                  {theme.value === "light" && <circle cx="12" cy="12" r="5" />}
                  {theme.value === "system" && <rect x="2" y="3" width="20" height="14" rx="2" />}
                </svg>
              </div>
              <span className="text-sm font-medium text-white">{theme.name}</span>
            </button>
          ))}
        </div>
        <p className="text-sm text-white/50">Theme preference is stored locally in your browser.</p>
      </div>
    </div>
  );
}