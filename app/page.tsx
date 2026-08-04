export default function Home() {
  return (
    <>
      hello world
      {/* <section className="bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <p
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: brandColors.lightGreen }}
            >
              Cambodia child-focused programs
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl">
              A clear starting point for stories, programs, and supporter action.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              This front page is ready for real content, with a shared header and
              footer already in place across the app.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-full px-6 py-3 text-center text-sm font-bold text-white transition hover:brightness-95"
                href="#programs"
                style={{ backgroundColor: brandColors.lightGreen }}
              >
                View Programs
              </a>
              <a
                className="rounded-full border px-6 py-3 text-center text-sm font-bold transition hover:bg-slate-50"
                href="#work"
                style={{
                  borderColor: brandColors.darkGreen,
                  color: brandColors.darkGreen,
                }}
              >
                Learn More
              </a>
            </div>
          </div>

          <div
            className="grid min-h-[320px] content-end overflow-hidden rounded-lg p-6 text-white shadow-sm"
            style={{ backgroundColor: brandColors.darkGreen }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-5 text-slate-950">
                <p
                  className="text-3xl font-bold"
                  style={{ color: brandColors.brightRed }}
                >
                  01
                </p>
                <p className="mt-3 text-sm font-semibold">Program updates</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Share current work and community priorities.
                </p>
              </div>
              <div
                className="rounded-lg p-5 text-slate-950"
                style={{ backgroundColor: brandColors.neonGreen }}
              >
                <p className="text-3xl font-bold">02</p>
                <p className="mt-3 text-sm font-semibold">Impact stories</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Highlight children, families, and local partners.
                </p>
              </div>
              <div
                className="rounded-lg p-5 text-white sm:col-span-2"
                style={{ backgroundColor: brandColors.lightGreen }}
              >
                <p className="text-3xl font-bold">03</p>
                <p className="mt-3 text-sm font-semibold">Supporter pathways</p>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  Give visitors clear ways to donate, volunteer, or connect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="border-y border-slate-200 bg-stone-50">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            ["Community led", "Built around the needs and leadership of local communities."],
            ["Child centered", "Focused on safe, healthy, educated, and confident children."],
            ["Action ready", "Structured for future campaigns, stories, and program pages."],
          ].map(([title, description]) => (
            <div key={title}>
              <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="programs" className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
            <p
              className="text-sm font-semibold uppercase tracking-wider"
              style={{ color: brandColors.brightRed }}
            >
              Program foundation
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">
              Replace these blocks with your real priorities.
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              "Education and learning",
              "Health and nutrition",
              "Child protection",
            ].map((program) => (
              <article
                className="rounded-lg border bg-white p-6 shadow-sm"
                key={program}
                style={{ borderColor: `${brandColors.lightGreen}33` }}
              >
                <h3 className="font-semibold text-slate-950">{program}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  A dedicated space for concise program summaries, outcomes, and
                  next steps.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="impact" className="bg-[#0B3D25] text-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#CFFE18]">
            Impact
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold">
            A prepared anchor for impact stories and reporting.
          </h2>
        </div>
      </section>

      <section id="news" className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#009541]">
            News
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold text-slate-950">
            A prepared anchor for announcements and campaign updates.
          </h2>
        </div>
      </section> */}
    </>
  );
}
