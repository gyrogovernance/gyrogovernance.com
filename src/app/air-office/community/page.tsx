import Link from "next/link";
import ZoomableImage from "@/components/ZoomableImage";
import AirOfficeAudiencePage, { AudienceSection, audienceMetadata } from "@/components/AirOfficeAudiencePage";

const page = {
  route: "community" as const,
  title: "Open AI Safety Research Infrastructure for Communities and Funders",
  description:
    "AIR Office is free, MIT-licensed research infrastructure for fellowships, institutes and independent researchers. Grounded sources, review workflows, and an integrated code workbench on your own machine.",
  keywords: [
    "open AI safety research infrastructure",
    "AI safety fellowship",
    "research capacity building",
    "open source research tools",
    "institutional memory",
    "AI governance research",
    "public goods technology",
    "research programme infrastructure",
    "NGO programme design tools",
    "OWASP AI security assessment",
    "AI safety teaching materials",
    "reusable research methods",
  ],
  image: "/assets/air-office/Fellowship.webp",
  imageAlt: "Fellowship working inside the AIR Office desktop workspace",
};

export const metadata = audienceMetadata(page);

const audiences = [
  {
    title: "Running a literature review",
    copy: "You keep the papers in one collection, ask grounded questions, compare two models on the same prompt, and write the synthesis beside the sources it came from.",
  },
  {
    title: "Writing against a standard",
    copy: "You map each claim to the clause behind it, produce an attributed draft, and keep the review note with the submission so the reviewer can check your reasoning.",
  },
  {
    title: "Working without a lab budget",
    copy: "There are no seats to buy, no institutional account to arrange, no licence to negotiate, and no usage limit. Inference costs are hardware costs rather than API fees, and you install the application and start working.",
  },
  {
    title: "Reviewing security practice",
    copy: "You apply an OWASP-grounded method with the repository connected, and the diagnostic record stays with the project it belongs to.",
  },
  {
    title: "Running a development programme",
    copy: "The NGO Playbook covers programme design, SDG alignment, monitoring and evaluation, and funding strategy, with reference collections for UN SDG goals, OECD-DAC evaluation, and UNDP digital public infrastructure guidance.",
  },
  {
    title: "Teaching a method",
    copy: "A protocol, its prompts, and its source collection become one package a student can install, so a course teaches the same method every term instead of a description of it.",
  },
];

export default function CommunityPage() {
  return (
    <AirOfficeAudiencePage
      {...page}
      headline="Open AI research infrastructure, free to adopt."
      introduction="Grounded knowledge collections, review workflows, and a code workbench on your own machine. The software is free and open source, so fellowships and small research teams can adopt it without requisitioning a platform."
      closing={{
        marker: "💻",
        title: "Built to last",
        children: (
          <>
            <ul className="space-y-3 list-disc pl-5">
              <li><strong className="text-foreground">Grounded Knowledge collections</strong> search your source material and return citations you can open and check.</li>
              <li><strong className="text-foreground">Specialized Actions</strong> check structure, unsupported claims, and reporting before the draft leaves your machine.</li>
              <li><strong className="text-foreground">Portable records</strong> export in open formats, so a dataset or a protocol survives a change of platform.</li>
              <li><strong className="text-foreground">Open source</strong> on GitHub, so the software can outlive any single vendor, including us.</li>
            </ul>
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
      <AudienceSection id="who" marker="🔎" title="Who it is for">
        <div className="grid gap-4 sm:grid-cols-2">
          {audiences.map((item) => (
            <div key={item.title} className="glass-card-inner rounded-xl p-4 sm:p-6">
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-base">{item.copy}</p>
            </div>
          ))}
        </div>
      </AudienceSection>

      <AudienceSection id="practice" marker="🧩" title="What a cohort leaves behind">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass-card-inner rounded-xl p-4 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 mb-2">Fellowship</p>
            <h3 className="text-lg font-bold text-foreground mb-2">Run the work</h3>
            <p className="text-base">Programmes, references, methods, and review practice sit in one workspace, so the next fellow inherits the context rather than a set of instructions.</p>
          </div>
          <div className="glass-card-inner rounded-xl p-4 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 mb-2">Craft</p>
            <h3 className="text-lg font-bold text-foreground mb-2">Package the method</h3>
            <p className="text-base">You turn a working protocol, its prompts, and its source collections into an installable package that other people can run.</p>
          </div>
          <div className="glass-card-inner rounded-xl p-4 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300 mb-2">Market</p>
            <h3 className="text-lg font-bold text-foreground mb-2">Share the result</h3>
            <p className="text-base">You distribute the package as an editable copy. The institute that adopts it adapts it, and the next cohort starts from a better position.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ZoomableImage src="/assets/air-office/Fellowship.webp" alt="Fellowship programmes inside the AIR Office desktop workspace" width={960} height={540} sizes="(max-width: 768px) 100vw, 480px" />
          <ZoomableImage src="/assets/air-office/market.webp" alt="Packaged methods and reference resources installed from the AIR Office library" width={960} height={540} sizes="(max-width: 768px) 100vw, 480px" />
        </div>
      </AudienceSection>

      <AudienceSection id="playbooks" marker="📦" title="Two playbooks ship with it">
        <p>
          A playbook packages skills, agents, and Actions for one kind of work, so a team starts from a method instead of a blank prompt.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="glass-card-inner rounded-xl p-4 sm:p-6">
            <h3 className="text-lg font-bold text-foreground mb-2">Security Playbook</h3>
            <p className="text-base">
              OWASP-grounded assessment methods for AI agents, applications, and code, with companion security reference packs. The integrated code workbench runs diagnostics without leaving the app.
            </p>
          </div>
          <div className="glass-card-inner rounded-xl p-4 sm:p-6">
            <h3 className="text-lg font-bold text-foreground mb-2">NGO Playbook</h3>
            <p className="text-base">
              Programme design, SDG alignment, monitoring and evaluation, and funding strategy, adapted from NGO Agent Skills by Lijie Zhou, with development reference packs alongside.
            </p>
          </div>
        </div>
      </AudienceSection>

      <AudienceSection id="participate" marker="🌍" title="What we are looking for">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="glass-card-inner rounded-xl p-4 sm:p-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">Work and resources</p>
            <h3 className="text-lg font-bold text-foreground">Material we can host</h3>
            <p className="text-base">
              We are collecting research methods that other people can install and run. The material we want is work that already exists but is hard to reuse: evaluation protocols, evidence dossiers, policy submissions, threat models, incident write-ups, teaching collections, and the reference sets behind them.
            </p>
            <p className="text-base">
              If a method of yours produced a result, we can help you package it and publish it with your name on it.
            </p>
            <a
              href="https://github.com/gyrogovernance/air-office/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block underline font-semibold text-foreground"
            >
              Submit material on GitHub
            </a>
          </div>
          <div className="glass-card-inner rounded-xl p-4 sm:p-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">Funders and partners</p>
            <h3 className="text-lg font-bold text-foreground">What a grant changes</h3>
            <p className="text-base">
              A fellowship usually produces one cohort and one report. The same money spent here produces a method that later cohorts inherit, and evidence that stays citable after the project closes.
            </p>
            <p className="text-base">
              Without shared infrastructure, the next team repeats the work on a different tool, with the earlier findings out of reach.
            </p>
            <a
              href="mailto:basilkorompilias@gmail.com?subject=AIR%20Office%20programme%20or%20funding"
              className="inline-block underline font-semibold text-foreground"
            >
              Discuss a programme or funding
            </a>
          </div>
        </div>
      </AudienceSection>
    </AirOfficeAudiencePage>
  );
}
