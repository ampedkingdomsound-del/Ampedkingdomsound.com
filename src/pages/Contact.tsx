function Contact() {
  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-white/10 bg-card p-8">
        <h1 className="text-4xl font-semibold text-white">Contact Amped Kingdom Sound</h1>
        <p className="mt-4 max-w-3xl text-slate-300 leading-8">
          Reach out for ministry partnerships, creative services, or donation support. We’re ready to connect with churches, event planners, and community organizations.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card rounded-3xl p-8">
          <h2 className="text-2xl font-semibold text-white">Get in Touch</h2>
          <p className="mt-4 text-slate-300">Email: info@ampedkingdom.com</p>
          <p className="mt-2 text-slate-300">Phone: (555) 123-4567</p>
          <p className="mt-2 text-slate-300">Location: Based in the United States, serving ministry and creative events nationwide.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-8">
          <h2 className="text-2xl font-semibold text-white">Inquiry</h2>
          <p className="mt-4 text-slate-300">For questions about ministry support or event services, please email us with your name, organization, and project details.</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
