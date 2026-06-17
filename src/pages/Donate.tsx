function Donate() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-card p-8">
        <h1 className="text-4xl font-semibold text-white">Support Amped Kingdom Sound Ministries</h1>
        <p className="mt-4 max-w-3xl text-slate-300 leading-8">
          Your generous donation helps fund ministry outreach, worship training, and creative ministry projects. We offer flexible giving options for recurring support or one-time gifts.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-white">One-time Gift</h2>
          <p className="mt-4 text-slate-300">Support a specific program or event with a one-time contribution.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-white">Monthly Support</h2>
          <p className="mt-4 text-slate-300">Help sustain ongoing ministry operations and programs with recurring giving.</p>
        </div>
        <div className="card rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-white">Project Funding</h2>
          <p className="mt-4 text-slate-300">Fund specific outreach initiatives, events, or media productions.</p>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-8">
        <h2 className="text-2xl font-semibold text-white">Donation Portal</h2>
        <p className="mt-4 text-slate-300">We are currently setting up secure online giving. For immediate support, email info@ampedkingdom.com or visit our contact page to connect with our team.</p>
      </div>
    </section>
  );
}

export default Donate;
