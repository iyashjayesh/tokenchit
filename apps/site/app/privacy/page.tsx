import type { Metadata } from "next";

import { PageShell } from "@/components/page-shell";
import { openGraphFor, PRIVACY_CONTACT, SITE_URL } from "@/lib/site";

import styles from "./privacy.module.css";

/*
 * The privacy notice.
 *
 * The landing page says "not a policy page" about its test output, and that stays true: the
 * tests are the guarantees. This page is the other thing India's Digital Personal Data
 * Protection Act, 2023 asks for — a notice, given before collection, that says what is
 * collected, why, how to withdraw, and whom to complain to (Sections 5, 6, 8(10), 11-14).
 *
 * Every retention figure here is a fact about the code, with its source named beside it, so
 * a change to one of those files is a change to this page too.
 */

const TITLE = "Privacy notice · tokenchit";
const DESCRIPTION =
  "What tokenchit.app stores when you publish, why, how long it keeps it, and how to see, " +
  "correct or delete it.";

/** Bumped by hand whenever the substance of the notice changes. */
const UPDATED = "23 November 2026";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: openGraphFor({ title: TITLE, description: DESCRIPTION, path: "/privacy" }),
  alternates: { canonical: "/privacy" },
};

const mail = `mailto:${PRIVACY_CONTACT.email}`;

export default function PrivacyPage() {
  return (
    <PageShell crumbs={[{ href: "/privacy", label: "privacy" }]}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>Last updated {UPDATED}</p>
        <h1 className={styles.h1}>Privacy notice</h1>
        <p className={styles.body}>
          This notice covers <span className={styles.strong}>tokenchit.app</span>: the public
          board, profile pages and hosted cards. It is written for India&apos;s Digital Personal
          Data Protection Act, 2023 and applies to everyone who publishes, wherever they are.
        </p>
        <p className={styles.body}>
          The CLI on its own sends nothing. <code>tokenchit sync</code> and{" "}
          <code>generate --no-publish</code> read your logs and write a card on your machine, and
          none of that reaches us. This notice is only about what happens when you choose to{" "}
          <code>publish</code>.
        </p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.h2}>Who is responsible</h2>
        <p className={styles.body}>
          tokenchit.app is run by {PRIVACY_CONTACT.name}, who decides what is collected and why
          (the &ldquo;Data Fiduciary&rdquo; under the Act). The grievance contact is at the
          bottom of this page.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>What is collected when you publish</h2>
        <ul className={styles.list}>
          <li>
            <span className={styles.strong}>Your GitHub handle</span>, and your numeric GitHub
            account id if you sign in. Shown publicly on the board and your profile.
          </li>
          <li>
            <span className={styles.strong}>Usage figures</span>: daily token totals and
            equivalent cost by agent, the models used, streak and active-day counts, and the CLI
            version. Shown publicly. Every publish is also kept as a dated record so a disputed
            figure can be checked.
          </li>
          <li>
            <span className={styles.strong}>Your GitHub avatar</span>, fetched by our server
            using your account id and cached for up to 7 days, so visitors&apos; browsers never
            contact GitHub.
          </li>
          <li>
            <span className={styles.strong}>API key hashes</span>. The key on your machine is
            stored here only as a SHA-256 hash. The GitHub access token used to sign in is used
            once and never stored.
          </li>
        </ul>
        <p className={styles.body}>
          <span className={styles.strong}>Never collected:</span> prompts, replies, code, file
          paths, branch or repository names, or your email address.{" "}
          <code>tokenchit publish --dry-run</code> prints the exact bytes that would be sent.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Collected from anyone who visits</h2>
        <ul className={styles.list}>
          <li>
            <span className={styles.strong}>Rate-limit counters</span> keyed on a SHA-256 hash of
            your IP address, never the address itself. Deleted after one day.
          </li>
          <li>
            <span className={styles.strong}>Analytics</span> from a self-hosted Umami instance:
            page views, referrers and a few named events, with no cookies. Your browser&apos;s
            Do Not Track setting turns it off.
          </li>
          <li>
            <span className={styles.strong}>Sign-in hand-off codes</span> shown on the login
            page. Deleted an hour after GitHub&apos;s code expires.
          </li>
          <li>
            <span className={styles.strong}>Server request logs</span> (IP address, user agent,
            URL) kept by our hosting provider for security and abuse detection.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Why, and on what basis</h2>
        <p className={styles.body}>
          Only to run the public board you asked to join: to rank and display your figures, to
          prove a handle belongs to whoever claims it, and to keep the service safe from abuse.
          The basis is your consent, which you give by answering <code>y</code> when{" "}
          <code>generate</code> asks, or by running <code>publish</code> or{" "}
          <code>generate --publish</code> yourself. Nothing is sold, shared for advertising, or
          used to train models.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>18 and over only</h2>
        <p className={styles.body}>
          The board is for adults. Under the Act anyone under 18 is a child, and publishing a
          child&apos;s data needs verifiable parental consent, which this service does not
          collect. If you are under 18, please do not publish. If you believe a row belongs to a
          child, write to the contact below and it will be removed.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>How long it is kept</h2>
        <p className={styles.body}>
          Your account, published figures and their history are kept until you delete them or
          ask us to. Deletion is immediate and complete: the account, every submission, every
          daily figure and every API key go together. The profile page and hosted card stop
          working at once, though copies cached by browsers or link previews may take a few days
          to expire.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Your rights, and how to use them</h2>
        <ul className={styles.list}>
          <li>
            <span className={styles.strong}>See what is held:</span>{" "}
            <code>tokenchit whoami --export data.json</code> saves everything the board holds
            about you.
          </li>
          <li>
            <span className={styles.strong}>Correct it:</span> publish again. Each publish
            replaces your figures.
          </li>
          <li>
            <span className={styles.strong}>Withdraw consent and erase it:</span>{" "}
            <code>tokenchit unpublish</code>. Withdrawing is as easy as giving consent, and
            nothing published before you withdraw is kept afterwards.
          </li>
          <li>
            <span className={styles.strong}>A row under your handle that you did not
            publish:</span> run <code>tokenchit login</code> as that GitHub account, which claims
            the row and hides its figures, then <code>tokenchit unpublish</code>. Or write to the
            contact below.
          </li>
          <li>
            <span className={styles.strong}>Nominate someone</span> to act for you if you die or
            become unable to: tell the contact below who that is.
          </li>
        </ul>
        <p className={styles.body}>
          Anything the commands above cannot do, write to the contact below. We aim to reply
          within 30 days.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Where it is stored, and how it is protected</h2>
        <p className={styles.body}>
          The site runs on Vercel and the database on Neon. Both may store data outside India.
          The database cannot be reached from browsers at all, only by our own server, and
          keys are stored only as hashes. If a breach affects your data, we will tell the
          Data Protection Board of India and you without delay, here and on the{" "}
          <a href="https://github.com/iyashjayesh/tokenchit">GitHub repository</a>. Security
          problems can be reported as described in the repository&apos;s SECURITY.md.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>Grievance contact</h2>
        <p className={styles.contact}>
          {PRIVACY_CONTACT.name}
          <br />
          <a href={mail}>{PRIVACY_CONTACT.email}</a>
        </p>
        <p className={styles.body}>
          Please include your GitHub handle. If you are not satisfied with the response, you
          can complain to the Data Protection Board of India.
        </p>
        <p className={styles.body}>
          Changes to this notice are published at <a href={`${SITE_URL}/privacy`}>{`${SITE_URL}/privacy`}</a>{" "}
          with a new date at the top.
        </p>
      </section>
    </PageShell>
  );
}
