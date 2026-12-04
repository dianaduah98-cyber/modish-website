import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import modishHero from "./assets/modish-hero.png";

type Story = {
  slug: string;
  category: string;
  title: string;
  dek: string;
  author: string;
  date: string;
  image: string;
};

type Product = {
  brand: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
};

const photo = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=86`;

const stories: Story[] = [
  {
    slug: "future-of-wellness",
    category: "Wellness",
    title: "Why the Future of Wellness Is About More Than Products",
    dek: "A new generation is questioning quick fixes and building a more expansive idea of what it means to feel well.",
    author: "Maya Kline",
    date: "March 18, 2026",
    image: modishHero,
  },
  {
    slug: "new-rules-modern-beauty",
    category: "Beauty",
    title: "The New Rules of Modern Beauty",
    dek: "Personal, practical and less prescriptive: beauty is finally becoming whatever we want it to be.",
    author: "Clara Moretti",
    date: "March 17, 2026",
    image: photo("photo-1596462502278-27bfdc403348"),
  },
  {
    slug: "technology-changing-life",
    category: "Tech",
    title: "Technology Is Changing the Way We Live — Again",
    dek: "The most meaningful innovations are disappearing into the background.",
    author: "Noah Adler",
    date: "March 16, 2026",
    image: photo("photo-1518770660439-4636190af475"),
  },
  {
    slug: "worth-buying-2026",
    category: "Shopping Guides",
    title: "What's Actually Worth Buying in 2026?",
    dek: "Our editors on the few upgrades that made a genuine difference.",
    author: "MODISH Editors",
    date: "March 15, 2026",
    image: photo("photo-1494438639946-1ebd1d20bf85"),
  },
  {
    slug: "slow-fashion-fast-world",
    category: "Culture",
    title: "Can Slow Fashion Keep Up With a Fast World?",
    dek: "Inside the ideas, systems and people trying to reset our relationship with clothes.",
    author: "Amelia Roth",
    date: "March 14, 2026",
    image: photo("photo-1558769132-cb1aea458c5e"),
  },
  {
    slug: "home-new-status-symbol",
    category: "Lifestyle",
    title: "The New Status Symbol Is a Home That Works",
    dek: "The smartest spaces are adapting to real life instead of performing for the feed.",
    author: "Leo Martens",
    date: "March 12, 2026",
    image: photo("photo-1618221195710-dd6b41faaea6"),
  },
  {
    slug: "sleep-tech-review",
    category: "Reviews",
    title: "I Tested the New Wave of Sleep Tech for 30 Days",
    dek: "Some useful insights, a lot of data and one product I kept using.",
    author: "Iris Baumann",
    date: "March 11, 2026",
    image: photo("photo-1523275335684-37898b6baf30"),
  },
  {
    slug: "third-place-return",
    category: "Culture",
    title: "The Third Place Is Making a Comeback",
    dek: "Why cafés, clubs and shared spaces matter more in an age of remote everything.",
    author: "Sofia James",
    date: "March 9, 2026",
    image: photo("photo-1528605248644-14dd04022da1"),
  },
  {
    slug: "skin-barrier-everything",
    category: "Beauty",
    title: "Your Skin Barrier Does Not Need Everything",
    dek: "The case for a shorter routine, according to people who understand the science.",
    author: "Clara Moretti",
    date: "March 8, 2026",
    image: photo("photo-1556229010-6c3f2c9ca5f8"),
  },
  {
    slug: "city-walking",
    category: "Wellness",
    title: "In Praise of Walking With Nowhere to Go",
    dek: "A low-tech ritual that offers something our optimised lives cannot.",
    author: "Maya Kline",
    date: "March 7, 2026",
    image: photo("photo-1477959858617-67f85cf4f1df"),
  },
];

const products: Product[] = [
  {
    brand: "Demonstration brand",
    name: "Barrier Support Serum",
    category: "Beauty",
    description: "A lightweight hydration step selected as an example of a future editorial recommendation.",
    price: "Price to be verified",
    image: photo("photo-1556228578-0d85b1a4d571", 800),
  },
  {
    brand: "Demonstration brand",
    name: "Everyday Activity Band",
    category: "Wellness",
    description: "A low-profile activity tracker placeholder for a future tested recommendation.",
    price: "Price to be verified",
    image: photo("photo-1575311373937-040b8e1fd5b6", 800),
  },
  {
    brand: "Demonstration brand",
    name: "Modular Day Bag",
    category: "Lifestyle",
    description: "A functional carry-all example with adaptable storage for work and travel.",
    price: "Price to be verified",
    image: photo("photo-1553062407-98eeb64c6a62", 800),
  },
  {
    brand: "Demonstration brand",
    name: "Compact Noise-Cancelling Headphones",
    category: "Tech",
    description: "An example product awaiting independent testing and retailer verification.",
    price: "Price to be verified",
    image: photo("photo-1505740420928-5e560c06d30e", 800),
  },
  {
    brand: "Demonstration brand",
    name: "Reusable Travel System",
    category: "Travel",
    description: "A compact set designed to reduce packing friction and single-use extras.",
    price: "Price to be verified",
    image: photo("photo-1527631746610-bca00a040d60", 800),
  },
];

const categoryInfo: Record<string, { title: string; description: string; accent: string }> = {
  culture: { title: "Culture", description: "Ideas, trends and conversations shaping how we live now.", accent: "Ideas / People / Society" },
  beauty: { title: "Beauty", description: "Products, routines and industry shifts — examined with curiosity and context.", accent: "Skin / Hair / Industry" },
  wellness: { title: "Wellness", description: "A clear-eyed look at wellbeing, movement, self-care and the business around them.", accent: "Health / Movement / Mind" },
  lifestyle: { title: "Lifestyle", description: "Design, home, fashion and the everyday choices that make life work better.", accent: "Home / Style / Travel" },
  tech: { title: "Tech", description: "The devices, systems and digital ideas changing everyday experience.", accent: "Products / Innovation / Digital life" },
  reviews: { title: "Reviews", description: "Independent evaluations, useful context and clear conclusions.", accent: "Tested / Compared / Explained" },
  "shopping-guides": { title: "Shopping Guides", description: "Thoughtful shortlists that put usefulness before hype.", accent: "The MODISH edit / Buying advice" },
};

const nav = Object.keys(categoryInfo);

function Icon({ name }: { name: "search" | "menu" | "close" | "arrow" | "mail" | "share" }) {
  const shapes = {
    search: <><circle cx="10.8" cy="10.8" r="6.6" /><path d="m16 16 4.5 4.5" /></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
    arrow: <><path d="M3 12h17M15 7l5 5-5 5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" /><path d="m4 7 8 6 8-6" /></>,
    share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{shapes[name]}</svg>;
}

function Link({ to, children, className = "", onGo }: { to: string; children: ReactNode; className?: string; onGo?: () => void }) {
  return <a href={to} className={className} onClick={(event) => {
    if (event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    history.pushState({}, "", to);
    dispatchEvent(new PopStateEvent("popstate"));
    scrollTo({ top: 0, behavior: "smooth" });
    onGo?.();
  }}>{children}</a>;
}

function Label({ children }: { children: ReactNode }) {
  return <span className="label"><i />{children}</span>;
}

function Masthead({ path, openSearch }: { path: string; openSearch: () => void }) {
  const [menu, setMenu] = useState(false);
  const today = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date());
  return <>
    <div className="topbar">
      <span>MODISH — CULTURE. PRODUCTS. PERSPECTIVES.</span>
      <div><time>{today}</time><a href="#newsletter">The Modish Brief <Icon name="mail" /></a></div>
    </div>
    <header className="masthead">
      <button className="icon menu-trigger" onClick={() => setMenu(true)} aria-label="Open menu"><Icon name="menu" /></button>
      <Link to="/" className="logo">MODISH<span>.</span></Link>
      <div className="mast-actions">
        <a href="#newsletter">Newsletter</a>
        <button className="icon" onClick={openSearch} aria-label="Search"><Icon name="search" /></button>
      </div>
    </header>
    <nav className="category-nav" aria-label="Primary navigation">
      <Link to="/" className={path === "/" ? "active" : ""}>Home</Link>
      {nav.map((item) => <Link key={item} to={`/${item}`} className={path === `/${item}` ? "active" : ""}>{item.replace("-", " ")}</Link>)}
    </nav>
    <div className={`menu-drawer ${menu ? "open" : ""}`} aria-hidden={!menu}>
      <div className="drawer-head"><span className="logo">MODISH<span>.</span></span><button className="icon" onClick={() => setMenu(false)}><Icon name="close" /></button></div>
      <nav><Link to="/" onGo={() => setMenu(false)}>Home</Link>{nav.map((item, i) => <Link key={item} to={`/${item}`} onGo={() => setMenu(false)}><small>0{i + 1}</small>{item.replace("-", " ")}</Link>)}</nav>
      <p>Independent ideas for curious people.</p>
    </div>
  </>;
}

function Search({ open, close }: { open: boolean; close: () => void }) {
  const [query, setQuery] = useState("");
  const found = useMemo(() => query.length < 2 ? [] : stories.filter((s) => `${s.title} ${s.category}`.toLowerCase().includes(query.toLowerCase())), [query]);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", escape);
    return () => removeEventListener("keydown", escape);
  }, [close]);
  return <div className={`search-overlay ${open ? "open" : ""}`}>
    <div className="search-top"><span className="logo">MODISH<span>.</span></span><button className="icon" onClick={close}><Icon name="close" /></button></div>
    <label htmlFor="search">Search MODISH</label>
    <div className="search-input"><input id="search" autoFocus={open} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Stories, topics, products…" /><Icon name="search" /></div>
    <div className="search-list">
      {query.length > 1 && !found.length && <p>No matching stories. Try “beauty,” “tech” or “culture.”</p>}
      {found.map((story) => <Link key={story.slug} to={`/article/${story.slug}`} onGo={close}><span>{story.category}</span><strong>{story.title}</strong><Icon name="arrow" /></Link>)}
    </div>
  </div>;
}

function StoryMeta({ story }: { story: Story }) {
  return <div className="story-meta"><span>By {story.author}</span><time>{story.date}</time></div>;
}

function SectionTitle({ title, to }: { title: string; to?: string }) {
  return <div className="section-title"><h2>{title}</h2>{to && <Link to={to}>View all <Icon name="arrow" /></Link>}</div>;
}

function FeedItem({ story }: { story: Story }) {
  return <article className="feed-item">
    <Link to={`/article/${story.slug}`} className="feed-img"><img src={story.image} alt="" loading="lazy" /></Link>
    <div><Label>{story.category}</Label><h3><Link to={`/article/${story.slug}`}>{story.title}</Link></h3><p>{story.dek}</p><StoryMeta story={story} /></div>
  </article>;
}

function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <div className="product-img"><img src={product.image} alt={product.name} loading="lazy" /><span>Demo product</span></div>
    <div className="product-copy"><Label>{product.category}</Label><small>{product.brand}</small><h3>{product.name}</h3><p>{product.description}</p><strong>{product.price}</strong>
      <a href="#affiliate-placeholder" onClick={(e) => e.preventDefault()}>Discover product <Icon name="arrow" /></a>
      <em>Affiliate tracking URL placeholder · no partnership implied</em>
    </div>
  </article>;
}

function Newsletter() {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  return <section className="newsletter" id="newsletter">
    <div><span>News, ideas + useful things</span><h2>THE MODISH<br />BRIEF<span>.</span></h2></div>
    <div><p>Stay informed. Discover something new. Get the stories and recommendations worth your attention.</p>
      {done ? <div className="newsletter-note">Thanks for your interest. This prototype does not submit or store your email.</div> :
      <form onSubmit={submit}><input required type="email" aria-label="Email address" placeholder="Email address" /><button>Sign me up <Icon name="arrow" /></button></form>}
      <small>Prototype only. No subscriber information is collected.</small>
    </div>
  </section>;
}

function Home() {
  return <main>
    <section className="lead-grid">
      <article className="lead-story">
        <Link to={`/article/${stories[0].slug}`} className="lead-image"><img src={stories[0].image} alt="A woman in a blue jacket holds a transparent device in a modern gallery" /><span>Lead story</span></Link>
        <div className="lead-copy"><Label>{stories[0].category}</Label><h1><Link to={`/article/${stories[0].slug}`}>{stories[0].title}</Link></h1><p>{stories[0].dek}</p><StoryMeta story={stories[0]} /></div>
      </article>
      <div className="side-stories">
        {stories.slice(1, 3).map((story) => <article key={story.slug}>
          <Link to={`/article/${story.slug}`}><img src={story.image} alt="" /></Link>
          <Label>{story.category}</Label><h2><Link to={`/article/${story.slug}`}>{story.title}</Link></h2><p>{story.dek}</p><StoryMeta story={story} />
        </article>)}
      </div>
    </section>

    <section className="latest section">
      <SectionTitle title="The Latest" />
      <div className="latest-layout">
        <div className="feed">{stories.slice(3, 8).map((story) => <FeedItem key={story.slug} story={story} />)}</div>
        <aside className="most-read"><h3>Most read</h3>{stories.slice(0, 5).map((story, i) => <Link to={`/article/${story.slug}`} key={story.slug}><span>0{i + 1}</span><div><small>{story.category}</small><strong>{story.title}</strong></div></Link>)}</aside>
      </div>
    </section>

    <section className="spotlights section dark-section">
      <SectionTitle title="Explore MODISH" />
      <div className="spotlight-grid">{Object.entries(categoryInfo).slice(0, 5).map(([key, value], i) => {
        const story = stories.find((s) => s.category.toLowerCase() === key) || stories[i];
        return <article key={key}><Link to={`/${key}`} className="spot-img"><img src={story.image} alt="" /></Link><Label>{value.title}</Label><h3><Link to={`/article/${story.slug}`}>{story.title}</Link></h3><p>{value.description}</p><Link to={`/${key}`} className="section-link">More in {value.title} <Icon name="arrow" /></Link></article>;
      })}</div>
    </section>

    <section className="reviews section">
      <SectionTitle title="Reviews" to="/reviews" />
      <div className="review-feature">
        <img src={stories[6].image} alt="" />
        <div><Label>Wellness review</Label><h2>Thirty days with the devices that promise better sleep</h2><p>What the data showed, what interrupted rest, and the one habit that mattered more than any wearable.</p><div className="testing-note">Testing note: This prototype represents the layout for future documented evaluations. It does not claim real product testing.</div><Link to={`/article/${stories[6].slug}`} className="btn">View review <Icon name="arrow" /></Link></div>
      </div>
      <div className="review-categories">{["Beauty reviews", "Wellness reviews", "Lifestyle reviews", "Technology reviews"].map((x) => <Link to="/reviews" key={x}>{x}<Icon name="arrow" /></Link>)}</div>
    </section>

    <section className="edit section">
      <SectionTitle title="The MODISH Edit" to="/shopping-guides" />
      <div className="commercial-note"><b>Affiliate disclosure</b> Products below are demonstration content. Prices, retailers and partnerships have not been verified. Future affiliate links may earn MODISH a commission at no additional cost to readers.</div>
      <div className="product-grid">{products.slice(0, 4).map((p) => <ProductCard key={p.name} product={p} />)}</div>
    </section>
    <Newsletter />
  </main>;
}

function CategoryPage({ slug }: { slug: string }) {
  const info = categoryInfo[slug];
  let filtered = stories.filter((s) => s.category.toLowerCase().replace(" ", "-") === slug);
  if (slug === "shopping-guides") filtered = stories.filter((s) => s.category === "Shopping Guides");
  if (filtered.length < 3) filtered = [...filtered, ...stories.filter((s) => !filtered.includes(s))].slice(0, 5);
  const relevantProducts = products.filter((p) => slug === "shopping-guides" || p.category.toLowerCase() === slug);
  const categoryProducts = (relevantProducts.length ? relevantProducts : products).slice(0, 3);
  const featured = filtered[0];
  return <main>
    <header className="category-header"><div><Label>MODISH desk</Label><h1>{info.title}<span>.</span></h1></div><p>{info.description}</p><small>{info.accent}</small></header>
    <section className="category-feature">
      <Link to={`/article/${featured.slug}`}><img src={featured.image} alt="" /></Link>
      <div><Label>Featured / {featured.category}</Label><h2><Link to={`/article/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.dek}</p><StoryMeta story={featured} /></div>
    </section>
    <section className="section category-latest"><SectionTitle title={`Latest in ${info.title}`} /><div className="category-feed">{filtered.slice(1).map((story) => <FeedItem story={story} key={story.slug} />)}</div></section>
    {slug === "reviews" ? <section className="method-panel"><span>Our approach</span><h2>Testing over takes.</h2><p>MODISH reviews will distinguish hands-on evaluation from first impressions, clearly state test periods, and never use a rating without documented product experience.</p></section>
    : <section className="recommendations section"><SectionTitle title={slug === "shopping-guides" ? "Products to consider" : "Editor's recommendations"} /><div className="commercial-note"><b>Commercial content note</b> Demonstration recommendations only. Products, prices and future affiliate relationships require editorial verification.</div><div className="product-grid">{categoryProducts.map((p) => <ProductCard key={p.name} product={p} />)}</div></section>}
    <section className="more-stories section"><SectionTitle title="More to explore" /><div className="compact-grid">{stories.slice(5, 9).map((s) => <FeedItem key={s.slug} story={s} />)}</div></section>
    <Newsletter />
  </main>;
}

