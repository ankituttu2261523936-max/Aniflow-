import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  FileVideo,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Radio,
  Save,
  Search,
  Settings2,
  Trash2,
  Upload,
  Users,
  Video,
  X,
} from "lucide-react";
import { Link } from "wouter";
import { allAnime, liveShows } from "@/data/catalog";
import {
  clearManagedCatalog,
  getManagedCatalog,
  ManagedAnime,
  saveManagedCatalog,
} from "@/data/adminCatalog";

const nav = [
  "Overview",
  "Anime library",
  "Seasons & episodes",
  "Live streams",
  "Analytics",
];

type AnimeForm = {
  name: string;
  seasonNumber: string;
  episodeNumber: string;
  episodeName: string;
  posterUrl: string;
  genre: string;
  dubbed: boolean;
  folderKey: string;
  videoFileName: string;
};

const emptyForm: AnimeForm = {
  name: "",
  seasonNumber: "1",
  episodeNumber: "1",
  episodeName: "",
  posterUrl: "",
  genre: "Action",
  dubbed: false,
  folderKey: "",
  videoFileName: "",
};

export default function Admin() {
  const [active, setActive] = useState("Overview");
  const [live, setLive] = useState(true);
  const [sidebar, setSidebar] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="admin-shell">
      <aside className={sidebar ? "admin-sidebar open" : "admin-sidebar"}>
        <div className="admin-brand">
          <Link href="/">
            <span className="logo-mark">
              <span className="logo-play" />
            </span>
            <span>ANIFLOW</span>
          </Link>
          <button
            onClick={() => setSidebar(false)}
            className="icon-button lg:hidden"
          >
            <X size={17} />
          </button>
        </div>
        <div className="admin-workspace">
          <span>WORKSPACE</span>
          <strong>
            Demo catalog <ChevronRight size={14} />
          </strong>
        </div>
        <nav className="admin-nav">
          {nav.map((item, index) => {
            const Icon = [
              LayoutDashboard,
              FolderKanban,
              Clapperboard,
              Radio,
              BarChart3,
            ][index];
            return (
              <button
                key={item}
                onClick={() => {
                  setActive(item);
                  setSidebar(false);
                }}
                className={active === item ? "active" : ""}
              >
                <Icon size={17} />
                <span>{item}</span>
                {item === "Anime library" && (
                  <span className="admin-count">
                    {getManagedCatalog().length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <div className="admin-sidebar-footer">
          <div className="security-label">
            <CheckCircle2 size={15} /> <span>Admin controls enabled</span>
          </div>
          <p>Add, edit, upload, publish, or delete anime from this catalog.</p>
          <Link href="/">← Return to streaming</Link>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <button
            onClick={() => setSidebar(true)}
            className="icon-button lg:hidden"
          >
            <Menu size={19} />
          </button>
          <div>
            <span className="eyebrow">CONTROL ROOM</span>
            <h1>{active}</h1>
          </div>
          <div className="admin-top-actions">
            <button className="outline-small">
              <Settings2 size={14} /> Settings
            </button>
            <button
              className="primary-small"
              onClick={() => {
                setSaved(true);
                window.setTimeout(() => setSaved(false), 2200);
              }}
            >
              <Save size={14} /> Save changes
            </button>
          </div>
        </header>
        {saved && (
          <div className="saved-toast">
            <CheckCircle2 size={16} /> Changes saved to this browser workspace
          </div>
        )}
        {active === "Overview" && (
          <Overview
            live={live}
            setLive={setLive}
            onOpenLibrary={() => setActive("Anime library")}
          />
        )}
        {(active === "Anime library" || active === "Seasons & episodes") && (
          <CatalogManager startEpisodes={active === "Seasons & episodes"} />
        )}
        {active === "Live streams" && (
          <LiveManager live={live} setLive={setLive} />
        )}
        {active === "Analytics" && <AnalyticsView />}
      </main>
    </div>
  );
}

function Overview({
  live,
  setLive,
  onOpenLibrary,
}: {
  live: boolean;
  setLive: (value: boolean) => void;
  onOpenLibrary: () => void;
}) {
  const stats = [
    {
      label: "Total anime",
      value: String(getManagedCatalog().length),
      delta: "managed items",
      icon: Clapperboard,
    },
    {
      label: "Episodes",
      value: "318",
      delta: "+18 this week",
      icon: FileVideo,
    },
    { label: "Registered users", value: "12.8K", delta: "+8.4%", icon: Users },
    { label: "Video views", value: "1.24M", delta: "+12.6%", icon: BarChart3 },
  ];
  return (
    <div className="admin-content">
      <div className="admin-grid stats-grid">
        {stats.map(({ label, value, delta, icon: Icon }) => (
          <div className="stat-card" key={label}>
            <div className="stat-icon">
              <Icon size={16} />
            </div>
            <p>{label}</p>
            <strong>{value}</strong>
            <span>{delta}</span>
          </div>
        ))}
      </div>
      <div className="admin-grid main-admin-grid">
        <section className="admin-panel live-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">LIVE CONTROL</span>
              <h2>Signal status</h2>
            </div>
            <button
              onClick={() => setLive(!live)}
              className={live ? "status-toggle live" : "status-toggle"}
            >
              <span /> {live ? "Live now" : "Offline"}
            </button>
          </div>
          <div className="signal-preview">
            <div className="signal-preview-bg" />
            <div>
              <Radio size={21} />
              <span>{live ? "AniFlow After Dark" : "No active stream"}</span>
              <small>
                {live
                  ? "12.4K viewers · 00:42:18"
                  : "Schedule a stream to go live"}
              </small>
            </div>
          </div>
          <div className="field-row">
            <label>
              Stream URL <span>Authorized embed</span>
            </label>
            <input defaultValue="https://www.youtube.com/live/demo-aniflow" />
            <button className="outline-small">Test</button>
          </div>
          <div className="field-row">
            <label>Stream description</label>
            <textarea defaultValue="Neon Ronin episode 04 premiere with live host commentary." />
          </div>
          <button className="primary-small w-full">
            <Radio size={14} /> {live ? "End live stream" : "Start live stream"}
          </button>
        </section>
        <section className="admin-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">CATALOG PULSE</span>
              <h2>Recent uploads</h2>
            </div>
            <button onClick={onOpenLibrary} className="icon-button">
              <MoreHorizontal size={17} />
            </button>
          </div>
          <div className="upload-list">
            {getManagedCatalog()
              .slice(0, 4)
              .map(item => (
                <div className="upload-row" key={item.id}>
                  <img src={item.poster || item.art} alt="" />
                  <div className="min-w-0">
                    <strong>{item.title}</strong>
                    <span>
                      Season {item.seasonNumber} · Episode {item.episodeNumber}
                    </span>
                  </div>
                  <span className="upload-status">
                    {item.source === "uploaded" ? "Uploaded" : "Demo"}
                  </span>
                </div>
              ))}
          </div>
          <button className="panel-link" onClick={onOpenLibrary}>
            Manage anime <ChevronRight size={14} />
          </button>
        </section>
      </div>
      <section className="admin-panel upcoming-admin">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">SCHEDULE</span>
            <h2>Upcoming episodes</h2>
          </div>
          <button className="outline-small">
            <Plus size={14} /> Add schedule
          </button>
        </div>
        {liveShows.slice(1).map((show, index) => (
          <div className="schedule-admin-row" key={show.title}>
            <div className="schedule-admin-date">
              <strong>{index === 0 ? "02" : "04"}</strong>
              <span>DEC</span>
            </div>
            <div>
              <strong>{show.title}</strong>
              <span>S01 · E0{index + 7} &nbsp; · &nbsp; Hindi dubbed</span>
            </div>
            <div className="ml-auto text-right">
              <strong>{show.time} IST</strong>
              <span>Scheduled</span>
            </div>
            <MoreHorizontal size={17} className="text-white/30" />
          </div>
        ))}
      </section>
    </div>
  );
}

function CatalogManager({ startEpisodes }: { startEpisodes: boolean }) {
  const [catalog, setCatalog] = useState<ManagedAnime[]>(getManagedCatalog);
  const [form, setForm] = useState<AnimeForm>(emptyForm);
  const [query, setQuery] = useState("");
  const [posterPreview, setPosterPreview] = useState("");
  const [selectedAnimeId, setSelectedAnimeId] = useState("new");
  const [message, setMessage] = useState("");
  const filtered = useMemo(
    () =>
      catalog.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase())
      ),
    [catalog, query]
  );

  const updateCatalog = (next: ManagedAnime[]) => {
    setCatalog(next);
    saveManagedCatalog(next);
  };
  const handlePosterFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      setPosterPreview(result);
      setForm(current => ({ ...current, posterUrl: result }));
    };
    reader.readAsDataURL(file);
  };
  const handleVideoFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setForm(current => ({ ...current, videoFileName: file.name }));
    setMessage(`Video selected: ${file.name}`);
  };
  const handleAnimeFolderChange = (animeId: string) => {
    setSelectedAnimeId(animeId);
    if (animeId === "new") {
      setForm(current => ({ ...current, name: "", folderKey: "" }));
      return;
    }
    const existing = catalog.find(item => item.id === animeId);
    if (existing) {
      setForm(current => ({ ...current, name: existing.title, folderKey: existing.folderKey || existing.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") }));
    }
  };
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.episodeName.trim()) {
      setMessage("Anime name aur episode name bharna zaroori hai.");
      return;
    }
    const episodeNumber = Number(form.episodeNumber) || 1;
    const seasonNumber = Number(form.seasonNumber) || 1;
    const folderKey = form.folderKey || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const videoPath = form.videoFileName ? `${folderKey}/season-${String(seasonNumber).padStart(2, "0")}/episodes/episode-${String(episodeNumber).padStart(2, "0")}-${form.videoFileName}` : "";
    if (selectedAnimeId !== "new") {
      const existing = catalog.find(item => item.id === selectedAnimeId);
      if (existing) {
        const updated = { ...existing, seasonNumber, episodeNumber, episodeName: form.episodeName.trim(), subtitle: `Episode ${episodeNumber} · ${form.episodeName.trim()}`, episodes: Math.max(existing.episodes, episodeNumber), poster: form.posterUrl || existing.poster, art: form.posterUrl || existing.art, folderKey, videoFiles: [...(existing.videoFiles || []), ...(videoPath ? [videoPath] : [])] };
        updateCatalog(catalog.map(item => item.id === existing.id ? updated : item));
        setForm({ ...emptyForm, name: existing.title, folderKey });
        setPosterPreview("");
        setMessage(`Episode ${episodeNumber} isi folder mein save ho gaya: ${folderKey}/season-${String(seasonNumber).padStart(2, "0")}/episodes/`);
        return;
      }
    }
    const id = `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const newAnime: ManagedAnime = {
      id,
      title: form.name.trim(),
      subtitle: `Episode ${form.episodeNumber} · ${form.episodeName.trim()}`,
      genre: form.genre,
      year: "2026",
      rating: "New",
      episodes: episodeNumber,
      art:
        form.posterUrl ||
        "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80",
      tone: "#7656b2",
      badge: form.dubbed ? "HINDI" : "NEW",
      dubbed: form.dubbed,
      seasonNumber,
      episodeNumber,
      episodeName: form.episodeName.trim(),
      poster: form.posterUrl,
      source: "uploaded",
      folderKey,
      videoFiles: videoPath ? [videoPath] : [],
    };
    updateCatalog([newAnime, ...catalog]);
    setForm({ ...emptyForm, name: selectedAnimeId === "new" ? "" : newAnime.title, folderKey: newAnime.folderKey || "" });
    setSelectedAnimeId(selectedAnimeId === "new" ? "new" : newAnime.id);
    setPosterPreview("");
    setMessage(`“${newAnime.title}” upload ho gaya. Folder: ${newAnime.folderKey}/season-${String(newAnime.seasonNumber).padStart(2, "0")}/episodes/`);
  };
  const deleteOne = (id: string) => {
    const item = catalog.find(entry => entry.id === id);
    if (!item) return;
    if (!window.confirm(`${item.title} ko delete karna hai?`)) return;
    updateCatalog(catalog.filter(entry => entry.id !== id));
    setMessage(`${item.title} delete ho gaya.`);
  };
  const deleteDemo = () => {
    if (
      !window.confirm(
        "Kya aap mere add kiye hue saare demo anime delete karna chahte hain?"
      )
    )
      return;
    const next = catalog.filter(item => item.source !== "demo");
    updateCatalog(next);
    setMessage("Purane demo anime remove ho gaye.");
  };

  return (
    <div className="admin-content catalog-admin">
      <div className="section-view-head">
        <div>
          <p className="section-view-description">
            Yahan se aap anime upload kar sakte hain, season 1/2, episode
            number, episode name aur poster set kar sakte hain. Har item ke
            saamne delete button diya gaya hai.
          </p>
        </div>
        <button className="danger-small" onClick={deleteDemo}>
          <Trash2 size={14} /> Purane demo delete karo
        </button>
      </div>
      {message && (
        <div className="saved-toast inline-toast">
          <CheckCircle2 size={16} /> {message}
        </div>
      )}
      <div className="catalog-layout">
        <form className="admin-panel upload-form" onSubmit={handleSubmit}>
          <div className="panel-heading">
            <div>
              <span className="eyebrow">NEW UPLOAD</span>
              <h2>{startEpisodes ? "Add season & episode" : "Add anime"}</h2>
            </div>
            <Upload size={18} className="text-[#b78cff]" />
          </div>
          <label>
            Episode kis anime folder mein jayega?
            <select value={selectedAnimeId} onChange={event => handleAnimeFolderChange(event.target.value)}>
              <option value="new">+ New anime folder</option>
              {catalog.map(item => <option key={item.id} value={item.id}>{item.title} · {item.folderKey || item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}</option>)}
            </select>
          </label>
          <label>
            Anime name
            <input
              value={form.name}
              onChange={event => setForm({ ...form, name: event.target.value })}
              placeholder="e.g. Moonlit Circuit"
            />
          </label>
          <div className="form-grid">
            <label>
              Season number
              <input
                type="number"
                min="1"
                value={form.seasonNumber}
                onChange={event =>
                  setForm({ ...form, seasonNumber: event.target.value })
                }
              />
            </label>
            <label>
              Episode number
              <input
                type="number"
                min="1"
                value={form.episodeNumber}
                onChange={event =>
                  setForm({ ...form, episodeNumber: event.target.value })
                }
              />
            </label>
          </div>
          <label>
            Episode name
            <input
              value={form.episodeName}
              onChange={event =>
                setForm({ ...form, episodeName: event.target.value })
              }
              placeholder="e.g. The borrowed sky"
            />
          </label>
          <div className="form-grid">
            <label>
              Genre
              <select
                value={form.genre}
                onChange={event =>
                  setForm({ ...form, genre: event.target.value })
                }
              >
                <option>Action</option>
                <option>Fantasy</option>
                <option>Sci-fi</option>
                <option>Drama</option>
                <option>Romance</option>
                <option>Mystery</option>
              </select>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.dubbed}
                onChange={event =>
                  setForm({ ...form, dubbed: event.target.checked })
                }
              />{" "}
              Hindi dubbed
            </label>
          </div>
          <label>
            Poster URL
            <input
              value={form.posterUrl}
              onChange={event => {
                setForm({ ...form, posterUrl: event.target.value });
                setPosterPreview(event.target.value);
              }}
              placeholder="https://.../poster.jpg"
            />
          </label>
          <label className="file-drop">
            <Upload size={18} />
            <span>Poster gallery se choose karein</span>
            <small>Button dabate hi Android gallery/file picker khulega</small>
            <input
              id="poster-upload"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handlePosterFile}
            />
          </label>
          {posterPreview && (
            <img
              className="poster-preview"
              src={posterPreview}
              alt="Poster preview"
            />
          )}
          <label className="file-drop video-drop">
            <Video size={18} />
            <span>Episode video select karein</span>
            <small>MP4, WebM, HLS-ready source · {form.folderKey || "anime-folder"}/season-{String(Number(form.seasonNumber) || 1).padStart(2, "0")}/episodes/</small>
            <input
              id="episode-video-upload"
              type="file"
              accept="video/mp4,video/webm,video/*,.m3u8"
              onChange={handleVideoFile}
            />
          </label>
          {form.videoFileName && <div className="selected-file"><Video size={14} /><span>{form.videoFileName}</span><small>Episode {form.episodeNumber} selected</small></div>}
          <button className="primary-small w-full" type="submit">
            <Plus size={14} /> Upload anime
          </button>
        </form>
        <section className="admin-panel table-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">MANAGED CATALOG</span>
              <h2>{catalog.length} anime</h2>
            </div>
            <span className="text-[10px] text-white/35">Refresh-safe</span>
          </div>
          <div className="table-tools">
            <div className="browse-search">
              <Search size={15} />
              <input
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Anime search..."
              />
            </div>
            <button className="outline-small">
              Filter <ChevronDown size={14} />
            </button>
          </div>
          <div className="admin-table">
            {filtered.map(item => (
              <div className="admin-table-row catalog-row" key={item.id}>
                <div className="table-title">
                  <img src={item.poster || item.art} alt="" />
                  <div>
                    <strong>{item.title}</strong>
                    <span>
                      S{String(item.seasonNumber).padStart(2, "0")} · E
                      {String(item.episodeNumber).padStart(2, "0")} ·{" "}
                      {item.episodeName}
                    </span>
                  </div>
                </div>
                <span
                  className={
                    item.source === "uploaded" ? "uploaded-tag" : "demo-tag"
                  }
                >
                  {item.source === "uploaded" ? "Uploaded" : "Demo"}
                </span>
                <button
                  aria-label={`Delete ${item.title}`}
                  className="delete-button"
                  onClick={() => deleteOne(item.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="empty-state">
                <Search size={17} />
                <span>Is search ke liye koi anime nahi mila.</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function LiveManager({
  live,
  setLive,
}: {
  live: boolean;
  setLive: (value: boolean) => void;
}) {
  return (
    <div className="admin-content">
      <section className="admin-panel live-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">LIVE STREAM MANAGEMENT</span>
            <h2>Start, schedule, or end a live event</h2>
          </div>
          <button
            onClick={() => setLive(!live)}
            className={live ? "status-toggle live" : "status-toggle"}
          >
            <span /> {live ? "Live now" : "Offline"}
          </button>
        </div>
        <div className="signal-preview">
          <div className="signal-preview-bg" />
          <div>
            <Radio size={21} />
            <span>{live ? "AniFlow After Dark" : "No active stream"}</span>
            <small>Authorized YouTube Live / MP4 / HLS URL only</small>
          </div>
        </div>
        <div className="field-row">
          <label>Admin-controlled stream URL</label>
          <input defaultValue="https://www.youtube.com/live/demo-aniflow" />
          <button className="outline-small">Validate</button>
        </div>
        <button className="primary-small w-full">
          <Radio size={14} /> {live ? "End live stream" : "Start live stream"}
        </button>
      </section>
    </div>
  );
}
function AnalyticsView() {
  return (
    <div className="admin-content">
      <div className="admin-grid stats-grid">
        {[
          ["Video views", "1.24M"],
          ["Downloads", "48.2K"],
          ["Live viewers", "12.4K"],
          ["Hindi plays", "286K"],
        ].map(([label, value]) => (
          <div className="stat-card" key={label}>
            <div className="stat-icon">
              <BarChart3 size={16} />
            </div>
            <p>{label}</p>
            <strong>{value}</strong>
            <span>Last 30 days</span>
          </div>
        ))}
      </div>
      <section className="admin-panel chart-placeholder">
        <BarChart3 size={26} />
        <h2>Analytics timeline</h2>
        <p>
          View and export watch-time, download, and live-viewer events after
          connecting production media telemetry.
        </p>
      </section>
    </div>
  );
}
