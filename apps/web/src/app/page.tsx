import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Know where your money goes",
    description:
      "See your income, expenses, and financial position in one clear workspace.",
  },
  {
    number: "02",
    title: "Keep your records organized",
    description:
      "Record transactions, manage accounts, and keep your books in order.",
  },
  {
    number: "03",
    title: "Work together",
    description:
      "Bring your team into one business workspace with appropriate access.",
  },
];

export default function WelcomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8f6] text-[#202923]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Finora home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#315d4b] text-lg font-bold text-white">
            f
          </span>
          <span className="text-xl font-bold tracking-tight">finora</span>
        </Link>

        <nav className="flex items-center gap-3" aria-label="Main navigation">
          <Link
            href="/login"
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#46534b] transition hover:bg-[#e9eee9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d4b]"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-xl bg-[#315d4b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#264b3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d4b]"
          >
            Get started
          </Link>
        </nav>
      </header>

      <section className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-24 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-32 lg:pt-24">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce6dc] bg-white px-4 py-2 text-sm font-medium text-[#42634f] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#6b9b79]" />
            A clearer way to manage your business finances
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Your business finances,
            <span className="block text-[#47745a]">in better order.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#68736b]">
            Meet Finora — a thoughtful workspace for managing accounts,
            understanding your numbers, and keeping your business moving
            forward.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="rounded-xl bg-[#315d4b] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#315d4b]/15 transition hover:-translate-y-0.5 hover:bg-[#264b3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d4b]"
            >
              Create your workspace <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-[#dce3dc] bg-white px-7 py-4 text-sm font-semibold text-[#35443a] transition hover:bg-[#eef2ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315d4b]"
            >
              I already have an account
            </Link>
          </div>

          <p className="mt-6 text-xs leading-6 text-[#89928b]">
            Built to make everyday accounting feel more approachable.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#e4eee4] blur-3xl" />
          <div className="absolute -bottom-12 -left-10 h-56 w-56 rounded-full bg-[#e9eee6] blur-3xl" />

          <div className="relative rounded-[2rem] border border-[#e4e9e3] bg-white p-5 shadow-[0_30px_90px_-35px_rgba(38,69,48,0.22)] sm:p-7">
            <div className="flex items-center justify-between border-b border-[#edf0ec] pb-5">
              <div>
                <p className="text-xs font-medium text-[#89928b]">YOUR WORKSPACE</p>
                <p className="mt-1 text-lg font-semibold">A clearer overview</p>
              </div>
              <span className="rounded-full bg-[#edf4ed] px-3 py-1.5 text-xs font-semibold text-[#47745a]">
                Preview
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#f5f8f4] p-4">
                <p className="text-xs text-[#78847a]">Income</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">₱ —</p>
                <p className="mt-1 text-xs text-[#89928b]">Your recorded income</p>
              </div>
              <div className="rounded-2xl bg-[#f5f8f4] p-4">
                <p className="text-xs text-[#78847a]">Expenses</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">₱ —</p>
                <p className="mt-1 text-xs text-[#89928b]">Your recorded expenses</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#edf0ec] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Financial activity</p>
                <span className="text-xs text-[#89928b]">Overview</span>
              </div>
              <div className="mt-6 flex h-28 items-end gap-2" aria-hidden="true">
                {[36, 54, 43, 70, 57, 84, 65, 94, 72, 100, 77, 88].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-md bg-[#b9d0bd]"
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>
              <p className="mt-3 text-xs text-[#89928b]">
                Your financial information will appear here once connected.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#f8f9f7] p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6eee5] text-[#47745a]">
                ✓
              </span>
              <div>
                <p className="text-sm font-semibold">Everything in its place</p>
                <p className="mt-0.5 text-xs text-[#89928b]">
                  Accounts, records, and reports together
                </p>
              </div>
            </div>
          </div>
          <p className="relative mt-4 text-center text-xs text-[#89928b]">
            Illustrative preview · Not connected to live financial data
          </p>
        </div>
      </section>

      <section className="border-t border-[#e8ece7] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#66836d]">
              Made for everyday work
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              The essentials, without the overwhelm.
            </h2>
            <p className="mt-4 leading-7 text-[#758078]">
              Spend less time figuring out where things belong and more time
              understanding how your business is doing.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-[#e8ece7] bg-[#fbfcfa] p-7 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#315d4b]/5"
              >
                <p className="text-sm font-semibold text-[#78917d]">
                  {feature.number}
                </p>
                <h3 className="mt-7 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#758078]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e8ece7] bg-[#f7f8f6]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-7 text-sm text-[#89928b] sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© 2026 Finora. A clearer way forward.</p>
          <p>Thoughtfully designed for your business.</p>
        </div>
      </footer>
    </main>
  );
}
