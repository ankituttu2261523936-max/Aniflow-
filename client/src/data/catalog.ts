export type Anime = {
  id: string;
  title: string;
  subtitle: string;
  genre: string;
  year: string;
  rating: string;
  episodes: number;
  art: string;
  tone: string;
  badge?: string;
  progress?: number;
  dubbed?: boolean;
  upcoming?: string;
};

export const heroAnime = {
  id: "neon-ronin",
  eyebrow: "NEW ORIGINAL SERIES",
  title: "NEON\nRONIN",
  description:
    "In a city where memories are currency, a disgraced courier draws one last blade for the girl who forgot her name.",
  meta: ["2026", "Action", "Sci-fi", "4K"],
  image: "/manus-storage/public/async-images/6Z4LdtJXuKbKMnejFtk8y0/image-1.webp",
};

export const liveShows = [
  { title: "AniFlow After Dark", detail: "Live premiere · 12.4K watching", time: "LIVE", color: "#b78cff" },
  { title: "Midnight Manga Club", detail: "Starts in 02:18:42", time: "22:00", color: "#f5a36a" },
  { title: "Studio Orbit Q&A", detail: "Tomorrow · guest reveal", time: "20:30", color: "#74d6c1" },
];

export const trending: Anime[] = [
  { id: "neon-ronin", title: "Neon Ronin", subtitle: "The city remembers", genre: "Action", year: "2026", rating: "9.4", episodes: 12, art: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80", tone: "#6c4fd4", badge: "#1 IN LIVE" },
  { id: "paper-moons", title: "Paper Moons", subtitle: "A softer kind of magic", genre: "Fantasy", year: "2025", rating: "8.9", episodes: 24, art: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80", tone: "#d1708c", badge: "TRENDING" },
  { id: "orbital-seven", title: "Orbital Seven", subtitle: "No signal. No way home.", genre: "Sci-fi", year: "2026", rating: "9.1", episodes: 8, art: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=900&q=80", tone: "#315f96" },
  { id: "salt-and-ember", title: "Salt & Ember", subtitle: "The sea keeps score", genre: "Drama", year: "2024", rating: "8.7", episodes: 13, art: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80", tone: "#e27b63" },
  { id: "foxglove", title: "Foxglove", subtitle: "Every forest has a secret", genre: "Mystery", year: "2025", rating: "8.6", episodes: 10, art: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80", tone: "#335e45" },
];

export const hindiDubbed: Anime[] = [
  { id: "skyward", title: "Skyward", subtitle: "Hindi audio available", genre: "Adventure", year: "2025", rating: "8.8", episodes: 16, art: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80", tone: "#d28a4b", dubbed: true },
  { id: "moonlit-circuit", title: "Moonlit Circuit", subtitle: "Hindi audio available", genre: "Thriller", year: "2026", rating: "9.0", episodes: 6, art: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80", tone: "#6454a6", dubbed: true },
  { id: "paper-moons", title: "Paper Moons", subtitle: "Hindi audio available", genre: "Fantasy", year: "2025", rating: "8.9", episodes: 24, art: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80", tone: "#ca7396", dubbed: true },
  { id: "afterglow", title: "Afterglow", subtitle: "Hindi audio available", genre: "Romance", year: "2024", rating: "8.5", episodes: 12, art: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80", tone: "#ea8768", dubbed: true },
];

export const latestEpisodes: Anime[] = [
  { id: "neon-ronin-ep4", title: "Neon Ronin", subtitle: "Episode 04 · The borrowed sky", genre: "Action", year: "New", rating: "9.6", episodes: 4, art: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80", tone: "#6755c9", progress: 78 },
  { id: "orbital-seven-ep8", title: "Orbital Seven", subtitle: "Episode 08 · Perigee", genre: "Sci-fi", year: "New", rating: "9.2", episodes: 8, art: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=900&q=80", tone: "#3a6ea5", progress: 42 },
  { id: "salt-ember-ep13", title: "Salt & Ember", subtitle: "Episode 13 · Undertow", genre: "Drama", year: "New", rating: "8.8", episodes: 13, art: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80", tone: "#d5775c" },
  { id: "foxglove-ep10", title: "Foxglove", subtitle: "Episode 10 · A door in the moss", genre: "Mystery", year: "New", rating: "8.9", episodes: 10, art: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80", tone: "#41644e" },
];

export const popular = [trending[1], trending[3], hindiDubbed[0], trending[4]];
export const continueWatching = [latestEpisodes[0], latestEpisodes[1], hindiDubbed[3]];

export const allAnime = [...trending, ...hindiDubbed.filter(item => !trending.some(t => t.id === item.id)), ...latestEpisodes].filter((item, index, list) => list.findIndex(other => other.id === item.id) === index);