function ArticlePage({ slug }: { slug: string }) {
  const story = stories.find((s) => s.slug === slug) || stories[0];
  return <main className="article-page">
    <header className="article-header"><Label>{story.category}</Label><h1>{story.title}</h1><p>{story.dek}</p><div className="article-byline"><div className="avatar">{story.author.charAt(0)}</div><div><b>{story.author}</b><span>Published {story.date} · 8 min read</span></div><button aria-label="Share article"><Icon name="share" /> Share</button></div></header>
    <figure className="article-hero"><img src={story.image} alt="" /><figcaption>Illustration and photography for MODISH demonstration content.</figcaption></figure>
    <div className="article-layout">
      <aside className="share-rail"><span>Share</span><button>in</button><button>p</button><button>↗</button></aside>
      <article className="article-body">
        <p className="intro">The conversation around {story.category.toLowerCase()} is changing. What once felt clear has become more layered, more personal and — if we pay attention — considerably more interesting.</p>
        <p>Across Europe, a new generation of consumers is asking harder questions. Not only “does this work?” but “who is it for, what does it replace, and is it worth the attention it asks from us?” Those questions are reshaping products and culture in equal measure.</p>
        <h2>Attention is the real currency</h2>
        <p>We are surrounded by things designed to make themselves necessary. The strongest ideas take a different approach: they fit into real life without demanding that life reorganise around them.</p>
        <blockquote>“The most useful innovations rarely ask to become the centre of your day.”</blockquote>
        <p>That shift is visible in quieter design, clearer communication and products that acknowledge limits. It also means readers need context, not just another recommendation.</p>
        <h2>A more useful kind of progress</h2>
        <p>Progress can be incremental. A better material, a more legible interface, a routine that leaves room for the rest of life — these changes may not generate spectacle, but they often have the greatest staying power.</p>
        <div className="article-note"><b>About this story</b><p>This is editorial demonstration copy created for the MODISH prototype. Names and scenarios are illustrative.</p></div>
      </article>
      <aside className="article-aside"><span>Related</span>{stories.filter((s) => s.slug !== slug).slice(0, 3).map((s) => <Link to={`/article/${s.slug}`} key={s.slug}><small>{s.category}</small><strong>{s.title}</strong></Link>)}</aside>
    </div>
    <section className="article-products section"><SectionTitle title="Useful context" /><div className="commercial-note">Demonstration recommendations only. No affiliate partnerships, prices, or product testing are claimed.</div><div className="product-grid">{products.slice(0, 3).map((p) => <ProductCard key={p.name} product={p} />)}</div></section>
    <section className="section related"><SectionTitle title="Read next" /><div className="compact-grid">{stories.filter((s) => s.slug !== slug).slice(0, 4).map((s) => <FeedItem story={s} key={s.slug} />)}</div></section>
    <Newsletter />
  </main>;
}

