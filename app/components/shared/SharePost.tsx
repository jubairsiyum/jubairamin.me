"use client";

import {
  BiLogoTwitter,
  BiLogoLinkedinSquare,
  BiLogoFacebookSquare,
  BiLogoWhatsapp,
} from "react-icons/bi";

type props = {
  title: string;
  slug: string;
  description: string;
};

export default function SharePost({ title, slug, description }: props) {
  const blog = encodeURIComponent("https://jubairamin.me/blog/");
  const options = [
    {
      icon: BiLogoTwitter,
      name: "X / Twitter",
      shareUrl: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        "Thank you @jubair_siyum for writing this post."
      )}.%0A%0A${encodeURIComponent(title)}%0A%0A${blog}${slug}`,
    },
    {
      icon: BiLogoLinkedinSquare,
      name: "LinkedIn",
      shareUrl: `https://linkedin.com/sharing/share-offsite/?url=${blog}${slug}&title=${encodeURIComponent(
        title
      )}&summary=${encodeURIComponent(description)}`,
    },
    {
      icon: BiLogoFacebookSquare,
      name: "Facebook",
      shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${blog}${slug}`,
    },
    {
      icon: BiLogoWhatsapp,
      name: "WhatsApp",
      shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        "Read this article by Jubair Amin"
      )}.%0A%0A${encodeURIComponent(title)}%0A%0A${blog}${slug}`,
    },
  ];

  const openPopup = (url: string) => {
    window.open(
      url,
      "Social Share",
      "width=600,height=600,resizable=yes,scrollbars=yes,status=yes"
    );
  };

  return (
    <section className="p-6 bg-surface-cream border-4 border-ink shadow-brutal-sm">
      <h3 className="font-display font-black uppercase tracking-widest text-sm text-ink mb-4 border-b-4 border-ink inline-block pb-1">
        Share Post
      </h3>

      <div className="flex flex-wrap items-center gap-3">
        {options.map((data) => (
          <button
            type="button"
            key={data.name}
            onClick={() => openPopup(data.shareUrl)}
            title={`Share to ${data.name}`}
            aria-label={`Share to ${data.name}`}
            className="w-12 h-12 grid place-content-center text-2xl bg-surface text-ink border-4 border-ink shadow-brutal-xs hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-[transform,background-color,color] duration-150 cursor-pointer"
          >
            <data.icon aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}
