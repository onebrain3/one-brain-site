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

      <div className="mt-10 space-y-10 text-[#334155] leading-relaxed">
        <section>
          <p>
            One Brain ("we", "us", or "our") is committed to protecting your privacy. This policy
            explains what information we collect, how we use it, and your rights regarding your
            data when you use the One Brain app.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Information We Collect</h2>
          <div className="space-y-4">
            <div>
              <p className="font-medium text-[#0F172A]">Account Information</p>
              <p className="mt-1 text-sm">
                When you sign in with Apple or email, we collect your name and email address to
                create and identify your account.
              </p>
            </div>
            <div>
              <p className="font-medium text-[#0F172A]">Tasks, Events &amp; Inbox Items</p>
              <p className="mt-1 text-sm">
                Content you create in the app — tasks, calendar events, and inbox entries — is
                stored in Firebase Firestore (hosted by Google) so it syncs across your sessions.
              </p>
            </div>
            <div>
              <p className="font-medium text-[#0F172A]">Apple Calendar</p>
              <p className="mt-1 text-sm">
                If you grant permission, we read your Apple Calendar events to display them
                alongside your tasks. This data is read on-device only and is never sent to or
                stored on our servers.
              </p>
            </div>
            <div>
              <p className="font-medium text-[#0F172A]">Notifications</p>
              <p className="mt-1 text-sm">
                We request permission to send you local notifications — morning briefings and task
                reminders. These are generated and delivered entirely on your device. No
                notification content leaves your device.
              </p>
            </div>
            <div>
              <p className="font-medium text-[#0F172A]">Purchase Information</p>
              <p className="mt-1 text-sm">
                Subscriptions are processed by Apple via In-App Purchase. We do not collect or
                store your payment details. We receive only a confirmation of your subscription
                status from Apple&apos;s StoreKit.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">How We Use Your Information</h2>
          <ul className="space-y-2 list-disc list-inside text-sm">
            <li>To authenticate you and keep your data synced across sessions</li>
            <li>To display your tasks, events, and inbox in the app</li>
            <li>To deliver local notifications you have configured</li>
            <li>To verify your subscription status</li>
          </ul>
          <p className="mt-4 text-sm">
            We do not sell your data. We do not use your data for advertising. We do not share
            your data with any third parties except as strictly necessary to operate the service
            (Firebase, hosted by Google, for data storage and authentication).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Third-Party Services</h2>
          <p className="text-sm">
            One Brain uses the following third-party services, each governed by their own privacy
            policies:
          </p>
          <ul className="mt-3 space-y-2 list-disc list-inside text-sm">
            <li>
              <strong>Firebase (Google)</strong> — authentication and data storage
            </li>
            <li>
              <strong>Apple Sign In</strong> — optional sign-in method
            </li>
            <li>
              <strong>Apple StoreKit</strong> — in-app subscription processing
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Data Security</h2>
          <p className="text-sm">
            Your data is stored in Firebase Firestore with security rules that ensure only you can
            access your own data. All data is transmitted over encrypted connections (HTTPS/TLS).
            We take reasonable measures to protect your information, but no method of electronic
            storage or transmission is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Data Retention &amp; Deletion</h2>
          <p className="text-sm">
            Your data is retained as long as your account is active. If you wish to delete your
            account and all associated data, please contact us at{" "}
            <a
              href="mailto:support.onebrain@gmail.com"
              className="text-[#0F172A] underline underline-offset-2 hover:opacity-60 transition"
            >
              support.onebrain@gmail.com
            </a>{" "}
            and we will process the deletion within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Children&apos;s Privacy</h2>
          <p className="text-sm">
            One Brain is not directed to children under 13. We do not knowingly collect personal
            information from children under 13. If you believe a child has provided us with
            personal information, please contact us and we will delete it promptly.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Changes to This Policy</h2>
          <p className="text-sm">
            We may update this policy from time to time. We will notify you of material changes by
            updating the date at the top of this page. Continued use of the app after changes
            constitutes acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Contact Us</h2>
          <p className="text-sm">
            If you have any questions or requests regarding this privacy policy, please contact us
            at{" "}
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
