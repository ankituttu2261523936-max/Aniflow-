import { Link, useLocation } from "wouter";
import { Bell, ChevronRight, CirclePlay, Compass, Flame, Home, LayoutDashboard, ListVideo, Radio, Search, Sparkles, UserRound, X } from "lucide-react";
import { Anime } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 group" aria-label="AniFlow home">
      <span className="logo-mark"><span className="logo-play" /></span>
      {!compact && <span className="text-[15px] font-black tracking-[0.22em] text-white">ANIFLOW</span>}
    </Link>
  );
}

export function AppShell({ children, searchOpen, setSearchOpen }: { children: React.ReactNode; searchOpen?: boolean; setSearchOpen?: (open: boolean) => void }) {
  const [location] = useLocation();
  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/browse", label: "Browse", icon: Compass },
    { href: "/live", label: "Live", icon: Radio },
    { href: "/admin", label: "Manage", icon: LayoutDashboard },
  ];
  return (
    <div className="min-h-screen bg-[#0b0b11] text-white overflow-x-hidden">
      <header className="topbar">
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
          {links.slice(0, 3).map(({ href, label }) => <Link key={href} href={href} className={cn("transition-colors hover:text-white", location === href && "text-white")}>{label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <button onClick={() => setSearchOpen?.(!searchOpen)} aria-label="Search" className="icon-button"><Search size={17} /></button>
          <button aria-label="Notifications" className="icon-button relative"><Bell size={17} /><span className="notification-dot" /></button>
          <button className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-semibold text-white/80"><span className="avatar">AK</span> Ankit</button>
        </div>
      </header>
      {searchOpen && <div className="search-drawer"><Search size={17} className="text-white/35" /><input autoFocus placeholder="Search series, genres, episodes..." /><button onClick={() => setSearchOpen?.(false)} aria-label="Close search"><X size={17} /></button></div>}
      <main>{children}</main>
      <nav className="mobile-nav lg:hidden">
        {links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={cn("mobile-nav-item", location === href && "active")}><Icon size={18} /><span>{label}</span></Link>)}
      </nav>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, href }: { eyebrow?: string; title: string; href?: string }) {
  return <div className="section-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>{href && <Link href={href} className="view-all">View all <ChevronRight size={14} /></Link>}</div>;
}

export function AnimeCard({ anime, compact = false, showProgress = false }: { anime: Anime; compact?: boolean; showProgress?: boolean }) {
  return <Link href={`/watch/${anime.id}`} className={cn("anime-card group", compact && "compact") }>
    <div className="poster" style={{ background: `linear-gradient(145deg, ${anime.tone}, #15151e 78%)` }}>
      <img src={anime.art} alt="" loading="lazy" />
      <div className="poster-shade" />
      <span className="poster-badge">{anime.badge || (anime.dubbed ? "HINDI" : "HD")}</span>
      <span className="play-hover"><CirclePlay size={18} fill="currentColor" /></span>
      {showProgress && anime.progress !== undefined && <span className="card-progress"><span style={{ width: `${anime.progress}%` }} /></span>}
    </div>
    <div className="pt-3 px-0.5"><div className="flex items-center justify-between gap-2"><h3 className="truncate text-[13px] font-bold text-white/90">{anime.title}</h3><span className="rating">★ {anime.rating}</span></div><p className="truncate pt-1 text-[11px] text-white/38">{anime.subtitle}</p></div>
  </Link>;
}

export function LivePill({ children = "LIVE NOW" }: { children?: React.ReactNode }) { return <span className="live-pill"><span className="live-pulse" />{children}</span>; }

export function EmptyState({ title, detail }: { title: string; detail: string }) { return <div className="empty-state"><Sparkles size={19} /><div><p className="font-bold text-white/80">{title}</p><p className="text-xs text-white/40">{detail}</p></div></div>; }
