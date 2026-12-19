import { useState, useEffect } from "react";
import { getAuth, updateProfile } from "firebase/auth";

const icons = {
  building: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  mapPin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z",
  clock: "M12 6v6l4 2",
  save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 3.13a4 4 0 0 1 0 7.75",
  lock: "M18 8h-1a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1M12 17v5M8 17v5",
  globe: "M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9v9",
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

export function BusinessInfo() {
  const [businessName, setBusinessName] = useState("RADHESHYAM KREESHI AUJAR");
  const [tagline, setTagline] = useState("Custom Metal Fabrication & Welding");
  const [ownerName, setOwnerName] = useState("Dhiraj Sharma");
  const [established, setEstablished] = useState("2055 BS");
  const [locality, setLocality] = useState("Hetauda, Nepal");
  const [phone, setPhone] = useState("+977 982-2796839");
  const [whatsapp, setWhatsapp] = useState("+977 982-2796839");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [hours, setHours] = useState("7:00 AM - 7:00 PM");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [socialLinks, setSocialLinks] = useState({
    instagram: "",
    facebook: "",
    tiktok: "",
    google: "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("rka-business-info");
    if (saved) {
      const data = JSON.parse(saved);
      setBusinessName(data.businessName || businessName);
      setTagline(data.tagline || tagline);
      setOwnerName(data.ownerName || ownerName);
      setEstablished(data.established || established);
      setLocality(data.locality || locality);
      setPhone(data.phone || phone);
      setWhatsapp(data.whatsapp || whatsapp);
      setEmail(data.email || email);
      setAddress(data.address || address);
      setHours(data.hours || hours);
      setWebsite(data.website || website);
      setDescription(data.description || description);
      setSocialLinks(data.socialLinks || socialLinks);
    }
  }, []);

  const saveData = async () => {
    setSaving(true);
    const data = {
      businessName,
      tagline,
      ownerName,
      established,
      locality,
      phone,
      whatsapp,
      email,
      address,
      hours,
      website,
      description,
      socialLinks,
    };
    localStorage.setItem("rka-business-info", JSON.stringify(data));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    setSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Business Information</h1>
          <p className="mt-1 text-white/60">Manage your business details displayed on the website</p>
        </div>
        <button
          onClick={saveData}
          disabled={saving}
          className="px-4 py-2.5 bg-copper text-foundry font-semibold rounded-lg hover:bg-copper/90 transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 flex items-center justify-between">
          <span>Business information saved successfully!</span>
        </div>
      )}

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-copper/20 text-copper">
              <Icon name="building" size={24} />
            </div>
            <h2 className="text-xl font-semibold text-white">Basic Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-white/80 mb-1.5">
                Business Name <span className="text-copper">*</span>
              </label>
              <input
                id="businessName"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="tagline" className="block text-sm font-medium text-white/80 mb-1.5">
                Tagline
              </label>
              <input
                id="tagline"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="ownerName" className="block text-sm font-medium text-white/80 mb-1.5">
                Owner Name
              </label>
              <input
                id="ownerName"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="established" className="block text-sm font-medium text-white/80 mb-1.5">
                Established
              </label>
              <input
                id="established"
                type="text"
                value={established}
                onChange={(e) => setEstablished(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="locality" className="block text-sm font-medium text-white/80 mb-1.5">
                Location <span className="text-copper">*</span>
              </label>
              <input
                id="locality"
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="website" className="block text-sm font-medium text-white/80 mb-1.5">
                Website URL
              </label>
              <input
                id="website"
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-white/80 mb-1.5">
              Business Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all resize-none"
              placeholder="Brief description of your business for the About page and SEO"
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400">
              <Icon name="phone" size={24} />
            </div>
            <h2 className="text-xl font-semibold text-white">Contact Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-white/80 mb-1.5">
                Phone <span className="text-copper">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-white/80 mb-1.5">
                WhatsApp
              </label>
              <input
                id="whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="hours" className="block text-sm font-medium text-white/80 mb-1.5">
                Business Hours
              </label>
              <input
                id="hours"
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="address" className="block text-sm font-medium text-white/80 mb-1.5">
                Full Address
              </label>
              <textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all resize-none"
                placeholder="Workshop address, street, city, district"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
              <Icon name="globe" size={24} />
            </div>
            <h2 className="text-xl font-semibold text-white">Social Media Links</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { key: "instagram", label: "Instagram", placeholder: "https://instagram.com/yourhandle", icon: "instagram" },
              { key: "facebook", label: "Facebook", placeholder: "https://facebook.com/yourpage", icon: "facebook" },
              { key: "tiktok", label: "TikTok", placeholder: "https://tiktok.com/@yourhandle", icon: "tiktok" },
              { key: "google", label: "Google Business", placeholder: "https://g.page/yourbusiness", icon: "globe" },
            ].map((social) => (
              <div key={social.key}>
                <label htmlFor={social.key} className="block text-sm font-medium text-white/80 mb-1.5 flex items-center gap-2">
                  <Icon name={social.icon} size={16} className="text-copper" />
                  {social.label}
                </label>
                <input
                  id={social.key}
                  type="url"
                  value={socialLinks[social.key as keyof typeof socialLinks]}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, [social.key]: e.target.value }))}
                  placeholder={social.placeholder}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-copper/50 focus:border-transparent transition-all"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Preview Section */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-500/20 text-green-400">
              <Icon name="eye" size={24} />
            </div>
            <h2 className="text-xl font-semibold text-white">Website Preview</h2>
          </div>

          <div className="bg-foundry/50 border border-white/10 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 60 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="shrink-0"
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
                <div>
                  <h3 className="font-bold text-white">{businessName}</h3>
                  <p className="text-copper text-sm">{tagline}</p>
                </div>
              </div>
              <span className="text-xs text-white/40 px-2 py-1 bg-white/5 rounded">Preview</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2 text-white/60">
                <Icon name="mapPin" size={16} className="text-copper" />
                <span>{locality}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Icon name="phone" size={16} className="text-copper" />
                <span>{phone}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Icon name="clock" size={16} className="text-copper" />
                <span>{hours}</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Icon name="mail" size={16} className="text-copper" />
                <span>{email || "Not set"}</span>
              </div>
            </div>

            {description && (
              <p className="text-white/70 border-t border-white/10 pt-4">{description}</p>
            )}

            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {Object.entries(socialLinks).map(([key, url]) => (
                url && (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors text-xs"
                  >
                    <Icon name={key === "google" ? "globe" : key} size={12} />
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </a>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}