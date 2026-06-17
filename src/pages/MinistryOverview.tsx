function MinistryOverview() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-card p-8">
        <h1 className="text-4xl font-semibold text-white">Amped Kingdom Sound Ministries, Inc.</h1>
        <p className="mt-4 max-w-3xl text-slate-300 leading-8">
          Our nonprofit ministry focuses on faith-based community outreach, music education, and spiritual formation. We serve churches, youth groups, and creative ministries with programs rooted in worship, mentoring, and generosity.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-white">Mission</h2>
          <p className="mt-4 text-slate-300">To empower communities through worship, music education, and creative ministry.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-white">Vision</h2>
          <p className="mt-4 text-slate-300">A world where music and ministry create meaningful, lasting impact for every generation.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-white">Programs</h2>
          <p className="mt-4 text-slate-300">Worship leadership training, outreach events, mentorship, and community media production.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">Impact</h2>
          <ul className="mt-6 space-y-4 text-slate-300">
            <li>Local outreach and worship events</li>
            <li>Youth mentorship through creative arts</li>
            <li>Community education and volunteer support</li>
          </ul>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">Giving & Transparency</h2>
          <p className="mt-4 text-slate-300">Our nonprofit operates with accountability, providing clear use of funds and regular ministry updates to supporters.</p>
        </div>
      </div>
    </section>
  );
}

export default MinistryOverview;
