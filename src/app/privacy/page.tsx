import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Privacy Policy — Lead Legend",
};

export default function PrivacyPage() {
  return (
    <div className="flex-1 bg-background">
      <main className="mx-auto max-w-2xl px-6 py-12">
        <Link href="/" aria-label="Lead Legend home">
          <Logo />
        </Link>

        <h1 className="mt-10 font-display text-3xl font-medium tracking-tight text-ink">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-zinc-500">Last updated December 14, 2026</p>

        <p className="mt-6 text-sm leading-relaxed text-zinc-600">
          Lead Legend is software that residential roofing companies use to follow up on calls and
          messages from potential customers and to book estimates. This policy covers the people who
          use Lead Legend and the people who contact a company that uses it.
        </p>

        <Section title="What we collect">
          <ul className="list-disc space-y-2 pl-5">
            <li>Account details of company users: name and email address. Passwords are handled by our authentication provider.</li>
            <li>Company details: business name, phone numbers, common questions and answers, and assistant settings.</li>
            <li>Lead details: name, phone number, email, address, lead source and status.</li>
            <li>Text messages sent and received, records of missed or completed calls, and booked appointments.</li>
          </ul>
        </Section>

        <Section title="How we use it">
          <p>
            To record leads, send and receive messages, draft suggested replies, book estimates and
            show the company its own results. We do not sell personal information.
          </p>
        </Section>

        <Section title="Text messaging">
          <p>
            If you call or text a company that uses Lead Legend, you may receive text messages from
            that company in response. Message frequency varies. Message and data rates may apply.
            Reply STOP to stop receiving messages, or START to resume.
          </p>
          <p>
            Mobile phone numbers and text messaging consent are not sold or shared with third parties
            or affiliates for their marketing purposes.
          </p>
        </Section>

        <Section title="Google Calendar">
          <p>
            A company can connect its Google Calendar. Lead Legend uses that access only to check
            whether a requested time is busy and to create estimate appointments. The connection
            token is stored encrypted and is deleted when the calendar is disconnected. Access can
            also be removed at any time from your Google account permissions.
          </p>
          <p>
            Lead Legend&apos;s use and transfer of information received from Google APIs adheres to
            the{" "}
            <a className="link-quiet" href="https://developers.google.com/terms/api-services-user-data-policy">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements. Google Calendar data is not sold, used for
            advertising or sent to AI models.
          </p>
        </Section>

        <Section title="Service providers">
          <p>
            We share information only with the providers needed to run the service: Supabase
            (database and sign-in), Vercel (hosting), Twilio (calls and texts), Anthropic (drafting
            suggested replies from the conversation and company settings) and Google (calendar).
            Information may also be disclosed where the law requires it.
          </p>
        </Section>

        <Section title="Access, correction and deletion">
          <p>
            Lead information belongs to the company you contacted. To see, correct or delete your
            information, contact that company. Information is kept while the company uses the
            service, unless deletion is requested.
          </p>
        </Section>

        <Section title="Changes">
          <p>If this policy changes, we will post the new version on this page.</p>
        </Section>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-base font-semibold text-zinc-900">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-600">{children}</div>
    </section>
  );
}
