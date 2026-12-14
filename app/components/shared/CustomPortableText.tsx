import { PortableTextComponents } from "@portabletext/react";
import { BiLinkExternal, BiSolidQuoteRight } from "react-icons/bi";
import PortableImage from "./PortableImage";
import CodeBlock from "./CodeBlock";
import HashScroll from "./HashScroll";
import getYoutubeId from "@/app/utils/get-youtubeId";
import YoutubeIframe from "./YoutubeIframe";
import RefLink from "./RefLink";
import Table from "./Table";
import { QuizValueProps, TableValueProps } from "@/types";
import Quiz from "./Quiz";

function slugify(input: unknown): string {
  return String(input ?? "")
    .toLowerCase()
    .replaceAll(/[^-\w]+/g, "-")
    .replaceAll(/--+/g, "-")
    .replace(/^-|-$/g, "");
}

export const CustomPortableText: PortableTextComponents = {
  types: {
    image: PortableImage,
    code: CodeBlock,
    youtube: ({ value }: { value: { url: string } }) => {
      const id = getYoutubeId(value.url);
      return <YoutubeIframe videoId={id} />;
    },
    customTable: ({ value }: { value: TableValueProps }) => (
      <Table value={value} />
    ),
    quiz: ({ value }: { value: QuizValueProps }) => <Quiz value={value} />,
  },

  block: {
    normal: ({ children }) => (
      <p className="mt-2 mb-6 text-base sm:text-lg leading-relaxed text-ink/90">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2
        id={slugify(children)}
        className="font-display font-black uppercase tracking-tight text-2xl sm:text-3xl lg:text-4xl text-ink mt-12 mb-5 pb-2 border-b-4 border-ink relative scroll-mt-24"
      >
        <HashScroll text={children} />
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        id={slugify(children)}
        className="font-display font-black uppercase tracking-tight text-xl sm:text-2xl lg:text-3xl text-ink mt-10 mb-4 relative scroll-mt-24"
      >
        <HashScroll text={children} />
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        id={slugify(children)}
        className="font-display font-bold uppercase tracking-tight text-lg sm:text-xl text-ink mt-8 mb-3 relative scroll-mt-24"
      >
        <HashScroll text={children} />
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="relative overflow-hidden text-lg font-bold my-8 py-6 pl-6 pr-12 bg-surface-cream border-4 border-ink shadow-brutal-sm text-ink">
        <BiSolidQuoteRight
          className="text-6xl absolute -top-3 -right-2 -rotate-12 text-brand/25"
          aria-hidden="true"
        />
        {children}
      </blockquote>
    ),
  },
  marks: {
    em: ({ children }) => <em className="italic font-medium">{children}</em>,
    strong: ({ children }) => (
      <strong className="font-black text-ink">{children}</strong>
    ),
    link: ({ children, value }) => (
      <RefLink
        href={value?.href}
        className="text-brand font-bold underline decoration-2 underline-offset-4 hover:bg-brand hover:text-white px-0.5 transition-colors duration-150"
      >
        {children}{" "}
        <BiLinkExternal className="inline w-4 h-4 -mt-0.5" aria-hidden="true" />
      </RefLink>
    ),
    code: ({ children }) => (
      <code className="font-mono text-sm py-0.5 px-1.5 font-bold bg-surface-cream border-2 border-ink text-brand">
        {children}
      </code>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-[square] mt-4 mb-6 ml-6 space-y-2.5 text-base sm:text-lg text-ink/90">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal mt-4 mb-6 ml-6 space-y-2.5 text-base sm:text-lg text-ink/90">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1">{children}</li>,
    number: ({ children }) => <li className="pl-1">{children}</li>,
  },
};
