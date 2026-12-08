// CPSY 300 Team Project, Phase 3 — GIVEN TEMPLATE. YOUR TEAM COMPLETES IT.
// Replace EVERY [square-bracket] part with your own words, then delete the yellow box at the top.
// The brief (step 10) says what each part must say, and the report explains which law applies.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is operated by Group 4 (Arshdeep Singh, John Ethan Go,
        and Luke Spivak) as a student project at SAIT. If operated as a
        small business in Alberta, Alberta&apos;s Personal Information
        Protection Act (PIPA) would apply to its collection, use and
        disclosure of personal information within the province.
        Canada&apos;s Personal Information Protection and Electronic
        Documents Act (PIPEDA) would apply to personal information
        crossing provincial or national borders in the course of
        commercial activities.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          Each review contains your GitHub account name, a generated review ID,
          the recipe ID, recipe name and diet category, your rating and comment,
          and the submission time. When analysis succeeds, we also store the
          comment&apos;s sentiment, confidence scores and key phrases. Reviews
          pass through Azure Service Bus before being stored in Azure Cosmos DB.
        </p>
        <p>
          Processing logs in Application Insights include your account name,
          review and recipe identifiers, rating, sentiment and processing
          diagnostics. Azure&apos;s sign-in service uses a cookie in your browser
          to maintain your signed-in session. GitHub handles your password;
          our review records do not store it.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>Your account name attributes the review to you. Recipe details attach
          it to the correct recipe, and ratings and comments communicate your
          feedback. The submission time orders recent reviews, while the review
          ID prevents duplicate storage when a queued message is delivered again.
          Sentiment and key phrases summarize the comment; confidence scores
          describe the AI result. The queue supports background processing,
          logs help diagnose failures, and the cookie maintains sign-in.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>Anyone can read the dashboard, including reviewer names, ratings,
          comments, recipe details, sentiments and key phrases. Our public
          reviews API also returns review identifiers, submission times and AI
          confidence scores. Avoid putting private information in a public comment.</p>
          <p>
          Reviews are stored in Azure Cosmos DB in Canada Central.
          Microsoft&apos;s Azure AI Language service processes each non-empty
          comment in Canada Central to identify sentiment and key
          phrases. Application Insights logs are stored in a Log Analytics
          workspace in Canada Central. Project operators with
          the necessary Azure permissions can access these records.
        </p>
        <p>
          GitHub, a US company, handles sign-in. Its privacy statement allows
          personal information to be processed in the United States and other
          countries, so we cannot promise that all sign-in information stays
          in Canada.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>
          Reviews remain in the active database until the project is taken down
          at the end of the term, after the presentation, unless removed earlier
          following a verified request. Processing logs are retained for
          30 days under the workspace settings.
          Project teardown does not delete the separate log workspace. Deleting
          a review does not automatically erase its processing logs.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
<p>
          You can browse recipes without signing in or submitting a review.
          Signing out ends your app session but does not delete reviews already
          submitted. For access to your review information, a correction or
          deletion request, or a privacy concern, contact Ethan Go
          at johnethan.go@edu.sait.ca. Include your GitHub account name, the recipe
          and the approximate submission time. We will verify ownership before
          changing or removing a review. Requests are handled manually; there is
          no self-service deletion button.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
<p>
          We would contain the exposure, preserve necessary evidence, assess the
          information affected, and promptly inform the privacy contact and
          course instructor. We would explain the incident and protective steps
          to affected people and document the response.
        </p>
        <p>
          Under the Alberta business scenario, a breach creating a real risk of
          significant harm would be reported to Alberta&apos;s Information and
          Privacy Commissioner without unreasonable delay. We would follow the
          Commissioner&apos;s directions on notifying affected individuals.
          Where PIPEDA applies and that risk threshold is met, we would report
          to the federal Privacy Commissioner and notify affected individuals
          as soon as feasible.
        </p>
      </section>
    </main>
  );
}
