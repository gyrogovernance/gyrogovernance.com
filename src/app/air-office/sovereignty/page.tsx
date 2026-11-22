import Image from "next/image";
import Link from "next/link";
import AirOfficeAudiencePage, { AudienceSection, audienceMetadata } from "@/components/AirOfficeAudiencePage";

const SOVEREIGNTY_DOC = "https://github.com/gyrogovernance/air-office/blob/main/docs/sovereignty.md";

const comparison = [
  ["Records live", "Your machine", "Notion cloud servers", "Microsoft cloud, tenant-bound"],
  ["Model choice", "Local endpoint or your own keys", "Notion's integrated AI", "Microsoft-managed"],
  ["Standards preloaded", "EU AI Act, NIST AI RMF, NIST GenAI Profile, OECD AI Principles", "None", "None"],
  ["Review workflows", "Policy Auditing, Quality Improvement, Meta-Evaluation", "Not built in", "Not built in"],
];

const controls = [
  {
    title: "You choose the model each time",
    copy: "A local model runs on your hardware and the request never leaves it. A hosted provider runs it under your own key, whether that is OpenAI, Anthropic, or another endpoint you configure.",
  },
  {
    title: "You approve what runs",
    copy: "In Settings and in chat you decide which tools may act, and whether a change waits for your approval first.",
  },
  {
    title: "You grant access folder by folder",
    copy: "Connecting a folder authorizes that folder only. Disconnecting it does not delete your files.",
  },
  {
    title: "You can take it all with you",
    copy: "Notes, conversations, and whole workspaces save in readable formats, so the record outlives the application.",
  },
];

const audit = [
  ["TruffleHog", "finds leaked secrets and credentials."],
  ["Trivy", "finds vulnerable dependencies and misconfiguration."],
  ["Semgrep", "scans our own source for risky patterns."],
  ["CodeQL", "runs deep semantic analysis over the codebase."],
  ["SkillSpector", "evaluates the Lab skills that ship with the app."],
];

const page = {
  route: "sovereignty" as const,
  title: "Private, Local-First AI Research: Citations, Evidence and Data Sovereignty",
  description:
    "Sensitive AI safety and policy work should not pass through a vendor server. AIR Office keeps collections, notes, and review records on your own disk, with per-request model choice and an audited build.",
  keywords: [
    "private AI research workspace",
    "local-first AI research workspace",
    "AI data sovereignty",
    "sensitive research data control",
    "AI research provenance",
    "grounded answers with citations",
    "local AI models",
    "bring your own key AI",
    "self-hosted AI workspace",
    "portable research records",
    "EU AI Act reference collection",
    "NIST AI RMF workspace",
  ],
  image: "/assets/air-office/workspace.webp",
  imageAlt: "Sources, notes and a cited AI answer together in a local-first workspace",
};

export const metadata = audienceMetadata(page);

export default function SovereigntyPage() {
  return (
    <AirOfficeAudiencePage
      {...page}
      headline="Private AI research, with every source attached."
      introduction="Sensitive AI safety and policy work should not have to pass through a vendor server to get an answer. AIR Office is a desktop application: your collections, notes, and review records are files on your own disk, and you choose per request which model runs the inference."
      closing={{
        marker: "🧾",
        title: "Local-first data sovereignty",
        children: (
          <>
            <p>
              Sovereignty is a claim you have to be able to answer for, usually to someone else. Two questions cover most of it.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-card-inner rounded-xl p-4 sm:p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Where does the work live?</h3>
                <p className="text-base">In files on your own machine, under your own account or none at all. Not in a workspace someone else operates.</p>
              </div>
              <div className="glass-card-inner rounded-xl p-4 sm:p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Who else can see it?</h3>
                <p className="text-base">Only a provider you named, only for a request you made, and only the part of the record that request needed.</p>
              </div>
            </div>
            <div className="pt-2 text-center">
              <Link
                href="/air-office/"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl transition-all duration-300 font-medium secondary-button"
              >
                <span className="text-sm sm:text-base">Explore AIR Office</span>
              </Link>
            </div>
          </>
        ),
      }}
    >
      <AudienceSection id="records" marker="🔒" title="Your work stays on your disk">
        <p>
          Collections, notes, chat history, and review records are files on your own machine. There is no account to create and no server holding a copy, so a policy draft or an unpublished evaluation is not logged anywhere before you decide it is sensitive.
        </p>
        <Image
          src={page.image}
          alt={page.imageAlt}
          width={960}
          height={540}
          className="w-full h-auto rounded-xl"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </AudienceSection>

      <AudienceSection id="controls" marker="🛡️" title="Embedded AI harness safety">
        <p>
          The agent runs inside the application, on your machine, under settings you control. Four of those settings decide what the harness is allowed to do.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {controls.map((item) => (
            <div key={item.title} className="glass-card-inner rounded-xl p-4 sm:p-6">
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-base">{item.copy}</p>
            </div>
          ))}
        </div>
      </AudienceSection>

      <AudienceSection id="compare" marker="⚖️" title="How it differs from a hosted workspace">
        <p>
          Notion AI and Microsoft 365 Copilot are capable workspaces. They are also hosted services, so the record lives on their infrastructure and the model is theirs to choose.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th></th>
                <th>AIR Office</th>
                <th>Notion AI</th>
                <th>Microsoft 365 Copilot</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, air, notion, copilot]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{air}</td>
                  <td>{notion}</td>
                  <td>{copilot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AudienceSection>

      <AudienceSection id="standards" marker="📐" title="Standards arrive with their edition">
        <p>
          Reference collections for the{" "}
          <Link href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" className="underline" target="_blank" rel="noopener noreferrer">
            EU AI Act
          </Link>
          , the{" "}
          <Link href="https://www.nist.gov/itl/ai-risk-management-framework" className="underline" target="_blank" rel="noopener noreferrer">
            NIST AI Risk Management Framework
          </Link>
          , the{" "}
          <Link href="https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" className="underline" target="_blank" rel="noopener noreferrer">
            NIST Generative AI Profile
          </Link>
          , and the{" "}
          <Link href="https://oecd.ai/en/ai-principles" className="underline" target="_blank" rel="noopener noreferrer">
            OECD AI Principles
          </Link>{" "}
          ship with the workspace. Each records its edition and its source.
        </p>
        <p>
          Development and evaluation work is covered by companion collections for UN SDG goals, OECD-DAC evaluation, and UNDP digital public infrastructure guidance. A memo can cite the version it was checked against, and a reviewer can confirm the clause still says the same thing next year.
        </p>
      </AudienceSection>

      <AudienceSection id="security" marker="🔬" title="Security is checked, not assumed">
        <p>
          Open source means the code can be inspected, and we inspect it before shipping. Every release passes through five checks, and a check that did not finish counts as a failure rather than a pass.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {audit.map(([tool, purpose]) => (
            <div key={tool} className="glass-card-inner rounded-xl p-4">
              <p className="text-base">
                <strong className="text-foreground">{tool}</strong> {purpose}
              </p>
            </div>
          ))}
        </div>
      </AudienceSection>
    </AirOfficeAudiencePage>
  );
}
