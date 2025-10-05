import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title =
    "SushiHabits | Fun Sushi-Themed Habit Tracker & Productivity Guides";
  const description =
    "SushiHabits helps you build consistent daily habits with playful sushi-themed streak charts, habit-building psychology, and productivity tips. Free, mobile-friendly habit tracker.";
  const url = "https://sushihabits.com/";
  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "habit tracker",
        "habit streak app",
        "daily routine planner",
        "self-improvement",
        "build better habits",
        "productivity tips",
        "consistency coach",
        "sushi themed habit tracker",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#fb7185" }, // warm coral / salmon
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   UTILS + UI
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-xl border border-pink-200 bg-white p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "SushiHabits",
        url: "https://sushihabits.com/",
        description:
          "SushiHabits turns habit tracking into a playful experience using sushi-themed streak charts, habit science, and productivity tools.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is SushiHabits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "SushiHabits is a free web-based habit tracker that visualizes your streaks as sushi rolls and includes evidence-based guides to improve consistency.",
            },
          },
          {
            "@type": "Question",
            name: "Is SushiHabits free to use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All core features-habit charts, sushi streaks, and habit guides-are free. Optional premium templates may come later.",
            },
          },
          {
            "@type": "Question",
            name: "Do I need to create an account?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can start tracking right away without sign-up. Creating an account will let you sync data across devices.",
            },
          },
          {
            "@type": "Question",
            name: "Which habits can I track?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can track any daily habit: fitness, study time, hydration, meditation, sleep hygiene, reading, or even reducing screen time.",
            },
          },
          {
            "@type": "Question",
            name: "How does the sushi streak visualization work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Each day you complete a habit, a sushi roll is added to your plate. Break the streak and older rolls fade-helping you stay mindful of consistency.",
            },
          },
          {
            "@type": "Question",
            name: "Is there a mobile app?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A progressive web app (PWA) lets you install SushiHabits on your phone. A native app is planned in the future.",
            },
          },
          {
            "@type": "Question",
            name: "Does SushiHabits support reminders?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, you can set optional email or push reminders to keep habits top-of-mind without feeling spammy.",
            },
          },
          {
            "@type": "Question",
            name: "What habit-building strategies do you teach?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Guides cover habit stacking, cue-reward loops, the two-minute rule, identity-based habits, and other proven behavioral techniques.",
            },
          },
          {
            "@type": "Question",
            name: "Is my data private?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We do not sell your data. Basic use requires no login, and any saved data is encrypted when accounts are used.",
            },
          },
          {
            "@type": "Question",
            name: "Who can benefit most from SushiHabits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Anyone wanting to build consistency-students, professionals, creatives, or anyone starting fitness, mindfulness, or study routines-can benefit.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-pink-50/20 text-pink-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP BAR */}
      <div className="w-full border-b border-pink-100 bg-pink-50/50">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-pink-700">
          Free sushi-themed habit tracker • Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-pink-900">
              Build Better Habits with Sushi-Themed Streaks
            </h1>
            <p className="text-lg text-pink-800 leading-relaxed">
              Turn your daily goals into playful{" "}
              <strong>sushi streak charts</strong> that make self-improvement
              visual and rewarding. Learn evidence-based strategies to improve
              productivity one small habit at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#features"
                className="rounded-lg border border-pink-300 bg-white px-4 py-2 text-pink-800 shadow-sm hover:bg-pink-100"
              >
                See Features
              </a>
              <a
                href="#guides"
                className="rounded-lg border border-pink-300 bg-white px-4 py-2 text-pink-800 shadow-sm hover:bg-pink-100"
              >
                Read Guides
              </a>
            </div>
          </div>
          <Card>
            <h2 className="text-base font-semibold text-pink-900">
              Highlights
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-pink-800 sm:grid-cols-2">
              <li>🍣 Sushi streak visuals</li>
              <li>📈 Weekly & monthly charts</li>
              <li>🧠 Habit science explained</li>
              <li>📆 Free planners & tips</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-bold text-pink-900">
          Core Features of SushiHabits
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Visual Sushi Streaks
            </h3>
            <p className="text-sm text-pink-800">
              Each completed day adds a colorful sushi roll to your plate. Miss
              a day and see the sushi fade-keeping you mindful of consistency.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Cross-Device Habit Tracker
            </h3>
            <p className="text-sm text-pink-800">
              Works in browsers and as a PWA on phones. Track habits anytime
              without losing data.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Charts & Progress Reports
            </h3>
            <p className="text-sm text-pink-800">
              See your weekly/monthly completion rates, longest streaks, and
              overall growth trend.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Reminders & Notifications
            </h3>
            <p className="text-sm text-pink-800">
              Set optional reminders to nudge you at the right time without
              cluttering your day.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Sushi-Themed Infographics
            </h3>
            <p className="text-sm text-pink-800">
              Learn through fun illustrations that break down habit psychology
              and productivity frameworks.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Free Habit Guides
            </h3>
            <p className="text-sm text-pink-800">
              Browse quick habit-building articles backed by behavioral science
              to make lasting changes.
            </p>
          </Card>
        </div>
      </section>

      {/* GUIDES */}
      <section id="guides" className="mx-auto max-w-7xl px-4 py-8 space-y-5">
        <h2 className="text-2xl font-bold text-pink-900">
          Habit-Building Guides & Popular Topics
        </h2>
        <p className="text-pink-800 leading-relaxed">
          Our habit blog explains <strong>evidence-based methods</strong> to
          build or break habits, increase focus, and beat procrastination. Every
          post uses sushi-themed visuals to keep it memorable and fun.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Habit Stacking Made Simple
            </h3>
            <p className="text-sm text-pink-800">
              Pair a new habit with an existing one to reduce friction and
              automate progress.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Two-Minute Rule for Starters
            </h3>
            <p className="text-sm text-pink-800">
              Overcome procrastination by shrinking new habits to a two-minute
              starting step.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-pink-900">
              Breaking Bad Habits
            </h3>
            <p className="text-sm text-pink-800">
              Identify triggers and replace them with healthier responses using
              cue-reward strategies.
            </p>
          </Card>
        </div>
      </section>

      {/* SEO-RICH CONTENT PLACEHOLDER */}
      <section id="seo-rich-content" className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-bold text-pink-900">
          Why Consistency Wins in Habit Formation
        </h2>
        <p className="text-pink-800 leading-relaxed">
          (Insert ~1000+ words of SEO-focused educational content here covering
          productivity science, consistency strategies, psychology of
          motivation, and sushi-illustrated infographics to engage readers.)
        </p>
      </section>

      {/* SEO-RICH CONTENT */}
      <section
        id="seo-rich-content"
        className="mx-auto max-w-7xl px-4 py-10 space-y-10 leading-relaxed text-pink-800"
      >
        {/* Section 1 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            The Science of Building Habits that Stick
          </h2>
          <p>
            Successful habit formation depends on three core elements:
            <strong> cues, routines, and rewards</strong>. SushiHabits
            visualizes these patterns using playful sushi streak charts that
            encourage dopamine-driven micro-rewards. This approach reflects
            behavioral psychology research by B. J. Fogg and James Clear’s
            “Atomic Habits,” showing that small, consistent cues paired with
            immediate rewards build lasting neural pathways.
          </p>
          <p>
            Our guides explain how to identify the right{" "}
            <strong>habit cues</strong>, set realistic{" "}
            <strong>keystone habits</strong>, and avoid the “all-or-nothing”
            trap that often causes people to quit within the first two weeks.
          </p>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Why Visual Streak Tracking Works
          </h2>
          <p>
            Research shows that <strong>visual progress indicators</strong>{" "}
            increase adherence by up to 40 %. By turning streaks into sushi
            rolls, SushiHabits gamifies consistency-each completed day adds a
            bright sushi roll to your plate. Miss a day and you’ll see your
            sushi fade, nudging you to protect your streak.
          </p>
          <p>
            The playful interface reduces the mental friction that often keeps
            people from opening traditional productivity apps. Instead of charts
            and numbers, users interact with a colorful sushi plate that feels
            rewarding to fill.
          </p>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Key Productivity Frameworks You’ll Learn
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Habit Stacking:</strong> pair a new habit with an existing
              daily routine for automatic follow-through.
            </li>
            <li>
              <strong>Two-Minute Rule:</strong> start each habit so small it
              takes under two minutes to reduce procrastination.
            </li>
            <li>
              <strong>Identity-Based Habits:</strong> shift focus from outcome
              goals to “becoming the type of person who…”
            </li>
            <li>
              <strong>Implementation Intentions:</strong> create if-then plans
              that double the likelihood of completion.
            </li>
            <li>
              <strong>Compounding Consistency:</strong> how 1 % daily
              improvement leads to exponential results.
            </li>
            <li>
              <strong>Keystone Habits:</strong> such as morning stretching or
              evening planning that positively influence other routines.
            </li>
          </ul>
        </div>

        {/* Section 4 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Habit Tracker vs. Journal: When to Use Each
          </h2>
          <p>
            Many users wonder if they should use a{" "}
            <strong>habit tracker</strong> or a<strong> bullet journal</strong>.
            SushiHabits focuses on rapid visual feedback-perfect for daily
            check-ins-while journals help reflect on mood, motivation, and
            progress stories. Using both together gives you immediate
            accountability plus deeper self-reflection for long-term growth.
          </p>
        </div>

        {/* Section 5 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Popular Habits to Start With
          </h2>
          <p>
            Unsure which habits to track first? Our community often starts with:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>🧘 5-minute morning meditation</li>
            <li>💧 Drinking 8 cups of water daily</li>
            <li>📚 Reading 10 pages of a book</li>
            <li>🚶 7 000-step daily walking goal</li>
            <li>📒 Evening journal entry</li>
            <li>🌙 Consistent bedtime routine</li>
          </ul>
          <p>
            Beginning with small, specific habits boosts confidence and builds
            momentum for bigger lifestyle changes.
          </p>
        </div>

        {/* Section 6 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Sushi-Themed Infographics & Learning Tools
          </h2>
          <p>
            In addition to tracking, SushiHabits offers a growing library of
            <strong> infographics and bite-size lessons</strong> explaining
            topics like dopamine loops, circadian rhythm, will-power depletion,
            and task-batching- all in a light-hearted sushi art style to make
            complex concepts simple and share-worthy on social media.
          </p>
        </div>

        {/* Section 7 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Mobile-Friendly and Privacy-First
          </h2>
          <p>
            SushiHabits is fully mobile-friendly, working offline as a
            progressive web app (PWA) and respecting your privacy. You can start
            with no account, sync later if you want cloud backup, and all saved
            data is encrypted.
          </p>
        </div>

        {/* Section 8 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Building a Consistency Culture
          </h2>
          <p>
            Our long-term vision is to help millions of users share streaks,
            celebrate milestones, and stay motivated by seeing progress in small
            steps. The sushi-themed approach keeps the tone fun,
            non-intimidating, and family-friendly-encouraging people of all ages
            to build healthier routines.
          </p>
        </div>
      </section>

      {/* SEO-RICH CONTENT */}
      <section
        id="seo-rich-content"
        className="mx-auto max-w-7xl px-4 py-10 space-y-10 leading-relaxed text-pink-800"
      >
        {/* Section 1 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            The Science of Building Habits that Stick
          </h2>
          <p>
            Successful habit formation depends on{" "}
            <strong>cues, routines, and rewards</strong>. SushiHabits visualizes
            these patterns using playful sushi streak charts that encourage
            dopamine-driven micro-rewards. This approach reflects behavioral
            psychology research by B. J. Fogg and James Clear’s “Atomic Habits,”
            showing that small, consistent cues paired with immediate rewards
            build lasting neural pathways.
          </p>
          <p>
            Our habit-building library explains how to identify the right{" "}
            <strong>habit cues</strong>, set realistic{" "}
            <strong>keystone habits</strong>, and avoid the all-or-nothing trap
            that often causes people to quit in the first two weeks.
          </p>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Why Visual Streak Tracking Works
          </h2>
          <p>
            Research shows that <strong>visual progress indicators</strong>{" "}
            increase adherence by up to 40 %. By turning streaks into sushi
            rolls, SushiHabits gamifies consistency - each completed day adds a
            bright sushi roll to your plate. Miss a day and you’ll see your
            sushi fade, nudging you to protect your streak.
          </p>
          <p>
            The playful interface reduces the mental friction that often keeps
            people from opening traditional productivity apps. Instead of charts
            and numbers, users interact with a colorful sushi plate that feels
            rewarding to fill.
          </p>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            The Habit Loop Explained
          </h2>
          <p>
            Every behavior follows a predictable loop:{" "}
            <strong>cue → craving → response → reward</strong>. SushiHabits
            highlights these four stages to help you design better routines. For
            example: cue (phone alarm), craving (wanting progress), response
            (log water intake), reward (seeing another sushi piece added to your
            plate).
          </p>
          <p>
            Understanding this loop makes it easier to troubleshoot why a habit
            fails and how to swap a bad habit for a better one.
          </p>
        </div>

        {/* Section 4 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Morning & Evening Routines that Boost Consistency
          </h2>
          <p>
            Many successful people use <strong>anchor routines</strong> in the
            morning and evening. Morning anchors might include hydration,
            sunlight exposure, light stretching or reading - all of which can be
            logged in SushiHabits. Evening anchors might include digital detox,
            gratitude journaling, and prepping clothes or meals for the next
            day.
          </p>
          <p>
            Our guides explain how to build these anchor habits step-by-step so
            they stick even during busy or stressful weeks.
          </p>
        </div>

        {/* Section 5 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Key Productivity Frameworks You’ll Learn
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Habit Stacking:</strong> pair a new habit with an existing
              daily routine for automatic follow-through.
            </li>
            <li>
              <strong>Two-Minute Rule:</strong> shrink a new habit so it takes
              under two minutes to reduce procrastination.
            </li>
            <li>
              <strong>Identity-Based Habits:</strong> focus on “becoming the
              type of person who…” to make the habit part of self-image.
            </li>
            <li>
              <strong>Implementation Intentions:</strong> use “if-then” plans
              that double the likelihood of completion.
            </li>
            <li>
              <strong>Compounding Consistency:</strong> how 1 % daily
              improvement leads to exponential results over time.
            </li>
            <li>
              <strong>Keystone Habits:</strong> like morning planning or evening
              clean-up that ripple into other positive changes.
            </li>
          </ul>
        </div>

        {/* Section 6 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Breaking Bad Habits with SushiHabits
          </h2>
          <p>
            Habit trackers aren’t only for adding good routines - they’re also
            powerful for
            <strong> breaking bad habits</strong>. Create a tracker for “Zero
            late-night scrolling” or “No-soda days” and watch your sushi plate
            fill each successful day.
          </p>
          <p>
            Using visual streaks to track avoidance behaviors builds
            self-awareness and accountability, while the fade-away rolls provide
            a subtle nudge to stay on course.
          </p>
        </div>

        {/* Section 7 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Popular Habits to Start With
          </h2>
          <p>
            Unsure where to begin? Start small with these common
            beginner-friendly goals:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>🧘 5-minute morning meditation</li>
            <li>💧 Drinking 8 cups of water</li>
            <li>📚 Reading 10 pages daily</li>
            <li>🚶 Hitting 7 000-step goal</li>
            <li>📒 Evening reflection journal</li>
            <li>🌙 Consistent 10 pm bedtime</li>
            <li>🥗 Adding one vegetable-rich meal a day</li>
          </ul>
        </div>

        {/* Section 8 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Using SushiHabits for Work, Study & Fitness
          </h2>
          <p>
            Professionals use SushiHabits to log{" "}
            <strong>deep-work hours</strong>, stand-up meetings, or inbox-zero
            days. Students track{" "}
            <strong>study blocks, flash-card reviews,</strong>
            and exam prep streaks. Fitness enthusiasts log{" "}
            <strong>steps, push-ups, yoga sessions</strong>, or even{" "}
            <strong>hydration goals</strong> - all in one playful dashboard.
          </p>
        </div>

        {/* Section 9 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Common Mistakes in Habit Tracking
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Adding too many new habits at once → start with 1-3 keystone
              habits.
            </li>
            <li>
              Setting vague goals → define habits as concrete actions like
              “drink 1 glass water after breakfast”.
            </li>
            <li>
              Relying only on motivation → build cues and environment triggers
              instead.
            </li>
            <li>
              Not reviewing progress → use weekly SushiHabits reports to reflect
              and tweak strategies.
            </li>
            <li>
              All-or-nothing mindset → missing one day isn’t failure; focus on
              never missing twice in a row.
            </li>
          </ul>
        </div>

        {/* Section 10 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Sushi-Themed Infographics & Learning Tools
          </h2>
          <p>
            Every core principle - from <strong>dopamine loops</strong> to
            <strong>circadian rhythm</strong> and <strong>task-batching</strong>{" "}
            - is distilled into{" "}
            <strong>share-worthy sushi-style infographics</strong> that make
            psychology memorable. These visuals help reduce bounce-rate and
            increase sharing on Pinterest and Instagram, improving organic reach
            for the site.
          </p>
        </div>

        {/* Section 11 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Gamification & Social Sharing
          </h2>
          <p>
            Gamification is key to habit adherence. SushiHabits lets users
            unlock
            <strong> sushi badges, streak milestones</strong>, and share weekly
            wins on social platforms. Public sharing increases accountability
            and helps build a supportive community around consistency.
          </p>
        </div>

        {/* Section 12 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Mobile-Friendly and Privacy-First
          </h2>
          <p>
            SushiHabits runs smoothly on any device and as a
            <strong> progressive web app (PWA)</strong> for offline use. No
            account is required to start; when you do create one, data is
            encrypted and never sold to advertisers.
          </p>
        </div>

        {/* Section 13 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Consistency Myths Debunked
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              Myth: “You need 21 days to form a habit.” → Reality: most habits
              need 60-90 days of repetition.
            </li>
            <li>
              Myth: “Missing one day resets progress.” → Reality: occasional
              skips don’t erase memory, just avoid back-to-back misses.
            </li>
            <li>
              Myth: “Willpower is enough.” → Reality: environment design and
              cues matter more than willpower.
            </li>
            <li>
              Myth: “Big goals build motivation.” → Reality: smaller daily wins
              compound motivation better.
            </li>
          </ul>
        </div>

        {/* Section 14 */}
        <div>
          <h2 className="text-2xl font-bold text-pink-900">
            Building a Consistency Culture
          </h2>
          <p>
            Our long-term vision is to help millions share streaks, celebrate
            milestones, and stay motivated by seeing progress in small steps.
            The sushi-themed approach keeps the tone fun, non-intimidating, and
            family-friendly - encouraging people of all ages to build healthier
            routines.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-bold text-pink-900">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 space-y-6 text-pink-800">
          {(jsonLd?.["@graph"]?.[1]?.mainEntity ?? []).map(
            (q: any, i: number) => (
              <div key={i}>
                <dt className="font-semibold">{q.name}</dt>
                <dd className="mt-1">{q.acceptedAnswer.text}</dd>
              </div>
            )
          )}
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-pink-200 bg-pink-50/30 py-5 text-center text-sm text-pink-700">
        © {new Date().getFullYear()} SushiHabits • Build habits you’ll keep
      </footer>
    </main>
  );
}
