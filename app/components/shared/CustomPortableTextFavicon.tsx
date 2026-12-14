import Link from "next/link";
import { PortableTextComponents } from "@portabletext/react";
import Favicon from "../../utils/favicon";
import RefLink from "./RefLink";

export const CustomPortableTextFavicon: PortableTextComponents = {
  block: {
    h3: ({ children }) => (
      <h3 className="font-display font-black uppercase tracking-tight text-2xl mt-8 mb-3 text-ink scroll-mt-24">
        <Link
          href={`#${children?.toString().toLowerCase().replaceAll(" ", "-")}`}
          className="hover:text-brand transition-colors duration-150"
        >
          {children}
        </Link>
      </h3>
    ),
    normal: ({ children }) => (
      <p className="mt-2 mb-6 text-muted font-medium">{children}</p>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <RefLink
        href={value?.href}
        className="font-bold inline-flex items-center justify-start gap-x-1.5 text-brand underline decoration-2 underline-offset-4"
      >
        <Favicon domain={value?.href} alt={value?.href} />
        {children}
      </RefLink>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-none mt-2 ml-2 space-y-3 text-ink">{children}</ul>
    ),
  },
  listItem: { bullet: ({ children }) => <li>{children}</li> },
};