function InfoPage({ page }: { page: string }) {
  const titles: Record<string, string> = { about: "About MODISH", contact: "Contact", "editorial-policy": "Editorial Policy", privacy: "Privacy Policy", terms: "Terms & Conditions", disclosure: "Affiliate Disclosure" };
  return <main className="info-page"><Label>MODISH</Label><h1>{titles[page] || "MODISH"}</h1>
    {page === "about" ? <><p className="big-copy">MODISH is an independent digital publication exploring the intersection of modern culture, products and everyday life.</p><h2>Curious by default.</h2><p>We publish stories that offer context, perspective and genuinely useful discovery for an international audience. MODISH is not a personal blog or an endless product shelf. It is a place to read, question and find something worth your attention.</p></>
    : page === "contact" ? <><p className="big-copy">Have a story, correction or thoughtful question?</p><h2>Get in touch</h2><p>Editorial: editorial@example.com<br />General enquiries: hello@example.com</p><small>Demonstration contact details — replace before publication.</small></>
    : page === "disclosure" ? <><p className="big-copy">Trust comes before transactions.</p><h2>Affiliate links</h2><p>Some links on MODISH may eventually be affiliate links. If you purchase through these links, MODISH may earn a commission at no additional cost to you.</p><p>This prototype contains no active affiliate URLs and claims no partnerships with Awin, advertisers or featured brands. Commercial relationships will be disclosed clearly and will not determine editorial conclusions.</p></>
    : <><p className="big-copy">Clear standards make better publishing.</p><h2>Prototype policy</h2><p>This page is placeholder information for a publication prototype and is not legal advice. Before commercial publication, it should be reviewed and adapted for the relevant business, audience and European jurisdictions.</p><h2>Editorial independence</h2><p>Future MODISH coverage should distinguish reporting, reviews and commercial content. Corrections should be clear, testing methods documented and conflicts disclosed.</p></>}
  </main>;
}

