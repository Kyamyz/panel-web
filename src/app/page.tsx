"use client";

import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, ChevronDown, ChevronRight,
  CircleHelp, Cloud, Cpu, CreditCard, Gamepad2, HardDrive, LayoutDashboard,
  LifeBuoy, Menu, MoreHorizontal, Plus, Search, Server, Settings2, ShieldCheck,
  Sparkles, Wallet, X, Zap
} from "lucide-react";

const servers = [
  { name: "survival-world", type: "Minecraft Java", plan: "4 GB RAM · 2 vCPU", status: "Online", icon: "⛏", color: "blue" },
  { name: "discord-bot-01", type: "Node.js Application", plan: "1 GB RAM · 1 vCPU", status: "Online", icon: "⌘", color: "violet" },
  { name: "website-staging", type: "Python Application", plan: "2 GB RAM · 2 vCPU", status: "Offline", icon: "◈", color: "cyan" }
];

const activity = [
  { title: "Server created", detail: "survival-world", time: "2 jam lalu", icon: Plus },
  { title: "Server restarted", detail: "discord-bot-01", time: "5 jam lalu", icon: Zap },
  { title: "Saldo ditambahkan", detail: "Top up · Rp 50.000", time: "Kemarin", icon: Wallet }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [serverName, setServerName] = useState("");
  const [serverType, setServerType] = useState("Minecraft Java");
  const [packageName, setPackageName] = useState("Standard · 4 GB RAM / 2 Core");
  const [notice, setNotice] = useState("");

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  }

  function submitCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!serverName.trim()) return;
    setCreateOpen(false);
    notify("Form tersimpan sebagai preview. Integrasi panel akan diaktifkan pada tahap backend.");
    setServerName("");
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar glass ${menuOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#"><span className="brand-mark"><Cloud size={21} /></span><span>nova<span className="brand-accent">panel</span></span></a>
        <div className="workspace-switch"><span className="workspace-avatar">N</span><span className="workspace-copy"><b>Nova Workspace</b><small>Personal account</small></span><ChevronDown size={15} /></div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav">
          <a className="nav-item active" href="#overview"><LayoutDashboard size={17} />Overview</a>
          <a className="nav-item" href="#servers"><Server size={17} />My servers<span className="nav-count">8</span></a>
          <a className="nav-item" href="#activity"><Activity size={17} />Activity</a>
          <a className="nav-item" href="#billing"><CreditCard size={17} />Billing</a>
        </nav>
        <div className="nav-label nav-label-gap">PREFERENCES</div>
        <nav className="side-nav">
          <a className="nav-item" href="#settings"><Settings2 size={17} />Settings</a>
          <a className="nav-item" href="#help"><LifeBuoy size={17} />Help center</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card"><div className="support-icon"><ShieldCheck size={17} /></div><b>Your servers are protected</b><p>Infrastructure status is looking healthy.</p><a href="#status">View system status <ArrowUpRight size={13} /></a></div>
          <div className="profile-row"><div className="profile-avatar">NS</div><div className="profile-copy"><b>Nova User</b><small>Free account</small></div><MoreHorizontal size={19} /></div>
        </div>
      </aside>

      <main className="main-area" id="overview">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
          <div className="breadcrumb">Workspace <ChevronRight size={14} /> <b>Overview</b></div>
          <div className="top-actions"><div className="search-box"><Search size={15} /><span>Search anything...</span><kbd>⌘ K</kbd></div><button className="icon-button" aria-label="Notifications" onClick={() => notify("Belum ada notifikasi baru.")}><Bell size={17} /><i /></button><div className="top-avatar">NS</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="overline"><span className="overline-line" /> CONTROL CENTER <span className="version-tag">V1.0</span></div><h1>Good afternoon,<br /><span>let’s build something.</span></h1><p className="intro">Semua server dan resource kamu, dalam satu tempat yang simpel.</p></div>
            <div className="hero-visual" aria-hidden="true"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-core"><Cloud size={43} strokeWidth={1.2} /></div><span className="hero-spark spark-a">✦</span><span className="hero-spark spark-b">✧</span></div>
          </section>

          <section className="quick-row"><div className="system-pill"><span className="pulse-dot" /> All systems operational</div><span className="updated-label">Last updated just now</span><button className="primary-button" onClick={() => setCreateOpen(true)}><Plus size={17} /> Create server</button></section>

          <section className="stats-grid">
            <article className="stat-card glass"><div className="stat-heading">Total servers <span className="stat-icon indigo"><Server size={17} /></span></div><div className="stat-value">08</div><div className="stat-foot"><span className="trend"><ArrowUpRight size={13} /> 2</span> servers this month</div></article>
            <article className="stat-card glass"><div className="stat-heading">Active servers <span className="stat-icon mint"><Activity size={17} /></span></div><div className="stat-value">06</div><div className="stat-foot"><span className="live-dot" /> 6 servers running</div></article>
            <article className="stat-card glass"><div className="stat-heading">Memory allocated <span className="stat-icon purple"><HardDrive size={17} /></span></div><div className="stat-value">12.5<span className="unit">GB</span></div><div className="stat-foot">of 32 GB available</div><div className="progress-track"><span style={{ width: "39%" }} /></div></article>
            <article className="stat-card glass"><div className="stat-heading">Account balance <span className="stat-icon gold"><Wallet size={17} /></span></div><div className="stat-value money">Rp 75.000</div><div className="stat-foot">Available to use</div></article>
          </section>

          <div className="dashboard-grid">
            <section className="panel glass" id="servers">
              <div className="panel-heading"><div><h2>Your servers</h2><p>Manage and monitor your instances.</p></div><button className="subtle-button" onClick={() => notify("Halaman semua server akan tersedia setelah routing dibuat.")}>View all <ArrowUpRight size={14} /></button></div>
              <div className="server-table">
                {servers.map((server) => <div className="server-row" key={server.name}><div className={`server-type-icon ${server.color}`}>{server.icon}</div><div className="server-main"><b>{server.name}</b><span>{server.type} <i /> {server.plan}</span></div><span className={`status-badge ${server.status === "Offline" ? "offline" : ""}`}><i />{server.status}</span><button className="row-more" aria-label={`More options for ${server.name}`} onClick={() => notify(`Aksi untuk ${server.name} akan tersedia setelah API terhubung.`)}><MoreHorizontal size={19} /></button></div>)}
              </div>
              <div className="panel-footer"><span>Showing 3 of 8 servers</span><button onClick={() => notify("Pagination akan diaktifkan pada halaman My Servers.")}>See all servers <ChevronRight size={14} /></button></div>
            </section>

            <div className="right-column">
              <section className="balance-card glass" id="billing"><div className="balance-top"><span>AVAILABLE BALANCE</span><span className="balance-chip"><Wallet size={13} /> Wallet</span></div><div className="balance-value">Rp 75.000</div><div className="balance-caption">Your current account credit</div><div className="balance-actions"><button onClick={() => notify("Integrasi payment gateway belum diaktifkan.")}><Plus size={15} /> Top up balance</button><button className="balance-more" aria-label="More balance options" onClick={() => notify("Detail saldo akan tersedia di menu Billing.")}><MoreHorizontal size={18} /></button></div><div className="balance-glow" /></section>
              <section className="panel glass activity-panel" id="activity"><div className="panel-heading"><div><h2>Recent activity</h2><p>Latest account updates.</p></div><button className="icon-button small" aria-label="Activity help" onClick={() => notify("Aktivitas akun terbaru.")}><CircleHelp size={16} /></button></div><div className="activity-list">{activity.map((item) => { const Icon = item.icon; return <div className="activity-row" key={item.title}><div className="activity-icon"><Icon size={15} /></div><div className="activity-copy"><b>{item.title}</b><span>{item.detail}</span></div><time>{item.time}</time></div>; })}</div></section>
            </div>
          </div>
          <footer className="footer"><span>© 2026 NovaPanel. Crafted for your next idea.</span><span><span className="footer-dot" /> Infrastructure status <b>Operational</b></span></footer>
        </div>
      </main>

      {createOpen && <div className="modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false); }}><form className="create-modal glass" onSubmit={submitCreate}><div className="modal-heading"><div><span className="modal-kicker">NEW INSTANCE</span><h2>Create a server</h2></div><button type="button" className="icon-button" onClick={() => setCreateOpen(false)} aria-label="Close"><X size={18} /></button></div><p className="modal-description">Pilih konfigurasi awal untuk server baru kamu.</p><label className="form-field"><span>Server name</span><input value={serverName} onChange={(event) => setServerName(event.target.value)} placeholder="my-awesome-server" required minLength={3} maxLength={32} /></label><label className="form-field"><span>Server software</span><select value={serverType} onChange={(event) => setServerType(event.target.value)}><option>Minecraft Java</option><option>Node.js</option><option>Python</option><option>Generic application</option></select></label><label className="form-field"><span>Resource package</span><select value={packageName} onChange={(event) => setPackageName(event.target.value)}><option>Starter · 2 GB RAM / 1 Core</option><option>Standard · 4 GB RAM / 2 Core</option><option>Pro · 8 GB RAM / 4 Core</option></select></label><div className="modal-note"><ShieldCheck size={16} /><span>Server creation requires a connected Pterodactyl backend. This is a UI preview for v1.</span></div><button className="primary-button modal-submit" type="submit"><Sparkles size={16} /> Continue <ArrowUpRight size={15} /></button></form></div>}
      {notice && <div className="toast"><Zap size={15} />{notice}</div>}
    </div>
  );
}