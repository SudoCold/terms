import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownAZ, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, BookOpen, BriefcaseBusiness, Calculator, ChartNoAxesCombined, Check, ChevronRight, Clock3, GraduationCap, Handshake, Landmark, Layers3, Megaphone, Rocket, RotateCcw, Search, Shuffle, Sparkles, TrendingUp, UsersRound, X } from 'lucide-react';
import { categories, dailyTerm, filterTerms, slugify, terms } from './data/terms.js';
import { readIds, readVisitedIds, writeIds } from './storage.js';
import { randomTermIds } from './learning.js';
import { version } from '../package.json';

const categoryIcons = { Finance: TrendingUp, Business: BriefcaseBusiness, MBA: GraduationCap, Accounting: Calculator, Investing: ChartNoAxesCombined, Management: UsersRound, Sales: Handshake, Marketing: Megaphone, 'Board of Directors Essentials': Landmark, 'Venture Capital': Rocket };
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const descriptions = {
  library: ['Big ideas.', 'Clear definitions.', 'Build your business vocabulary across ten subjects, from finance and accounting to board governance and venture capital.'],
  saved: ['Good ideas.', 'Worth keeping.', 'Your personal collection of concepts to come back to.'],
  recent: ['Keep learning.', 'Pick up here.', 'A little reminder of the ideas you’ve explored recently.'],
  random: ['Ten little ideas.', 'A fresh perspective.', 'Explore up to ten unopened terms at your own pace. Your set stays here until you shuffle.'],
};
const pageLabels = { library: 'All terms', saved: 'Saved terms', recent: 'Recently viewed', random: 'Random 10' };
const termHref = (id, view) => `#/term/${id}?from=${view}`;

