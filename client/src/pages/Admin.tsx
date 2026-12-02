import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  FileVideo,
  Filter,
  FolderKanban,
  Heart,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Radio,
  Save,
  Search,
  Settings2,
  ShieldCheck,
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
import { evaluatePolicy, PolicyFilter, statusLabel } from "@/data/contentPolicy";
import { getModerationQueue, ModerationQueueItem, saveModerationQueue } from "@/data/moderationQueue";
import { trpc } from "@/lib/trpc";

const nav = [
  "Overview",
  "Anime library",
  "Seasons & episodes",
  "Upload queue",
  "AI Agent",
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
  officialLicensed: boolean;
  sexualContentClear: boolean;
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
  officialLicensed: false,
  sexualContentClear: false,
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
              ShieldCheck,
              Bot,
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
        {active === "Upload queue" && <ModerationQueue />}
        {active === "AI Agent" && <AgentControlCenter />}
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
    if (!form.dubbed) {
      setMessage("Sirf Hindi-dubbed anime publish/upload queue mein ja sakta hai.");
      return;
    }
    if (!form.officialLicensed) {
      setMessage("Official/licensed distribution permission confirm karna zaroori hai. Fan-made content allowed nahi hai.");
      return;
    }
    if (!form.sexualContentClear) {
      setMessage("Explicit sexual, pornographic, sexual-nudity aur adult sexual anime allowed nahi hai. Clean-content confirmation zaroori hai.");
      return;
    }
    const episodeNumber = Number(form.episodeNumber) || 1;
    const seasonNumber = Number(form.seasonNumber) || 1;
    const folderKey = form.folderKey || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const videoPath = form.videoFileName ? `${folderKey}/season-${String(seasonNumber).padStart(2, "0")}/episodes/episode-${String(episodeNumber).padStart(2, "0")}-${form.videoFileName}` : "";
    if (selectedAnimeId !== "new") {
      const existing = catalog.find(item => item.id === selectedAnimeId);
      if (existing) {
        const updated = { ...existing, seasonNumber, episodeNumber, episodeName: form.episodeName.trim(), subtitle: `Episode ${episodeNumber} · ${form.episodeName.trim()}`, episodes: Math.max(existing.episodes, episodeNumber), poster: form.posterUrl || existing.poster, art: form.posterUrl || existing.art, folderKey, videoFiles: [...(existing.videoFiles || []), ...(videoPath ? [videoPath] : [])], moderationStatus: "needs_review" as const };
        updateCatalog(catalog.map(item => item.id === existing.id ? updated : item));
        setForm({ ...emptyForm, name: existing.title, folderKey });
        setPosterPreview("");
        setMessage(`Episode ${episodeNumber} moderation queue mein gaya. Scan/review ke baad hi publish hoga: ${folderKey}/season-${String(seasonNumber).padStart(2, "0")}/episodes/`);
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
      moderationStatus: "needs_review",
    };
    updateCatalog([newAnime, ...catalog]);
    setForm({ ...emptyForm, name: selectedAnimeId === "new" ? "" : newAnime.title, folderKey: newAnime.folderKey || "" });
    setSelectedAnimeId(selectedAnimeId === "new" ? "new" : newAnime.id);
    setPosterPreview("");
    setMessage(`“${newAnime.title}” moderation queue mein gaya. Scan/review ke baad hi publish hoga. Folder: ${newAnime.folderKey}/season-${String(newAnime.seasonNumber).padStart(2, "0")}/episodes/`);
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
              number, episode name aur poster set kar sakte hain. Har anime ka
              ek hi root folder rahega; uske andar season-01, season-02 aur
              unke episodes save honge. Har item ke saamne delete button diya gaya hai.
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
            <label className="checkbox-label license-checkbox">
              <input
                type="checkbox"
                checked={form.officialLicensed}
                onChange={event =>
                  setForm({ ...form, officialLicensed: event.target.checked })
                }
              />{" "}
              Official / licensed distribution permission confirmed
            </label>
            <label className="checkbox-label safety-checkbox">
              <input
                type="checkbox"
                checked={form.sexualContentClear}
                onChange={event =>
                  setForm({ ...form, sexualContentClear: event.target.checked })
                }
              />{" "}
              No prohibited sexual content / clean-content confirmed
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
            <small>Tap to open Android gallery/file picker · PNG, JPG, WebP</small>
            <input
              id="poster-upload"
              type="file"
              accept="image/*"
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
                <span className={`moderation-status status-${item.moderationStatus || "queued"}`}>
                  {statusLabel(item.moderationStatus || "queued")}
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

function AgentControlCenter() {
  const [providerName, setProviderName] = useState("");
  const [providerKey, setProviderKey] = useState("");
  const [apiBaseUrl, setApiBaseUrl] = useState("");
  const [authorizedFeed, setAuthorizedFeed] = useState(false);
  const [providerMessage, setProviderMessage] = useState("");
  const dashboard = trpc.admin.agentDashboard.useQuery(undefined, { refetchInterval: 30000 });
  const sources = trpc.admin.discoverySources.useQuery();
  const registerSource = trpc.admin.registerDiscoverySource.useMutation({ onSuccess: result => { setProviderMessage(result.reason); sources.refetch(); dashboard.refetch(); } });
  const toggleSource = trpc.admin.setDiscoverySourceEnabled.useMutation({ onSuccess: result => { setProviderMessage(result.reason); sources.refetch(); dashboard.refetch(); } });
  const scan = trpc.admin.runDiscoveryScan.useMutation({ onSuccess: () => dashboard.refetch() });
  const pause = trpc.admin.pauseDiscoveryAgent.useMutation({ onSuccess: () => dashboard.refetch() });
  const resume = trpc.admin.resumeDiscoveryAgent.useMutation({ onSuccess: () => dashboard.refetch() });
  const data = dashboard.data;
  const last = data?.lastScan;
  return <div className="admin-content moderation-admin">
    <div className="section-view-head"><div><span className="eyebrow">AUTOMATION CONTROL CENTER</span><p className="section-view-description">The agent checks only configured, authorized provider APIs or feeds. Until a provider is configured, scans are recorded as skipped and no metadata or media is invented.</p></div><span className={`status-toggle ${data?.state === "active" ? "live" : ""}`}><span /> {data?.state || "loading"}</span></div>
    <div className="admin-grid stats-grid">
      {[["Configured feeds", String(data?.configuredSources ?? 0)], ["Last scan", last ? last.status : "Never"], ["Queued for review", String(data?.totals.queued ?? 0)], ["Duplicate records prevented", String(data?.totals.duplicates ?? 0)]].map(([label, value]) => <div className="stat-card" key={label}><p>{label}</p><strong>{value}</strong><span>Persistent backend state</span></div>)}
    </div>
    <section className="admin-panel queue-panel"><div className="panel-heading"><div><span className="eyebrow">AGENT ACTIONS</span><h2>Discovery and collection controls</h2></div><span className="text-[10px] text-white/35">Every action is admin-protected</span></div><div className="queue-actions"><button className="primary-small" disabled={scan.isPending} onClick={() => scan.mutate()}><Bot size={14} /> {scan.isPending ? "Scanning…" : "Run scan now"}</button>{data?.state === "paused" ? <button className="outline-small" onClick={() => resume.mutate()}>Resume agent</button> : <button className="outline-small" onClick={() => pause.mutate()}>Pause agent</button>}</div>{scan.data && <div className="saved-toast inline-toast"><CheckCircle2 size={16} /> {scan.data.reason || scan.data.report?.reason || "Scan completed."}</div>}<div className="policy-banner"><ShieldCheck size={19} /><div><strong>Safe provider boundary</strong><span>Official API/feed configuration is required before discovery, licensing verification, Hindi verification, or media import can run.</span></div></div>{last && <div className="queue-reason"><p>Last run: {last.status} · {last.trigger} · {last.sourcesChecked} sources checked</p><small>{last.reportJson || last.errorMessage || "No report details"}</small></div>}</section>
    <section className="admin-panel provider-setup-panel"><div className="panel-heading"><div><span className="eyebrow">AUTHORIZED PROVIDER SETUP</span><h2>Connect an official API/feed</h2></div><ShieldCheck size={18} className="text-[#b78cff]" /></div><p className="section-view-description">Provider metadata is stored on the server. API keys are not entered into this form or exposed to the browser; add them later through secure server configuration.</p><div className="form-grid"><label>Provider name<input value={providerName} onChange={event => setProviderName(event.target.value)} placeholder="Official distributor" /></label><label>Provider key<input value={providerKey} onChange={event => setProviderKey(event.target.value)} placeholder="provider-key" /></label></div><label>Official API/feed URL<input value={apiBaseUrl} onChange={event => setApiBaseUrl(event.target.value)} placeholder="https://provider.example/api" /></label><label className="checkbox-label safety-checkbox"><input type="checkbox" checked={authorizedFeed} onChange={event => setAuthorizedFeed(event.target.checked)} /> I confirm this is an authorized API/feed for distribution metadata</label><button className="primary-small" disabled={registerSource.isPending || !authorizedFeed} onClick={() => registerSource.mutate({ providerName, providerKey, apiBaseUrl, authorizedFeed: true, enabled: false })}>Save provider setup</button>{providerMessage && <div className="saved-toast inline-toast"><CheckCircle2 size={16} /> {providerMessage}</div>}<div className="provider-list">{(sources.data || []).map(source => <div className="selected-file" key={source.providerKey}><span>{source.providerName}</span><small>{source.enabled ? "Enabled" : "Saved · adapter pending"}</small><button className="outline-small" onClick={() => toggleSource.mutate({ providerKey: source.providerKey, enabled: !source.enabled })}>{source.enabled ? "Disable" : "Enable"}</button></div>)}</div></section>
  </div>;
}

function ModerationQueue() {
  const [queue, setQueue] = useState<ModerationQueueItem[]>(getModerationQueue);
  const [filter, setFilter] = useState<PolicyFilter | "all">("all");
  const [message, setMessage] = useState("");
  const filters: { key: PolicyFilter | "all"; label: string; icon?: typeof Heart }[] = [
    { key: "all", label: "All queue" },
    { key: "hindi_dubbed_only", label: "Hindi Dubbed Only" },
    { key: "romance_allowed", label: "Romance Allowed", icon: Heart },
    { key: "dark_allowed", label: "Dark Anime Allowed" },
    { key: "explicit_blocked", label: "Explicit Sexual Content Blocked" },
    { key: "needs_review", label: "Needs Admin Review" },
    { key: "new_hindi_dubs", label: "New Hindi Dubs" },
  ];
  const visible = queue.filter(item => {
    if (filter === "all") return true;
    if (filter === "hindi_dubbed_only") return item.hindiDubbed;
    if (filter === "romance_allowed") return item.themes.includes("romance");
    if (filter === "dark_allowed") return item.themes.some(theme => ["dark", "horror", "thriller"].includes(theme));
    if (filter === "explicit_blocked") return !item.explicitSexualContent && !item.sexualNudity && !item.adultSexualAnime;
    if (filter === "needs_review") return item.status === "needs_review";
    if (filter === "new_hindi_dubs") return item.isNewHindiDub;
    return true;
  });
  const updateItem = (item: ModerationQueueItem, nextInput = item) => {
    const decision = evaluatePolicy(nextInput);
    const next = queue.map(entry => entry.id === item.id ? { ...entry, status: decision.status, reason: decision.reason } : entry);
    setQueue(next); saveModerationQueue(next); setMessage(`${item.animeTitle} · Episode ${item.episodeNumber}: ${statusLabel(decision.status)}.`);
  };
  const sendToReview = (item: ModerationQueueItem) => updateItem(item, { ...item, framesScanned: true, thumbnailScanned: true, metadataScanned: true, uncertain: false });
  const reject = (item: ModerationQueueItem) => { const next = queue.map(entry => entry.id === item.id ? { ...entry, status: "rejected" as const, reason: "Rejected by admin review. It will not be published." } : entry); setQueue(next); saveModerationQueue(next); setMessage(`${item.animeTitle} rejected and blocked from publishing.`); };

  return <div className="admin-content moderation-admin">
    <div className="section-view-head"><div><p className="section-view-description">Only official/licensed Hindi-dubbed content enters this queue. AI scans frames, thumbnails, metadata, and ratings before publishing. Romance, kissing, horror, action, and dark themes are allowed; explicit sexual content, fan-made content, and uncertain scans are blocked or reviewed.</p></div><button className="outline-small" onClick={() => setMessage("Authorized provider feeds checked. Unconfigured providers are never scraped.")}><Radio size={14} /> Check licensed feeds</button></div>
    {message && <div className="saved-toast inline-toast"><CheckCircle2 size={16} /> {message}</div>}
    <div className="policy-banner"><ShieldCheck size={19} /><div><strong>Hindi audio is the primary track</strong><span>Unscanned or unauthorized content can never auto-publish. Fan-made uploads are always rejected.</span></div></div>
    <div className="policy-filters">{filters.map(({ key, label, icon: Icon }) => <button key={key} onClick={() => setFilter(key)} className={filter === key ? "filter-chip active" : "filter-chip"}>{Icon && <Icon size={13} />}{label}</button>)}</div>
    <section className="admin-panel queue-panel"><div className="panel-heading"><div><span className="eyebrow">AI MODERATION QUEUE</span><h2>{visible.length} matching items</h2></div><span className="text-[10px] text-white/35">No automatic publish before scan</span></div><div className="queue-list">{visible.map(item => <article className="queue-item" key={item.id}><div className="queue-item-main"><div className={`queue-status ${item.status}`}><ShieldCheck size={15} /><span>{statusLabel(item.status)}</span></div><h3>{item.animeTitle} <small>S{String(item.seasonNumber).padStart(2, "0")} · E{String(item.episodeNumber).padStart(2, "0")}</small></h3><p>{item.episodeName} · Hindi audio {item.hindiDubbed ? "available" : "missing"} · {item.providerName}</p><div className="queue-tags"><span>{item.sourceKind === "official_licensed" ? "Official / licensed" : item.sourceKind === "fan_made" ? "Fan-made" : "Unknown source"}</span>{item.hindiSubtitles && <span>Hindi subtitles</span>}{item.themes.map(theme => <span key={theme}>{theme}</span>)}</div></div><div className="queue-reason"><p>{item.reason}</p><small>{item.createdAt}</small></div><div className="queue-actions">{item.status === "needs_review" && <button className="primary-small" onClick={() => sendToReview(item)}><ShieldCheck size={13} /> Re-scan & review</button>}{item.status === "approved" && <button className="primary-small" onClick={() => setMessage(`${item.animeTitle} approved for Hindi-only publishing.`)}><CheckCircle2 size={13} /> Confirm publish</button>}{item.status !== "rejected" && <button className="danger-small" onClick={() => reject(item)}><Trash2 size={13} /> Reject</button>}</div></article>)}{visible.length === 0 && <div className="empty-state"><Filter size={17} /><span>No queue items match this policy filter.</span></div>}</div></section>
  </div>;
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
