import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Login() {
  const { isConfigured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/admin");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      if (errorMessage.includes("auth/invalid-credential") || errorMessage.includes("auth/user-not-found") || errorMessage.includes("auth/wrong-password")) {
        setError("Invalid email or password");
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isConfigured) {
    return (
      <div className="min-h-screen bg-foundry flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <h1 className="text-2xl font-bold text-white mb-4">RKA Admin</h1>
          <p className="text-white/60 mb-6">
            Firebase is not configured. Add VITE_FIREBASE_* environment variables to enable the admin dashboard.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-4 py-2 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors">
            Back to Website
          </a>
        </div>
      </div>
    );
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/admin");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      if (errorMessage.includes("auth/invalid-credential") || errorMessage.includes("auth/user-not-found") || errorMessage.includes("auth/wrong-password")) {
        setError("Invalid email or password");
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-foundry flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <svg
            width="64"
            height="64"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto"
          >
            <defs>
              <linearGradient id="copperGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c66a3d" />
                <stop offset="50%" stopColor="#d47a4a" />
                <stop offset="100%" stopColor="#e08a5a" />
              </linearGradient>
              <linearGradient id="steelGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#17191b" />
                <stop offset="50%" stopColor="#24282b" />
                <stop offset="100%" stopColor="#17191b" />
              </linearGradient>
              <filter id="metalGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle cx="30" cy="30" r="28" fill="url(#steelGradient)" filter="url(#metalGlow)" />
            <circle cx="30" cy="30" r="27" fill="none" stroke="url(#copperGradient)" strokeWidth="1.5" />
            <g transform="translate(5, 14)">
              <rect x="0" y="8" width="50" height="12" rx="2" fill="url(#steelGradient)" filter="url(#metalGlow)" />
              <rect x="-3" y="4" width="56" height="4" rx="1" fill="url(#steelGradient)" />
              <rect x="-3" y="22" width="56" height="4" rx="1" fill="url(#steelGradient)" />
              <line x1="25" y1="4" x2="25" y2="26" stroke="url(#copperGradient)" strokeWidth="3" strokeLinecap="round" filter="url(#metalGlow)" />
              <circle cx="25" cy="15" r="4" fill="url(#copperGradient)" filter="url(#metalGlow)" />
              <circle cx="8" cy="14" r="2.5" fill="#3a3f44" />
              <circle cx="42" cy="14" r="2.5" fill="#3a3f44" />
              <circle cx="8" cy="14" r="1.2" fill="#5a6066" />
              <circle cx="42" cy="14" r="1.2" fill="#5a6066" />
            </g>
          </svg>
          <h1 className="mt-4 text-2xl font-bold text-white">RKA Admin</h1>
          <p className="mt-1 text-white/60">Sign in to manage your business stories</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
                placeholder="admin@rka.com"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
                placeholder="Enter your password"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:ring-offset-2 focus:ring-offset-foundry disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-center text-sm text-white/50">
              <a href="/" className="text-copper hover:text-copper/80 underline">
                ← Back to Website
              </a>
            </p>
          </div>
        </div>

        {/* Info */}
        <div className="mt-6 text-center text-sm text-white/40">
          <p>Radheshyam Kreeshi Aujar Admin Dashboard</p>
          <p>Established 2055 BS · Hetauda, Nepal</p>
        </div>
      </div>
    </div>
  );
}