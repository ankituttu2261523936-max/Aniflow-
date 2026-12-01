import { useEffect, useState } from "react";
import { ArrowRight, CalendarClock, ChevronRight, CirclePlay, Clock3, Play, Plus, Radio, Sparkles, Volume2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { AppShell, AnimeCard, LivePill, SectionHeading } from "@/components/StreamingUI";
import { continueWatching, heroAnime, hindiDubbed, latestEpisodes, liveShows, popular, trending } from "@/data/catalog";

function Intro() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => setVisible(false), 1450); return () => window.clearTimeout(timer); }, []);
  if (!visible) return null;
  return <div className="intro-screen"><div className="intro-orb" /><div className="intro-content"><span className="logo-mark intro-logo"><span className="logo-play" /></span><div className="intro-wordmark">ANIFLOW</div><div className="intro-loader"><span /></div><p>THE NIGHT IS LIVE</p></div></div>;
}

function Rail({ title, eyebrow, items, href, showProgress = false }: { title: string; eyebrow?: string; items: typeof trending; href?: string; showProgress?: boolean }) {
  return <section className="content-section"><SectionHeading title={title} eyebrow={eyebrow} href={href} /><div className="rail">{items.map(anime => <AnimeCard key={anime.id} anime={anime} showProgress={showProgress} />)}</div></section>;
}

export default function Home() {
  const [, navigate] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  return <>
    <Intro />
    <AppShell searchOpen={searchOpen} setSearchOpen={setSearchOpen}>
      <section className="hero-wrap">
        <div className="hero-art" style={{ backgroundImage: `url(${heroAnime.image})` }} />
        <div className="hero-vignette" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow"><Sparkles size={12} /> ANIFLOW ORIGINAL</span>
          <h1>{heroAnime.title.split("\n").map((line, index) => <span key={line} className={index === 1 ? "hero-accent" : ""}>{line}</span>)}</h1>
          <div className="hero-meta">{heroAnime.meta.map((item, index) => <span key={item} className={index === 3 ? "quality-chip" : ""}>{index > 0 && index < 3 && <i />} {item}</span>)}</div>
          <p>{heroAnime.description}</p>
          <div className="hero-actions"><button className="primary-cta" onClick={() => navigate("/watch/neon-ronin")}><Play size={16} fill="currentColor" /> Start watching</button><button className="ghost-cta"><Plus size={17} /> My list</button></div>
        </div>
        <div className="hero-side-note"><span className="vertical-label">STREAM 01 / 12</span><span className="hero-scroll-line" /></div>
        <div className="hero-bottom-fade" />
      </section>

      <div className="home-body">
        <section className="live-strip content-section">
          <div className="live-strip-head"><div><LivePill /><h2>The night is live.</h2><p>Hand-picked streams and premieres, all in one place.</p></div><Link href="/live" className="view-all">Open live room <ArrowRight size={14} /></Link></div>
          <div className="live-grid">{liveShows.map((show, index) => <Link href="/live" key={show.title} className={`live-card ${index === 0 ? "featured-live" : ""}`} style={{ "--live-color": show.color } as React.CSSProperties}><div className="live-card-signal"><Radio size={17} /><span>{show.time}</span></div><div><h3>{show.title}</h3><p>{show.detail}</p></div><ChevronRight size={17} className="ml-auto text-white/25" /></Link>)}</div>
        </section>

        <Rail title="Trending now" eyebrow="CURATED FOR YOU" items={trending} href="/browse" />
        <Rail title="Latest Hindi dubbed" eyebrow="YOUR LANGUAGE, YOUR MOMENT" items={hindiDubbed} href="/browse" />

        <section className="content-section split-feature">
          <div><SectionHeading title="Recently uploaded" eyebrow="JUST DROPPED" /><div className="episode-stack">{latestEpisodes.slice(0, 3).map((anime, index) => <Link href={`/watch/${anime.id}`} className="episode-row" key={anime.id}><span className="episode-number">0{index + 1}</span><img src={anime.art} alt="" /><div className="min-w-0"><h3>{anime.title}</h3><p>{anime.subtitle}</p></div><span className="episode-time">{index === 0 ? "24m" : index === 1 ? "22m" : "25m"}</span><CirclePlay size={17} className="text-white/35" /></Link>)}</div></div>
          <div className="upcoming-panel"><div className="flex items-center justify-between"><span className="eyebrow">UP NEXT</span><CalendarClock size={17} className="text-[#b78cff]" /></div><h3>Moonlit Circuit</h3><p>Season 01 · Episode 07</p><div className="countdown"><Clock3 size={16} /><span>Tomorrow at 20:00</span></div><button className="remind-button"><Plus size={15} /> Remind me</button></div>
        </section>

        <Rail title="Popular on AniFlow" eyebrow="COMMUNITY FAVORITES" items={popular} href="/browse" />
        <Rail title="Continue watching" eyebrow="PICK UP WHERE YOU LEFT OFF" items={continueWatching} showProgress href="/browse" />
      </div>
      <footer className="site-footer"><div><LogoMark /><p>Stories for the hours that matter.</p></div><div className="footer-links"><span>About</span><span>Help center</span><span>Content policy</span><span>© 2026 AniFlow</span></div></footer>
    </AppShell>
  </>;
}

function LogoMark() { return <div className="footer-logo"><span className="logo-mark"><span className="logo-play" /></span><span>ANIFLOW</span></div>; }
