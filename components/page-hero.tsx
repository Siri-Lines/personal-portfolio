interface PageHeroProps {
  tab: string;
  title: string;
  intro: string;
}

export function PageHero({ tab, title, intro }: PageHeroProps) {
  return (
    <section className="page-hero shell">
      <div className="site-inner">
        <span className="tab">{tab}</span>
        <h1 className="page-title">{title}</h1>
        <p className="page-intro">{intro}</p>
      </div>
    </section>
  );
}
