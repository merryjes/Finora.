"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  kind: "Income" | "Expense";
  initials: string;
  tone: string;
};

const initialTransactions: Transaction[] = [
  { id: 1, name: "Northstar Studio", category: "Design services", date: "Today, 10:42 AM", amount: 24500, kind: "Income", initials: "NS", tone: "sage" },
  { id: 2, name: "Workspace rent", category: "Office & utilities", date: "Today, 9:18 AM", amount: 12500, kind: "Expense", initials: "WR", tone: "sand" },
  { id: 3, name: "Morrow Coffee Co.", category: "Product sales", date: "Yesterday", amount: 8750, kind: "Income", initials: "MC", tone: "blue" },
  { id: 4, name: "Cloud hosting", category: "Software & tools", date: "Dec 5, 2026", amount: 1890, kind: "Expense", initials: "CH", tone: "lilac" },
  { id: 5, name: "Olive & Oak", category: "Consulting", date: "Dec 4, 2026", amount: 16200, kind: "Income", initials: "OO", tone: "peach" },
];

const navGroups = [
  { label: "WORKSPACE", items: [{ name: "Overview", icon: "grid" }, { name: "Transactions", icon: "arrows" }, { name: "Accounts", icon: "wallet" }] },
  { label: "ACCOUNTING", items: [{ name: "General journal", icon: "book" }, { name: "General ledger", icon: "layers" }, { name: "Trial balance", icon: "scale" }, { name: "Adjustments", icon: "sliders" }] },
  { label: "INSIGHTS", items: [{ name: "Reports", icon: "chart" }] },
];

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    arrows: <><path d="M7 7h13l-3-3" /><path d="m20 7-3 3" /><path d="M17 17H4l3 3" /><path d="m4 17 3-3" /></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2.5" /><path d="M3 9h18" /><path d="M16 14h2" /><path d="M6 5V4a1 1 0 0 1 1-1h11" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" /><path d="M8 7h7" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 16 9 5 9-5" /></>,
    scale: <><path d="M12 3v18M5 6h14M7 6l-4 8h8L7 6Zm10 0-4 8h8l-4-8Z" /><path d="M8 21h8" /></>,
    sliders: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
    chart: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m7 10 5 5 5-5" />,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M4 20h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };
  return <svg {...common} aria-hidden="true">{paths[name] ?? paths.grid}</svg>;
}

function money(value: number) {
  return new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(value);
}