function useRoute() {
  const [route, setRoute] = useState(() => location.hash.slice(1) || '/library');
  useEffect(() => {
    const handler = () => setRoute(location.hash.slice(1) || '/library');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  return route;
}

function BookArt() {
  return <svg className="book-art" viewBox="0 0 320 210" fill="none" aria-hidden="true">
    <ellipse cx="171" cy="113" rx="125" ry="76" stroke="currentColor" strokeDasharray="3 6" opacity=".2" transform="rotate(-18 171 113)" />
    <ellipse cx="169" cy="171" rx="98" ry="11" fill="#7053c1" opacity=".07" />
    <path d="m71 133 110-31 82 38-109 33-83-40Z" fill="#ded7ef" stroke="#9e8abe" />
    <path d="m71 133 83 40v12l-83-40v-12Z" fill="#b9a7da" stroke="#9e8abe" />
    <path d="m154 173 109-33v12l-109 33v-12Z" fill="#f8f6fc" stroke="#9e8abe" />
    <path d="m163 177 90-27m-90 31 90-27" stroke="#ded7ef" />
    <path d="m83 109 100-29 71 33-100 31-71-35Z" fill="#bfa9e7" stroke="#8665b9" />
    <path d="m83 109 71 35v15l-71-35v-15Z" fill="#8460bb" stroke="#8665b9" />
    <path d="m154 144 100-31v15l-100 31v-15Z" fill="#f8f6fc" stroke="#8665b9" />
    <path d="m163 149 81-25m-81 29 81-25" stroke="#ded7ef" />
    <path d="m80 82 102-31 76 35-102 33-76-37Z" fill="#7957b7" stroke="#68499f" />
    <path d="m80 82 76 37v17l-76-37V82Z" fill="#5c3d99" stroke="#68499f" />
    <path d="m156 119 102-33v17l-102 33v-17Z" fill="#f8f6fc" stroke="#68499f" />
    <path d="m165 124 83-27m-83 31 83-27" stroke="#ded7ef" />
    <path d="m128 73 46-14 25 12-45 14-26-12Z" stroke="#e2d6f6" />
    <path d="m200 67 14 7-103 32v19l-10-5v-18l99-35Z" fill="#b5ce94" />
    <path d="m273 42 3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#9b80ca" />
    <path d="m59 69 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="#b7c6a7" />
    <circle cx="238" cy="24" r="3" fill="#c6b4e3" />
    <circle cx="45" cy="123" r="3" fill="#c6b4e3" />
    <path d="m280 139 7 7m0-7-7 7" stroke="#b7c6a7" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}

function CategoryBadge({ category }) {
  return <span className={`category-badge ${slugify(category)}`}><span />{category}</span>;
}

export default function App() {
  const route = useRoute();
  const isDetail = route.startsWith('/term/');
  const routeView = route.slice(1);
  const [listView, setListView] = useState('library');
  const origin = new URLSearchParams(route.split('?')[1] || '').get('from');
  const view = isDetail ? (pageLabels[origin] ? origin : listView) : (pageLabels[routeView] ? routeView : 'library');
  const term = isDetail ? terms.find(item => item.id === route.slice(6).split('?')[0]) : null;
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState('All');
  const [sort, setSort] = useState('az');
  const [saved, setSaved] = useState(() => readIds('terms:saved'));
  const [recent, setRecent] = useState(() => readIds('terms:recent'));
  const [visited, setVisited] = useState(readVisitedIds);
  const [randomBatch, setRandomBatch] = useState(() => {
    const stored = readIds('terms:random-ten');
    return stored.length > 0 && stored.length <= 10 ? stored : randomTermIds(readVisitedIds());
  });
  const [notice, setNotice] = useState('');
  const searchRef = useRef(null);
  const headingRef = useRef(null);
  const mainRef = useRef(null);
  const mounted = useRef(false);
  const featured = dailyTerm();

  useEffect(() => {
    if (!isDetail) setListView(view);
    if (mounted.current) {
      mainRef.current?.scrollTo({ top: 0 });
      headingRef.current?.focus({ preventScroll: true });
    }
    mounted.current = true;
  }, [route]);

  useEffect(() => {
    if (!term) return;
    setRecent(previous => [term.id, ...previous.filter(id => id !== term.id)].slice(0, 50));
    setVisited(previous => previous.includes(term.id) ? previous : [...previous, term.id]);
  }, [term?.id]);

  useEffect(() => {
    if (!writeIds('terms:recent', recent)) setNotice('Recent history could not be saved on this device.');
  }, [recent]);
  useEffect(() => {
    if (!writeIds('terms:visited', visited)) setNotice('Clicked terms could not be saved on this device.');
  }, [visited]);
  useEffect(() => {
    if (!writeIds('terms:random-ten', randomBatch)) setNotice('Your random ten could not be saved on this device.');
  }, [randomBatch]);

  useEffect(() => {
    const onKey = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (isDetail || view === 'random') {
          location.hash = `/${view === 'random' ? 'library' : view}`;
          requestAnimationFrame(() => searchRef.current?.focus());
        } else searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDetail, view]);

  function navigate(next, nextCategory = 'All') {
    setCategory(nextCategory); setQuery(''); setLetter('All');
    setSort(next === 'recent' ? 'recent' : 'az');
    location.hash = `/${next}`;
    mainRef.current?.scrollTo({ top: 0 });
  }
  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    setSaved(next);
    if (!writeIds('terms:saved', next)) setNotice('Your change is available for this session, but could not be saved on this device.');
  }
  function surprise() {
    const candidates = terms.filter(item => item.id !== term?.id);
    location.hash = termHref(candidates[Math.floor(Math.random() * candidates.length)].id, view);
  }

  const filtered = useMemo(() => {
    if (view === 'random') return randomBatch.map(id => terms.find(term => term.id === id));
    const result = filterTerms({ query, category, letter, ids: view === 'saved' ? saved : view === 'recent' ? recent : null });
    if (sort === 'za') result.reverse();
    if (sort === 'recent') result.sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
    return result;
  }, [query, category, letter, view, saved, recent, sort, randomBatch]);
  const availableLetters = new Set(filterTerms({ query, category, ids: view === 'saved' ? saved : view === 'recent' ? recent : null }).map(item => item.name[0]));
  const groups = [];
  for (const item of filtered) {
    const key = view === 'random' ? 'Your ten terms' : sort === 'recent' ? 'Latest visits' : item.name[0];
    if (groups.at(-1)?.key !== key) groups.push({ key, items: [] });
    groups.at(-1).items.push(item);
  }
  const related = term ? terms.filter(item => item.category === term.category && item.id !== term.id).slice(0, 3) : [];
  const description = descriptions[view];
  const randomOpened = randomBatch.filter(id => visited.includes(id)).length;

  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); mainRef.current?.focus(); }}>Skip to content</a>
    <aside className="sidebar" aria-label="Main navigation">
      <a className="brand" href="#/library" onClick={e => { e.preventDefault(); navigate('library'); }} aria-label="Terms home"><span className="brand-mark"><Layers3 size={23} strokeWidth={1.7} /></span><span>terms<span className="brand-dot">.</span></span></a>
      <div className="sidebar-tagline">A little knowledge goes a long way.</div>
      <div className="nav-label">YOUR LIBRARY</div>
      <nav className="primary-nav">
        <button aria-label="All terms" className={view === 'library' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('library')} aria-current={view === 'library' ? 'page' : undefined}><BookOpen size={19} /><span>All terms</span><span className="nav-count">{terms.length}</span></button>
        <button aria-label="Saved terms" className={view === 'saved' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('saved')} aria-current={view === 'saved' ? 'page' : undefined}><Bookmark size={19} /><span>Saved terms</span>{saved.length > 0 && <span className="nav-count">{saved.length}</span>}</button>
        <button aria-label="Recently viewed" className={view === 'recent' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('recent')} aria-current={view === 'recent' ? 'page' : undefined}><Clock3 size={19} /><span>Recently viewed</span></button>
        <button aria-label="Random 10" className={view === 'random' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('random')} aria-current={view === 'random' ? 'page' : undefined}><Shuffle size={19} /><span>Random 10</span><span className="nav-count">10</span></button>
      </nav>
      <div className="nav-label subjects-label">EXPLORE BY SUBJECT</div>
      <nav className="subject-nav" aria-label="Subjects">{categories.map(item => {
        const Icon = categoryIcons[item];
        return <button key={item} className={`subject-item ${slugify(item)} ${category === item && view === 'library' ? 'selected' : ''}`} onClick={() => navigate('library', item)} aria-pressed={category === item && view === 'library'}><span className="subject-icon"><Icon size={17} /></span><span className="subject-name">{item === 'MBA' ? 'MBA essentials' : item}</span><span className="subject-count">{terms.filter(t => t.category === item).length}</span></button>;
      })}</nav>
      <div className="sidebar-bottom">
        <button className="compact-discover" onClick={surprise}><Shuffle size={15} />Discover a term<ArrowUpRight size={15} /></button>
        <div className="curiosity-card"><Sparkles size={22} strokeWidth={1.5} /><h3>Stay curious.</h3><p>Your next big idea starts<br />with a little understanding.</p><button onClick={surprise}>Discover a term <ArrowUpRight size={16} /></button></div>
        <div className="offline-status"><span />Always available offline<span className="version">v{version}</span></div>
      </div>
    </aside>

    <div className="workspace">
      <header className="topbar">
        <div className="breadcrumb"><span>Your library</span><ChevronRight size={14} /><span>{isDetail ? 'Term definition' : pageLabels[view]}</span></div>
        <div className="topbar-right"><span className="personal-label">A space to understand.</span><span className="profile-monogram" aria-hidden="true">t.</span></div>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <div className={`content ${isDetail ? 'detail-content' : ''}`}>
          {isDetail ? term ? <>
            <a className="back-link" href={`#/${view}`}><ArrowLeft size={17} />Back to {pageLabels[view].toLowerCase()}</a>
            <div className="detail-eyebrow"><CategoryBadge category={term.category} /><span>THE BUSINESS GLOSSARY</span></div>
            <div className="detail-title-row"><div><h1 ref={headingRef} tabIndex={-1}>{term.name}<span className="title-period">.</span></h1>{term.abbreviation && <div className="detail-abbreviation">Also known as <strong>{term.abbreviation}</strong></div>}</div>
              <button className={`save-detail ${saved.includes(term.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(term.id)} aria-pressed={saved.includes(term.id)}>{saved.includes(term.id) ? <Check size={17} /> : <Bookmark size={17} />}{saved.includes(term.id) ? 'Saved' : 'Save term'}</button>
            </div>
            <article className="definition-card"><div className="eyebrow"><BookOpen size={16} />IN PLAIN ENGLISH</div><p>{term.definition}</p><div className="definition-footer"><span className={`mini-dot ${slugify(term.category)}`} />{term.category === 'MBA' ? 'MBA essentials' : term.category === 'Board of Directors Essentials' ? term.category : `${term.category} fundamentals`}<span className="reading-time">A little clarity, every day.</span></div></article>
            {term.id === 'price-to-earnings-ratio' && <div className="example-card"><span className="eyebrow">FOR EXAMPLE</span><p>If a company's share price is $60 and its annual earnings per share are $3, its price-to-earnings ratio is 20. Investors are paying $20 for each $1 of annual earnings.</p></div>}
            <section className="related-section"><div className="section-heading"><h2>Connect the dots</h2><span>More from {term.category}</span></div><div className="related-grid">{related.map(item => <a href={termHref(item.id, view)} className={`related-card ${visited.includes(item.id) ? 'is-opened' : ''}`} key={item.id}><CategoryBadge category={item.category} /><h3>{item.name}</h3>{visited.includes(item.id) && <span className="opened-label"><Check size={12} />Opened</span>}<ArrowUpRight size={20} /></a>)}</div></section>
            <div className="detail-bottom"><span>There’s always another idea to explore.</span><button onClick={surprise}><Shuffle size={16} />Surprise me</button></div>
          </> : <div className="empty-state"><BookOpen size={32} /><h1 ref={headingRef} tabIndex={-1}>Term not found</h1><p>That term isn’t in this glossary.</p><button className="primary-button" onClick={() => navigate('library')}>Explore all terms <ArrowRight size={16} /></button></div> : <>
            <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="tiny-line" />THE BUSINESS GLOSSARY</div><h1 ref={headingRef} tabIndex={-1}>{description[0]}<br /><em>{description[1]}</em></h1><p>{description[2]}</p></div><BookArt /></section>
            {view === 'library' && <a href={termHref(featured.id, view)} className={`daily-card ${visited.includes(featured.id) ? 'is-opened' : ''}`}><span className="daily-icon"><Sparkles size={23} strokeWidth={1.5} /></span><div className="daily-text"><span className="eyebrow">A TERM A DAY</span><span className="daily-title">{featured.name} <span className="daily-separator">/</span> <span className="daily-subtitle">A new idea to add to your vocabulary.</span></span></div><span className="daily-cta">{visited.includes(featured.id) ? 'Opened' : 'Let’s explore'} <ArrowRight size={18} /></span></a>}
            <section className="glossary" aria-label="Glossary">
              <div className="section-heading glossary-heading"><div><h2>{view === 'library' ? 'Explore the glossary' : view === 'random' ? 'Your random ten' : pageLabels[view]}</h2><span className="total-badge">{view === 'saved' ? saved.length : view === 'recent' ? recent.length : view === 'random' ? randomBatch.length : terms.length} terms</span></div>{view === 'random' ? <button className="shuffle-ten" disabled={visited.length === terms.length} onClick={() => setRandomBatch(randomTermIds(visited))}><Shuffle size={16} />Shuffle 10 terms</button> : <label className="sort-control"><ArrowDownAZ size={16} /><span className="sr-only">Sort terms</span><select value={sort} onChange={event => setSort(event.target.value)}>{view === 'recent' && <option value="recent">Most recent</option>}<option value="az">A to Z</option><option value="za">Z to A</option></select></label>}</div>
              <div className="learning-toolbar"><span className="learning-count" role="status"><Check size={14} /><strong>{visited.length}</strong> of {terms.length} terms opened</span><button className="reset-clicked" disabled={!visited.length} onClick={() => setVisited([])}><RotateCcw size={14} />Reset clicked terms</button></div>
              {view === 'random' ? <div className="random-session"><div><span className="eyebrow">ONE SET, YOUR PACE</span><p role="status">{!randomBatch.length ? 'Every term has been opened.' : randomOpened === randomBatch.length ? `All ${randomBatch.length} opened. Nicely done.` : `${randomOpened} of ${randomBatch.length} opened`}</p><span>{terms.length - visited.length} unopened terms remain. Shuffle skips every term you’ve opened.</span><span className="session-hint">This set stays here when you return, even after restarting the app.</span></div><progress aria-label="Random ten progress" value={randomOpened} max={randomBatch.length || 1} /></div> : <><div className="filters"><div className="category-tabs" role="group" aria-label="Filter by subject">{['All', ...categories].map(item => {
                const Icon = categoryIcons[item];
                return <button key={item} onClick={() => { setCategory(item); setLetter('All'); }} className={category === item ? 'category-tab selected' : 'category-tab'} aria-pressed={category === item}>{Icon && <Icon size={15} />}{item === 'All' ? 'All terms' : item}</button>;
              })}</div>
              <div className="search-container"><Search size={19} /><label className="sr-only" htmlFor="term-search">Search terms or abbreviations</label><input ref={searchRef} id="term-search" type="search" placeholder="Search a term or abbreviation…" value={query} onChange={event => { setQuery(event.target.value); setLetter('All'); }} autoComplete="off" spellCheck="false" />{query ? <button className="clear-search" aria-label="Clear search" onClick={() => { setQuery(''); searchRef.current?.focus(); }}><X size={17} /></button> : <kbd>Ctrl K</kbd>}</div></div>
              <div className="alphabet" role="group" aria-label="Filter by first letter"><button className={letter === 'All' ? 'selected' : ''} onClick={() => setLetter('All')} aria-pressed={letter === 'All'}>All</button><span className="alphabet-divider" />{letters.map(item => <button key={item} disabled={!availableLetters.has(item)} className={letter === item ? 'selected' : ''} aria-pressed={letter === item} onClick={() => setLetter(item)}>{item}</button>)}</div>
              <div className="result-caption" aria-live="polite">{query || category !== 'All' || letter !== 'All' ? `${filtered.length} ${filtered.length === 1 ? 'term' : 'terms'} found${query ? ` for “${query}”` : ''}` : 'A world of ideas, one term at a time.'}<span>Click a term to get a little clarity <ArrowDownAZ size={13} /></span></div></>}
              {filtered.length ? <div className="term-groups">{groups.map(group => <section className="term-group" key={group.key}><h3 className="letter-heading">{group.key}<span /></h3><div>{group.items.map(item => <div className={`term-row ${visited.includes(item.id) ? 'is-opened' : ''}`} key={item.id} data-term-id={item.id}><a href={termHref(item.id, view)} className="term-link"><span className="term-name">{item.name}{item.abbreviation && <span className="abbreviation">{item.abbreviation}</span>}</span>{visited.includes(item.id) && <span className="opened-label"><Check size={12} />Opened</span>}<CategoryBadge category={item.category} /><ArrowUpRight className="row-arrow" size={18} /></a><button className={`bookmark-button ${saved.includes(item.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(item.id)} aria-label={`${saved.includes(item.id) ? 'Unsave' : 'Save'} ${item.name}`} aria-pressed={saved.includes(item.id)}><Bookmark size={17} fill={saved.includes(item.id) ? 'currentColor' : 'none'} /></button></div>)}</div></section>)}</div> : view === 'random' ? <div className="empty-state"><Check size={32} /><h3>You’ve opened every term.</h3><p>Reset clicked terms to make the full glossary available for another round.</p><button className="primary-button" onClick={() => { setVisited([]); setRandomBatch(randomTermIds()); }}><RotateCcw size={16} />Reset and start again</button></div> : <div className="empty-state">{view === 'saved' && !saved.length ? <Bookmark size={32} /> : view === 'recent' && !recent.length ? <Clock3 size={32} /> : <Search size={32} />}<h3>{view === 'saved' && !saved.length ? 'Keep your favorite ideas close.' : view === 'recent' && !recent.length ? 'Your curiosity starts here.' : 'No terms found.'}</h3><p>{view === 'saved' && !saved.length ? 'Click the bookmark beside any term to save it here.' : view === 'recent' && !recent.length ? 'Open a term and it will appear here for next time.' : 'Try a different word, abbreviation, or subject.'}</p><button className="primary-button" onClick={() => navigate('library')}>{query || category !== 'All' || letter !== 'All' ? 'Reset filters' : 'Explore the glossary'}<ArrowRight size={16} /></button></div>}
            </section>
            <footer className="page-footer"><span className="footer-brand">terms.</span><span>Ten subjects. A little clearer.</span><span>Made for curious minds.</span></footer>
          </>}
        </div>
      </main>
    </div>
    {notice && <div className="storage-notice" role="status">{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={17} /></button></div>}
  </div>;
}
