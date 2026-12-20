import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BriefcaseBusiness, CalendarClock, CheckCircle2, ChevronDown, CircleHelp, ClipboardList, Compass, LayoutDashboard, ListFilter, Plus, Search, TrendingUp, X, RefreshCw } from 'lucide-react';
import { api } from './api.js';
import { statuses, formatDate, today, isActive, stageClass } from './utils.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import ApplicationTable from './components/ApplicationTable.jsx';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All stages');
  const [sort, setSort] = useState('Newest first');
  const [view, setView] = useState('Overview');
  const [editor, setEditor] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState('');
  const [help, setHelp] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true); setError('');
    try { setApplications(await api.list()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const counts = useMemo(() => Object.fromEntries(statuses.map(stage => [stage, applications.filter(a => a.status === stage).length])), [applications]);
  const followUps = useMemo(() => applications.filter(a => a.followUpDate && isActive(a)).sort((a, b) => a.followUpDate.localeCompare(b.followUpDate)), [applications]);
  const items = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const result = applications.filter(a => (status === 'All stages' || a.status === status) && (view !== 'Follow-ups' || (a.followUpDate && isActive(a))) && (!needle || [a.company, a.role, a.location].some(v => v.toLowerCase().includes(needle))));
    return result.sort((a, b) => sort === 'Company A–Z' ? a.company.localeCompare(b.company) : sort === 'Oldest first' ? a.dateApplied.localeCompare(b.dateApplied) : b.dateApplied.localeCompare(a.dateApplied));
  }, [applications, status, search, sort, view]);

  const newApplication = () => setEditor({ application: null });
  const selectView = next => { setView(next); setStatus('All stages'); setSearch(''); };
  async function save(form) {
    const original = editor.application;
    const saved = original ? await api.update(original._id, form) : await api.create(form);
    setApplications(previous => original ? previous.map(a => a._id === saved._id ? saved : a) : [saved, ...previous]);
    setNotice(original ? 'Application updated.' : 'Application added.');
  }
  async function remove() {
    await api.remove(deleting._id);
    setApplications(previous => previous.filter(a => a._id !== deleting._id));
    setNotice('Application deleted.');
  }
  const stats = [
    { label: 'Total applications', number: applications.length, icon: BriefcaseBusiness, color: 'green', detail: 'All tracked opportunities' },
    { label: 'In progress', number: counts.Applied + counts.Assessment + counts.Interview, icon: TrendingUp, color: 'blue', detail: 'Applied, assessment, interview' },
    { label: 'Interviews', number: counts.Interview, icon: CalendarClock, color: 'purple', detail: 'Current interview stage' },
    { label: 'Offers received', number: counts.Offer, icon: CheckCircle2, color: 'amber', detail: 'Successful outcomes' }
  ];
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Compass size={24}/></div><div><strong>PlacementPilot</strong><span>Career workspace</span></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{[{ title: 'Overview', Icon: LayoutDashboard }, { title: 'Applications', Icon: ClipboardList }, { title: 'Follow-ups', Icon: CalendarClock }].map(({ title, Icon }) => <button key={title} onClick={() => selectView(title)} className={view === title ? 'nav-item active' : 'nav-item'}><Icon size={19}/>{title}{title === 'Follow-ups' && followUps.length > 0 && <span className="nav-count">{followUps.length}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item" onClick={() => setHelp(!help)}><CircleHelp size={19}/> How it works</button>{help && <div className="help-text">Add applications, update their stage, and use follow-up dates to plan your next action.</div>}</div>
    </aside>
    <main>
      <header className="topbar"><div><span className="breadcrumb">Workspace <ChevronDown size={13}/> {view}</span></div><div className="topbar-right"><span className="today">{formatDate(today())}</span><div className="avatar" aria-label="Personal workspace">PP</div></div></header>
      <div className="content">
        <div className="page-heading"><div><h1>{view === 'Overview' ? 'Your career dashboard' : view === 'Applications' ? 'All applications' : 'Upcoming follow-ups'}</h1><p>{view === 'Overview' ? 'Track your applications and stay ready for what comes next.' : view === 'Applications' ? 'Manage every opportunity in your pipeline.' : 'Keep track of active applications that need your attention.'}</p></div><button className="button primary" onClick={newApplication}><Plus size={19}/> Add application</button></div>
        {notice && <div className="notice" role="status"><CheckCircle2 size={18}/> {notice}<button className="icon-button" onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={16}/></button></div>}
        {error && <div className="error-banner app-error" role="alert">{error}<button className="button secondary" onClick={refresh}><RefreshCw size={14}/> Retry</button></div>}
        {loading ? <div className="loading" role="status">Loading applications…</div> : !error && <>
          {view === 'Overview' && <>
            <section className="stats-grid">{stats.map(({ label, number, icon: Icon, color, detail }) => <article className="stat-card" key={label}><div className="stat-top"><span>{label}</span><div className={'stat-icon ' + color}><Icon size={19}/></div></div><strong className="stat-number">{number}</strong><span className="stat-detail">{detail}</span></article>)}</section>
            <section className="overview-grid">
              <article className="panel pipeline"><h2>Application pipeline</h2><p>Breakdown by current stage</p><div className="pipeline-bars">{statuses.map(stage => <button className="pipeline-row" key={stage} onClick={() => { setView('Applications'); setStatus(stage); setSearch(''); }}><span>{stage}</span><div className="track"><div className={'bar ' + stageClass(stage)} style={{ width: (applications.length ? counts[stage] / applications.length * 100 : 0) + '%' }}/></div><strong>{counts[stage]}</strong></button>)}</div></article>
              <article className="panel followups"><div className="panel-title"><div><h2>Next actions</h2><p>Follow-up reminders</p></div><button className="text-button" onClick={() => selectView('Follow-ups')}>View all <ArrowUpRight size={15}/></button></div>
                {followUps.length ? <div className="followup-list">{followUps.slice(0, 3).map(app => <button className="followup-item" key={app._id} onClick={() => setEditor({ application: app })}><div className="date-icon"><CalendarClock size={18}/></div><div><strong>{app.company}</strong><span>{app.role}</span></div><time className={app.followUpDate < today() ? 'overdue' : ''}>{app.followUpDate < today() ? 'Overdue · ' : ''}{formatDate(app.followUpDate)}</time></button>)}</div> : <div className="no-followup"><CalendarClock size={22}/><p>No follow-ups scheduled yet.</p></div>}
              </article>
            </section>
          </>}
          <section className="panel applications"><div className="panel-title table-heading"><div><h2>{view === 'Follow-ups' ? 'Active follow-ups' : 'Applications'}</h2><p>{items.length} {items.length === 1 ? 'application' : 'applications'} shown</p></div></div>
            <div className="toolbar"><label className="search"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company, role or location" aria-label="Search applications"/></label><label className="filter"><ListFilter size={17}/><select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by stage"><option>All stages</option>{statuses.map(stage => <option key={stage}>{stage}</option>)}</select></label><label className="filter"><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort applications"><option>Newest first</option><option>Oldest first</option><option>Company A–Z</option></select></label>{(search || status !== 'All stages') && <button className="text-button" onClick={() => { setSearch(''); setStatus('All stages'); }}>Clear filters</button>}</div>
            <ApplicationTable rows={items} onEdit={application => setEditor({ application })} onDelete={setDeleting} onAdd={newApplication} filtered={Boolean(search || status !== 'All stages' || view === 'Follow-ups')}/>
          </section>
        </>}
        <footer>PlacementPilot · Personal application tracker</footer>
      </div>
    </main>
    {editor && <ApplicationForm application={editor.application} onClose={() => setEditor(null)} onSave={save}/>}
    {deleting && <ConfirmDialog application={deleting} onClose={() => setDeleting(null)} onConfirm={remove}/>}
  </div>;
}