export default function Home() {
  const [displayName, setDisplayName] = useState("Account");

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function loadUser() {
      const { data: { user }, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error || !user) {
        setDisplayName("Account");
        return;
      }

      const name =
        user.user_metadata?.full_name?.trim() ||
        user.email?.split("@")[0] ||
        "Account";

      setDisplayName(name);
    }

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  const initials = displayName
    .split(/\\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("This month");
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [formName, setFormName] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formKind, setFormKind] = useState<"Income" | "Expense">("Income");

  const filtered = useMemo(() => transactions.filter((t) => `${t.name} ${t.category} ${t.kind}`.toLowerCase().includes(query.toLowerCase())), [transactions, query]);

  function addTransaction(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const amount = Number(formAmount);
    if (!formName.trim() || !amount || amount <= 0) return;
    setTransactions((items) => [{ id: Date.now(), name: formName.trim(), category: "New transaction", date: "Just now", amount, kind: formKind, initials: formName.trim().slice(0, 2).toUpperCase(), tone: "sage" }, ...items]);
    setFormName("");
    setFormAmount("");
    setShowModal(false);
    setActive("Transactions");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("Overview")}>
          <span className="brand-mark"><span /></span>
          <span>finora<span className="brand-period">.</span></span>
        </a>
        <div className="workspace-switch">
          <div className="workspace-avatar">M</div>
          <div className="workspace-copy"><strong>Morrow & Co.</strong><span>Business workspace</span></div>
          <Icon name="down" size={15} />
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {navGroups.map((group) => <div className="nav-group" key={group.label}>
            <p className="nav-label">{group.label}</p>
            {group.items.map((item) => <button key={item.name} className={`nav-item ${active === item.name ? "active" : ""}`} onClick={() => setActive(item.name)}>
              <Icon name={item.icon} /><span>{item.name}</span>{item.name === "Transactions" && <span className="nav-count">{transactions.length}</span>}
            </button>)}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon">?</div><div><strong>Need a hand?</strong><span>Visit our help center</span></div><Icon name="chevron" size={15} /></div>
          <div className="profile-row"><div className="profile-avatar">{initials}</div><div className="profile-copy"><strong>{displayName}</strong><span>Owner</span></div><button className="icon-button" aria-label="Profile options"><Icon name="dots" /></button></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{active}</strong></div>
          <div className="top-actions">
            <label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search anything..." /></label>
            <button className="icon-button notification" aria-label="Notifications"><Icon name="bell" /><i /></button>
            <div className="top-avatar">{initials}</div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><p className="eyebrow">MONDAY, DECEMBER 7, 2026</p><h1>{active === "Overview" ? `Good morning, ${displayName.split(/\\s+/)[0]}` : active}</h1><p className="subtitle">{active === "Overview" ? "Here’s what’s happening with your business today." : `A clear view of your ${active.toLowerCase()} activity.`}</p></div>
            <div className="welcome-actions"><button className="button button-secondary" onClick={() => setPeriod(period === "This month" ? "Last month" : "This month")}><Icon name="calendar" size={16} />{period}<Icon name="down" size={14} /></button><button className="button button-primary" onClick={() => setShowModal(true)}><Icon name="plus" size={17} />New transaction</button></div>
          </div>

          <div className="metric-grid">
            <article className="metric-card"><div className="metric-top"><span>Total balance</span><span className="metric-icon green"><Icon name="wallet" /></span></div><div className="metric-value">₱284,560<span className="metric-change positive">↗ 8.2%</span></div><p>Compared to last month</p><div className="sparkline green-line"><svg viewBox="0 0 180 38" preserveAspectRatio="none"><path d="M0 30 C15 27 17 12 32 18 S55 30 68 17 S89 21 104 12 S124 18 137 9 S160 13 180 3" /></svg></div></article>
            <article className="metric-card"><div className="metric-top"><span>Total income</span><span className="metric-icon blue"><Icon name="chart" /></span></div><div className="metric-value">₱186,250<span className="metric-change positive">↗ 12.5%</span></div><p>Compared to last month</p><div className="sparkline blue-line"><svg viewBox="0 0 180 38" preserveAspectRatio="none"><path d="M0 31 C18 27 20 20 34 24 S54 12 69 18 S91 8 105 15 S127 4 141 11 S163 7 180 2" /></svg></div></article>
            <article className="metric-card"><div className="metric-top"><span>Total expenses</span><span className="metric-icon orange"><Icon name="arrows" /></span></div><div className="metric-value">₱92,840<span className="metric-change negative">↘ 3.1%</span></div><p>Compared to last month</p><div className="sparkline orange-line"><svg viewBox="0 0 180 38" preserveAspectRatio="none"><path d="M0 8 C16 13 22 5 36 16 S55 11 69 22 S88 13 104 25 S126 17 139 27 S162 22 180 34" /></svg></div></article>
            <article className="metric-card"><div className="metric-top"><span>Net profit</span><span className="metric-icon violet"><Icon name="scale" /></span></div><div className="metric-value">₱93,410<span className="metric-change positive">↗ 6.4%</span></div><p>Compared to last month</p><div className="sparkline violet-line"><svg viewBox="0 0 180 38" preserveAspectRatio="none"><path d="M0 29 C18 30 21 18 36 22 S55 8 69 15 S91 10 105 13 S127 4 141 8 S161 4 180 2" /></svg></div></article>
          </div>

          <div className="middle-grid">
            <section className="panel revenue-panel">
              <div className="panel-heading"><div><h2>Cash flow</h2><p>Income and expenses over time</p></div><button className="select-button" onClick={() => setPeriod(period === "This month" ? "Last month" : "This month")}>{period}<Icon name="down" size={14} /></button></div>
              <div className="chart-legend"><span><i className="legend-dot income-dot" />Income <b>₱186,250</b></span><span><i className="legend-dot expense-dot" />Expenses <b>₱92,840</b></span></div>
              <div className="chart-wrap"><div className="y-labels"><span>₱60k</span><span>₱40k</span><span>₱20k</span><span>₱0</span></div><div className="chart-area"><div className="grid-lines"><i /><i /><i /><i /></div><svg className="chart-svg" viewBox="0 0 660 190" preserveAspectRatio="none"><defs><linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4e806c" stopOpacity=".18" /><stop offset="100%" stopColor="#4e806c" stopOpacity="0" /></linearGradient></defs><path className="area-income" d="M0 135 C40 120 45 80 95 96 S150 118 190 77 S245 88 285 61 S340 85 380 53 S435 66 475 35 S530 63 570 28 S625 40 660 13 L660 190 L0 190Z" /><path className="line-income" d="M0 135 C40 120 45 80 95 96 S150 118 190 77 S245 88 285 61 S340 85 380 53 S435 66 475 35 S530 63 570 28 S625 40 660 13" /><path className="line-expense" d="M0 165 C45 150 50 158 95 143 S145 158 190 135 S240 145 285 126 S340 139 380 119 S430 135 475 109 S525 122 570 103 S620 113 660 91" /></svg><div className="x-labels"><span>Dec 1</span><span>Dec 5</span><span>Dec 10</span><span>Dec 15</span><span>Dec 20</span><span>Dec 25</span><span>Dec 31</span></div></div></div>
            </section>
            <section className="panel breakdown-panel">
              <div className="panel-heading"><div><h2>Spending breakdown</h2><p>Where your money goes</p></div><button className="more-button" aria-label="More options"><Icon name="dots" /></button></div>
              <div className="donut-area"><div className="donut"><div className="donut-center"><strong>₱92.8k</strong><span>Total spent</span></div></div></div>
              <div className="breakdown-list"><div><span><i className="break-dot b1" />Operations</span><strong>42%</strong></div><div><span><i className="break-dot b2" />People</span><strong>28%</strong></div><div><span><i className="break-dot b3" />Software</span><strong>18%</strong></div><div><span><i className="break-dot b4" />Other</span><strong>12%</strong></div></div>
            </section>
          </div>

          <section className="panel transactions-panel">
            <div className="panel-heading transaction-heading"><div><h2>Recent transactions</h2><p>Your latest business activity</p></div><button className="text-button" onClick={() => setActive("Transactions")}>View all <Icon name="chevron" size={15} /></button></div>
            <div className="table-scroll"><table><thead><tr><th>DESCRIPTION</th><th>DATE</th><th>CATEGORY</th><th>AMOUNT</th><th>STATUS</th><th /></tr></thead><tbody>
              {filtered.slice(0, 5).map((t) => <tr key={t.id}><td><div className="transaction-name"><span className={`transaction-avatar ${t.tone}`}>{t.initials}</span><strong>{t.name}</strong></div></td><td className="muted-cell">{t.date}</td><td className="muted-cell">{t.category}</td><td className={`amount-cell ${t.kind === "Income" ? "income-amount" : ""}`}>{t.kind === "Income" ? "+" : "−"}{money(t.amount)}</td><td><span className="status-pill">Completed</span></td><td><button className="more-button" aria-label={`Options for ${t.name}`}><Icon name="dots" size={17} /></button></td></tr>)}
              {filtered.length === 0 && <tr><td colSpan={6} className="empty-state">No transactions match “{query}”.</td></tr>}
            </tbody></table></div>
          </section>
          <footer className="footer"><span>© 2026 Finora, Inc.</span><span>Made for clearer business finances.</span><span><i className="online-dot" /> All systems operational</span></footer>
        </div>
      </section>

      {showModal && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}><form className="transaction-modal" onSubmit={addTransaction}><div className="modal-heading"><div><p className="eyebrow">QUICK ENTRY</p><h2>New transaction</h2></div><button type="button" className="icon-button" onClick={() => setShowModal(false)} aria-label="Close"><Icon name="close" /></button></div><label>Description<input autoFocus value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="e.g. Client payment" required /></label><label>Amount (PHP)<input type="number" min="1" step="0.01" value={formAmount} onChange={(e) => setFormAmount(e.target.value)} placeholder="0.00" required /></label><label>Transaction type<select value={formKind} onChange={(e) => setFormKind(e.target.value as "Income" | "Expense")}><option>Income</option><option>Expense</option></select></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="button button-primary">Add transaction</button></div><p className="demo-note">Demo entry only — this is sample website data, not connected to your accounting database yet.</p></form></div>}
    </main>
  );
}
