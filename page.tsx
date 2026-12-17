const features = [
  { number: '01', title: 'Item Analysis', text: 'Read an item, inspect every modifier, and understand what makes it valuable.' },
  { number: '02', title: 'Build Intelligence', text: 'Compare an item against current builds and the stats those builds actually use.' },
  { number: '03', title: 'Price Discovery', text: 'Estimate a defensible price range, show comparable listings, and disclose confidence.' },
  { number: '04', title: 'Community Market', text: 'Publish items for sale, buyer discovery, or price feedback from other players.' },
];

export default function Home() {
  return <main className="site-shell">
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark">W</span><span>WRAECLAST<small>ITEM INTELLIGENCE</small></span></a>
      <nav><a href="#analyzer">Analyzer</a><a href="#market">Community Market</a><a href="#meta">Build Meta</a></nav>
      <button className="language">EN <span>⌄</span></button>
    </header>

    <section className="hero" id="top">
      <div className="eyebrow"><span /> PATH OF EXILE 2 · COMMUNITY TOOLKIT</div>
      <h1>KNOW THE WORTH<br/><em>OF YOUR LOOT.</em></h1>
      <p className="hero-copy">Understand every modifier. Find the builds that need your item. Discover what it could be worth.</p>
      <div className="hero-actions"><a className="primary-button" href="#analyzer">ANALYZE AN ITEM <span>↗</span></a><a className="quiet-link" href="#market">Explore community market</a></div>
      <div className="hero-rule"><span>ITEM POWER</span><i/><span>BUILD SYNERGY</span><i/><span>MARKET VALUE</span></div>
    </section>

    <section className="analyzer-panel" id="analyzer">
      <div className="section-heading"><div><div className="eyebrow">THE FORGE · 01</div><h2>ITEM ANALYZER</h2></div><span className="status">PREVIEW</span></div>
      <div className="input-card">
        <label htmlFor="item-text">PASTE ITEM TEXT</label>
        <textarea id="item-text" placeholder={'Copy an item in Path of Exile 2 and paste it here…\n\nItem Class: ...\nRarity: ...'} disabled />
        <div className="input-footer"><span>Automatic parsing · Modifier editing · Build-aware scoring</span><button disabled>ANALYZE ITEM <b>→</b></button></div>
      </div>
      <p className="fine-print">The analyzer is a design preview. Parsing and scoring will be connected after the item-data model and game-version sources are validated.</p>
    </section>

    <section className="feature-grid" id="meta">{features.map((feature) => <article className="feature" key={feature.number}><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</section>
    <section className="market-strip" id="market"><div><div className="eyebrow">A MARKET THAT LEARNS</div><h2>RARE ITEM?<br/><em>LET THE COMMUNITY SEE IT.</em></h2><p>Publish an item even when no comparable listing exists. Collect price suggestions, discussion, and buyer interest.</p></div><div className="market-states"><span className="selling">● FOR SALE</span><span className="seeking">● SEEKING BUYERS</span><span className="pricecheck">● PRICE CHECK</span></div></section>
    <footer><span>WRAECLAST · UNOFFICIAL COMMUNITY PROJECT</span><span>NOT AFFILIATED WITH GRINDING GEAR GAMES</span></footer>
  </main>;
}