function Footer() {
  return <footer>
    <div className="footer-logo">MODISH<span>.</span></div>
    <div className="footer-grid"><div><p>Culture. Products.<br />Perspectives.</p><span>Independent ideas for curious people.</span></div>
      <nav>{nav.map((x) => <Link to={`/${x}`} key={x}>{x.replace("-", " ")}</Link>)}</nav>
      <nav><Link to="/about">About MODISH</Link><Link to="/contact">Contact</Link><Link to="/editorial-policy">Editorial Policy</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link><Link to="/disclosure">Affiliate Disclosure</Link></nav>
      <nav><a href="#instagram">Instagram</a><a href="#pinterest">Pinterest</a><a href="#newsletter">Newsletter</a></nav>
    </div>
    <div className="footer-disclosure">Some links may be affiliate links. If you purchase through them, MODISH may earn a commission at no additional cost to you. No active partnerships are represented in this prototype.</div>
    <div className="footer-bottom"><span>© 2026 MODISH Media</span><span>Made for readers, not algorithms.</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}

export default function App() {
  const [path, setPath] = useState(location.pathname);
  const [search, setSearch] = useState(false);
  useEffect(() => { const update = () => setPath(location.pathname); addEventListener("popstate", update); return () => removeEventListener("popstate", update); }, []);
  useEffect(() => {
    const name = path === "/" ? "Home" : path.split("/").filter(Boolean).pop()?.replaceAll("-", " ");
    document.title = `${name?.replace(/\b\w/g, (x) => x.toUpperCase())} | MODISH`;
  }, [path]);
  let content: ReactNode = <Home />;
  if (path.startsWith("/article/")) content = <ArticlePage slug={path.split("/")[2]} />;
  else if (categoryInfo[path.slice(1)]) content = <CategoryPage slug={path.slice(1)} />;
  else if (["about", "contact", "editorial-policy", "privacy", "terms", "disclosure"].includes(path.slice(1))) content = <InfoPage page={path.slice(1)} />;
  return <div id="top"><Masthead path={path} openSearch={() => setSearch(true)} /><Search open={search} close={() => setSearch(false)} />{content}<Footer /></div>;
}
