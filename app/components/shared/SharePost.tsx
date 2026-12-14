"use client";

import {
  BiLogoTwitter,
  BiLogoLinkedinSquare,
  BiLogoFacebookSquare,
  BiLogoWhatsapp,
} from "react-icons/bi";

type SharePostProps = {
  title: string;
  slug: string;
  description: string;
  basePath?: string;
};

export default function SharePost({
  title,
  slug,
  description,
  basePath = "/blog/",
}: SharePostProps) {
  const fullUrl = encodeURIComponent(`https://jubairamin.pro${basePath}${slug}`);
  const options = [
    {
      icon: BiLogoTwitter,
      name: "X",
      shareUrl: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `${title} by @jubair_siyum`
      )}&url=${fullUrl}`,
    },
    {
      icon: BiLogoLinkedinSquare,
      name: "LinkedIn",
      shareUrl: `https://linkedin.com/sharing/share-offsite/?url=${fullUrl}&title=${encodeURIComponent(
        title
      )}&summary=${encodeURIComponent(description)}`,
    },
    {
      icon: BiLogoFacebookSquare,
      name: "Facebook",
      shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${fullUrl}`,
    },
    {
      icon: BiLogoWhatsapp,
      name: "WhatsApp",
      shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `${title} | https://jubairamin.pro${basePath}${slug}`
      )}`,
    },
  ];

  const openPopup = (url: string) => {
    window.open(
      url,
      "Social Share",
      "width=600,height=600,resizable=yes,scrollbars=yes"
    );
  };

  return (
    <section className="card-surface rounded-lg p-5">
      <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted mb-3">
        Share Article
      </h3>
      <div className="flex flex-wrap items-center gap-2">
        {options.map((data) => (
          <button
            type="button"
            key={data.name}
            onClick={() => openPopup(data.shareUrl)}
            title={`Share on ${data.name}`}
            aria-label={`Share on ${data.name}`}
            className="h-9 w-9 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-ink hover:text-canvas shadow-[2px_2px_0_0_var(--shadow-hard)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <data.icon className="text-lg" aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}
