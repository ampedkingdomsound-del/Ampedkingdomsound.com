function Home() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-card p-8 shadow-2xl shadow-black/40">
        <div className="grid gap-8 lg:grid-cols-[1.3fr,0.9fr] lg:items-center">
          <div>
            <p className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              Dual-entity ministry + creative services
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Amped Kingdom Sound builds ministry impact and creative momentum.
            </h1>
            <p className="mt-6 max-w-2xl text-slate-300 leading-8">
              We are a purpose-driven nonprofit ministry and a commercial creative services studio under one brand. Our work blends worship, events, music production, and branded storytelling.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/donate" className="btn-primary">Support the Ministry</a>
              <a href="/services" className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-primary hover:text-white">
                Browse Services
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-8">
            <h2 className="text-2xl font-semibold text-white">Core capabilities</h2>
            <ul className="mt-6 space-y-4 text-slate-300">
              <li>Ministry outreach, discipleship, and financial transparency</li>
              <li>DJ, event production, media design, and creative consulting</li>
              <li>Responsive, brand-first experiences for churches and events</li>
              <li>Donation pathways built for nonprofit giving</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-white">Ministry Impact</h3>
          <p className="mt-4 text-slate-300">Programs for worship teams, community outreach, and faith-based creative development.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-white">Creative Services</h3>
          <p className="mt-4 text-slate-300">DJ, event production, design, and audio services for events, brands, and ministry partners.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-white">Partner With Us</h3>
          <p className="mt-4 text-slate-300">Flexible support options for ministry donors and clients seeking professional creative work.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
