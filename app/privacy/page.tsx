import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — One Brain",
};

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/" className="text-sm text-[#94A3B8] hover:text-[#0F172A] transition">
        ← One Brain
      </Link>

      <h1 className="mt-8 text-3xl font-bold tracking-tight text-[#0F172A]">Privacy Policy</h1>
      <p className="mt-2 text-sm text-[#94A3B8]">Last updated: May 15, 2026</p>

      <div className="mt-10 space-y-8 text-[#334155] leading-relaxed">
        <section>
          <p>
            One Brain ("we", "us", or "our") built the One Brain app as a productivity tool. This
            page informs you of our policies regarding the collection, use, and disclosure of
            personal data when you use our app.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">Information We Collect</h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>
              <strong>Account information</strong> — When you sign in with Apple or email, we
              collect your name and email address.
            </li>
            <li>
              <strong>Task and calendar data</strong> — Tasks, events, and inbox items you create
              are stored in our database (Firebase Firestore) to sync across sessions.
            </li>
            <li>
              <strong>Apple Calendar</strong> — If you grant permission, we read your Apple Calendar
              events to display them alongside your tasks. This data is never stored on our servers.
            </li>
            <li>
              <strong>Notification permissions</strong> — We request permission to send you local
              notifications (morning briefings, task reminders). No notification data leaves your
              device.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">How We Use Your Information</h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>To authenticate you and sync your data across sessions</li>
            <li>To display your tasks and calendar in the app</li>
            <li>To send you local notifications you have configured</li>
          </ul>
          <p className="mt-3">
            We do not sell your data. We do not share your data with third parties except as
            required to operate the service (Firebase, hosted by Google).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">Data Retention</h2>
          <p>
            Your data is stored as long as your account is active. You can delete your account and
            all associated data by contacting us.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">Children&apos;s Privacy</h2>
          <p>
            One Brain is not directed to children under 13. We do not knowingly collect data from
            children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">Changes to This Policy</h2>
          <p>
            We may update this policy from time to time. We will notify you of any changes by
            updating the date at the top of this page.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-3">Contact Us</h2>
          <p>
            If you have any questions about this privacy policy, please contact us at{" "}
            <a
              href="mailto:support.onebrain@gmail.com"
              className="text-[#0F172A] underline underline-offset-2 hover:opacity-60 transition"
            >
              support.onebrain@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
