import type { ReactNode } from "react";
import { ArrowLeft, ExternalLink, Mail } from "lucide-react";
import Footer from "../components/Footer";
import SkipLink from "../components/SkipLink";

const DEMO_URL = "https://la-palma-energy--demo.expo.app";
const IMG = "/la-palma-energy";

/** The La Palma Energy case study. A plain, static page: no scroll effects, so nothing to switch off. */
export default function CaseStudy() {
  return (
    <>
      <SkipLink />
      <header className="mx-auto max-w-4xl px-6 pt-8">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition-colors hover:text-[var(--color-primary)]"
        >
          <ArrowLeft size={16} aria-hidden /> Hector Jimenez Cruz
        </a>
      </header>

      <main id="main" className="mx-auto max-w-4xl px-6 pb-24">
        <p className="mt-16 text-sm font-medium uppercase tracking-wide text-[var(--color-primary)]">
          Case study
        </p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">La Palma Energy</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-gray-300">
          A monitoring app for my family's off-grid solar home on La Palma.
          One codebase for the web, iOS and Android, a Supabase backend, an
          ESP32 that streams live values from the house, and Claude features
          built so the AI can't make up the facts.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-gray-950 transition-colors hover:bg-[var(--color-primary-light)]"
          >
            <ExternalLink size={16} aria-hidden /> Try the live demo
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href="mailto:hjclp18@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-6 py-3 text-sm font-medium text-gray-300 transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Mail size={16} aria-hidden /> Talk to me about a project
          </a>
        </div>
        <p className="mt-3 text-sm text-gray-400">
          The demo runs on simulated data, so it works without an account.
        </p>

        <Figure
          src={`${IMG}/dashboard-dark.jpg`}
          width={1600}
          height={1000}
          alt="The dashboard in the dark theme: solar at 2,396 W, the grid off, the inverter charging from solar, loads at 325 W and the battery at 84 %, drawn over a map of the night sky."
          caption="The dashboard in the dark theme. The stars behind it are the real sky over La Palma at that moment."
        />

        <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat value="1 s" label="live values while someone watches" />
          <Stat value="≈ 3 ¢" label="Claude API cost per question" />
          <Stat value="3" label="platforms from one codebase" />
          <Stat value="AA" label="WCAG 2.2, in both themes" />
        </dl>

        <Section title="The problem">
          <p>
            The house runs on its own power: a Victron inverter, two solar
            chargers and a 19 kWh battery bank. The public grid is only a
            backup, and it costs money every time it comes on. Victron's own
            portal is built for installers. My family wanted plain answers
            instead: is the battery all right, will the grid have to come on
            tonight, and what did it cost this month?
          </p>
        </Section>

        <Section title="What it does">
          <div className="grid items-start gap-10 md:grid-cols-[1fr_15rem]">
            <ul className="space-y-3">
              <Point>
                <strong className="text-white">Live overview</strong> of solar,
                battery, house and grid, with values every second while
                someone has the app open.
              </Point>
              <Point>
                <strong className="text-white">Morning briefing</strong>: a
                short daily summary in English and German, with anything
                unusual listed below it.
              </Point>
              <Point>
                <strong className="text-white">Ask AI</strong>: questions in
                plain language ("How much solar did we make last week?"),
                answered from the real data.
              </Point>
              <Point>
                <strong className="text-white">History and grid cost</strong>:
                charts per day and month, and the grid bill worked out from
                hourly use and hourly electricity prices.
              </Point>
              <Point>
                <strong className="text-white">Family accounts</strong>: sign-in
                with a one-time email code. The owner adds family members as
                viewers, and nobody else can sign up.
              </Point>
            </ul>
            <Figure
              src={`${IMG}/phone-light.jpg`}
              width={780}
              height={1688}
              alt="The same dashboard on a phone in the light theme, with the morning briefing folded to one line at the top."
              caption="Phone, light theme."
              className="mx-auto w-60"
            />
          </div>
        </Section>

        <Section title="How it's built">
          <p>
            The app is Expo (React Native) with TypeScript, so the website and
            the phone apps share one codebase. Behind it sit Postgres and edge
            functions on Supabase. Data reaches the app in two ways:
          </p>
          <figure className="mt-8">
            <figcaption className="sr-only">
              How data flows from the house to the app
            </figcaption>
            <div className="grid gap-4 md:grid-cols-2">
              <Flow
                title="History, every 5 minutes"
                steps={[
                  "Victron's cloud API",
                  "Edge function on a schedule",
                  "Postgres (row-level security)",
                  "App: charts, costs, AI",
                ]}
              />
              <Flow
                title="Live, every second"
                steps={[
                  "The inverter's local MQTT feed",
                  "ESP32 bridge in the house",
                  "Edge function → Supabase Realtime",
                  "App: live overview",
                ]}
              />
            </div>
          </figure>
          <p className="mt-8">
            The ESP32 reads the inverter's local data feed over TLS, with the
            certificate pinned. It never writes to the system: the app and
            the bridge are read-only toward Victron. It waits on a held request
            to the backend, so live data starts within about a second of
            someone opening the app and stops when nobody is watching. Firmware
            updates go over the air and are signed. A small OLED display on
            the bridge shows its status in the same style as the app.
          </p>
          <Figure
            src={`${IMG}/battery-cards.jpg`}
            width={1400}
            height={696}
            alt="Detail cards for battery, solar and loads. The battery card has a ring showing 84 % charge, a red mark at 20 % and a small satellite on an orbit around it."
            caption="The battery gauge: a satellite circles clockwise while charging, counter-clockwise while discharging, faster with more power. The red mark is where the grid takes over."
          />
        </Section>

        <Section title="AI that doesn't make things up">
          <p>
            Both AI features use Claude, and both are built so the model only
            does what it's good at: putting facts into clear words.
          </p>
          <ul className="mt-6 space-y-3">
            <Point>
              <strong className="text-white">The briefing</strong> (Claude
              Haiku): code computes yesterday's numbers and runs fixed rules
              for what counts as unusual, like a solar charger producing less
              than its usual share. The model only writes the sentences, in
              English and German. It never decides what's wrong.
            </Point>
            <Point>
              <strong className="text-white">Ask AI</strong> (Claude Sonnet):
              the model gets tools, not database access. Each tool calls a
              fixed database function that runs as the signed-in user, so
              row-level security still applies. The model never writes SQL.
            </Point>
            <Point>
              <strong className="text-white">Cost is tracked</strong>: every
              call logs its tokens, and the owner sees the cost per question
              in the app. So far a question costs about 3 US cents, and a
              daily briefing less than a tenth of a cent.
            </Point>
          </ul>
        </Section>

        <Section title="Accessibility">
          <p>
            Accessibility is my day job, so it was part of the design from the
            start, not a fix at the end.
          </p>
          <ul className="mt-6 space-y-3">
            <Point>
              WCAG 2.2 AA in both themes. A script checks the contrast of
              every text and color pair in both themes and fails if one
              drops below the limit.
            </Point>
            <Point>
              Color never carries meaning alone. Accent colors are used for
              stripes and bars only, and every state is also written out
              (&ldquo;GO&rdquo;, &ldquo;CHECK&rdquo;, &ldquo;Charging&rdquo;).
            </Point>
            <Point>
              Every animation stops when the device asks for reduced motion,
              and a switch in Settings turns them off too.
            </Point>
            <Point>
              Every control has a role and a label for screen readers, and
              touch targets are at least 44 px. Charts can also be shown as
              tables.
            </Point>
            <Point>
              Fully in English and German, with numbers and dates in the
              reader's format.
            </Point>
          </ul>
          <Figure
            src={`${IMG}/mission-instruments.jpg`}
            width={1400}
            height={638}
            alt="Three instrument cards. Go / no-go: GX link GO, battery BMS GO, MPPT-256 GO, MPPT-258 CHECK, Unelco STANDBY, live link STANDBY. T-minus: sunset in 2 h 23 min, battery full in about 1 h 30 min. Mission clock: grid-free for 3 days 4 h 12 min, last full charge 16 days ago."
            caption="The status board writes out every state, so it works without color."
          />
        </Section>

        <Section title="Safety and privacy">
          <ul className="space-y-3">
            <Point>
              Read-only toward the inverter: no part of the system can change
              a setting.
            </Point>
            <Point>
              API keys stay on the server. The app only holds the public
              Supabase key, and the database decides what each user may read.
            </Point>
            <Point>
              The public demo is built without any backend address, and the
              deploy script refuses to publish it if one turns up in the
              bundle.
            </Point>
          </ul>
        </Section>

        <Section title="Stack">
          <ul className="flex flex-wrap gap-2">
            {[
              "Expo (React Native)",
              "TypeScript",
              "Expo Router",
              "Supabase",
              "Postgres + RLS",
              "Deno edge functions",
              "Claude API",
              "ESP32 (C++)",
              "MQTT over TLS",
              "EAS Hosting",
            ].map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-gray-800/80 px-3 py-1 text-xs font-medium text-gray-300"
              >
                {tag}
              </li>
            ))}
          </ul>
          <p className="mt-6">
            Built with Claude Code as a pair programmer: I made the decisions
            on architecture, safety and design, and reviewed what it wrote.
          </p>
        </Section>

        <div className="mt-20 rounded-2xl border border-gray-800 bg-gray-900/60 p-8 text-center">
          <h2 className="text-2xl font-bold">Want something like this?</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-300">
            I build accessible web and mobile apps, with AI features that stay
            honest about the data.
          </p>
          <a
            href="mailto:hjclp18@gmail.com"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-8 py-3 font-medium text-gray-950 transition-colors hover:bg-[var(--color-primary-light)]"
          >
            <Mail size={18} aria-hidden /> Email me
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-20">
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-6 leading-relaxed text-gray-300">{children}</div>
    </section>
  );
}

function Point({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
      />
      <span>{children}</span>
    </li>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-800 bg-gray-900/60 p-4">
      <dt className="text-sm text-gray-400">{label}</dt>
      <dd className="order-first text-2xl font-bold text-white">{value}</dd>
    </div>
  );
}

function Flow({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-5">
      <h3 className="text-sm font-medium uppercase tracking-wide text-[var(--color-primary)]">
        {title}
      </h3>
      <ol className="mt-4 space-y-2">
        {steps.map((s, i) => (
          <li key={s} className="text-sm text-gray-200">
            {i > 0 && (
              <span aria-hidden className="mb-2 block pl-3 text-gray-400">
                ↓
              </span>
            )}
            <span className="block rounded-lg border border-gray-700 px-3 py-2">
              {s}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Figure({
  src,
  width,
  height,
  alt,
  caption,
  className = "",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`mt-10 ${className}`}>
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        className="h-auto w-full rounded-2xl border border-gray-800"
      />
      <figcaption className="mt-3 text-sm text-gray-400">{caption}</figcaption>
    </figure>
  );
}
