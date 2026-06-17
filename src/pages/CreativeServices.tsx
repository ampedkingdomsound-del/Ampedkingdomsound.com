function CreativeServices() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-card p-8">
        <h1 className="text-4xl font-semibold text-white">Amped Kingdom Sound Creative, LLC</h1>
        <p className="mt-4 max-w-3xl text-slate-300 leading-8">
          Our for-profit creative services team delivers DJ and event production, media design, brand experiences, and audio services for events, concerts, and business clients.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">DJ Services</h2>
          <p className="mt-4 text-slate-300">Professional DJs for weddings, corporate events, church experiences, and celebrations.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">Event Production</h2>
          <p className="mt-4 text-slate-300">Full audio, lighting, and stage support with creative direction and live event coordination.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">Media & Design</h2>
          <p className="mt-4 text-slate-300">Brand design, visual media, motion graphics, and promotional content for music and ministry initiatives.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">Consulting</h2>
          <p className="mt-4 text-slate-300">Creative strategy, programming, and production planning for events and campaigns.</p>
        </div>
      </div>
    </section>
  );
}

export default CreativeServices;
