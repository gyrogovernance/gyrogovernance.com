import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LiquidGlassCard } from "@/components/LiquidGlassCard";
import SoftwareSchema from "@/components/SoftwareSchema";

const REPOSITORY = "https://github.com/gyrogovernance/air-office";
const RELEASE = "https://github.com/gyrogovernance/air-office/releases/tag/0.1.0-AIR_Office_Alpha";

export type AudienceSection = {
  id: string;
  marker: string;
  title: string;
  children: ReactNode;
};

export type AudiencePageProps = {
  route: "community" | "sovereignty";
  title: string;
  description: string;
  keywords: string[];
  headline: string;
  introduction: string;
  image: string;
  imageAlt: string;
  closing: { marker: string; title: string; children: ReactNode };
  children: ReactNode;
};

export function audienceMetadata({
  route,
  title,
  description,
  keywords,
  image,
  imageAlt,
}: Pick<
  AudiencePageProps,
  "route" | "title" | "description" | "keywords" | "image" | "imageAlt"
>): Metadata {
  const url = `https://gyrogovernance.com/air-office/${route}`;

  return {
    title: { absolute: `${title} | Gyro Governance` },
    description,
    keywords: ["AIR Office", ...keywords],
    authors: [{ name: "Gyro Governance" }],
    creator: "Gyro Governance",
    publisher: "Gyro Governance",
    category: "technology",
    metadataBase: new URL("https://gyrogovernance.com"),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Gyro Governance",
      type: "website",
      images: [{ url: image, width: 1200, height: 800, alt: imageAlt }],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@gyrogovernance",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function AudienceSection({ id, marker, title, children }: AudienceSection) {
  return (
    <div id={id} className="mb-12 animate-fade-in-up scroll-mt-32">
      <LiquidGlassCard className="glass-card glass-card-cyan rounded-[2rem] overflow-hidden shadow-2xl">
        <div className="relative z-10 p-4 sm:p-6 md:p-8 space-y-6">
          <div className="text-center">
            <div className="text-6xl mb-4" aria-hidden="true">{marker}</div>
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
          </div>
          <div className="space-y-4 text-foreground-secondary text-base sm:text-lg">{children}</div>
        </div>
      </LiquidGlassCard>
    </div>
  );
}

export default function AirOfficeAudiencePage(props: AudiencePageProps) {
  const pageUrl = `https://gyrogovernance.com/air-office/${props.route}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://gyrogovernance.com/" },
      { "@type": "ListItem", position: 2, name: "AIR Office", item: "https://gyrogovernance.com/air-office/" },
      { "@type": "ListItem", position: 3, name: props.title, item: pageUrl },
    ],
  };
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: props.title,
    description: props.description,
    url: pageUrl,
    isPartOf: { "@type": "WebSite", name: "Gyro Governance", url: "https://gyrogovernance.com" },
    about: { "@type": "SoftwareApplication", name: "AIR Office", url: "https://gyrogovernance.com/air-office/" },
    primaryImageOfPage: { "@type": "ImageObject", url: `https://gyrogovernance.com${props.image}` },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
      <SoftwareSchema
        name={`AIR Office: ${props.title}`}
        description={props.description}
        url={pageUrl}
        codeRepository={REPOSITORY}
        applicationCategory="DesktopApplication"
        operatingSystem="Windows 10+, macOS 12+"
        keywords={props.keywords}
        softwareVersion="0.1.0-AIR_Office_Alpha"
        datePublished="2026-11-11"
        downloadUrl={RELEASE}
        screenshot={`https://gyrogovernance.com${props.image}`}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <div className="mb-12 animate-fade-in-up">
        <LiquidGlassCard className="glass-card glass-card-cyan rounded-[2rem] overflow-hidden shadow-2xl">
          <div className="relative z-10 p-4 sm:p-6 md:p-8 text-center">
            <Image
              src="/assets/air_office_icon.png"
              alt="AIR Office app icon"
              width={110}
              height={110}
              className="mx-auto mb-4 h-auto w-24 sm:w-28"
              sizes="(max-width: 640px) 96px, 112px"
              priority
            />
            <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-700 dark:text-cyan-300">
              Free and open source
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">{props.headline}</h1>
            <p className="text-lg font-semibold text-foreground-secondary max-w-3xl mx-auto">
              {props.introduction}
            </p>
          </div>
        </LiquidGlassCard>
      </div>

      {props.children}

      <AudienceSection id="next" marker={props.closing.marker} title={props.closing.title}>
        {props.closing.children}
      </AudienceSection>
    </div>
  );
}
