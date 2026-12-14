import { Refractor, registerLanguage } from "react-refractor";
import js from "refractor/javascript";
import ts from "refractor/typescript";
import tsx from "refractor/tsx";
import jsx from "refractor/jsx";
import sql from "refractor/sql";
import bash from "refractor/bash";
import markdown from "refractor/markdown";
import css from "refractor/css";
import scss from "refractor/scss";
import python from "refractor/python";
import html from "refractor/markup";
import yaml from "refractor/yaml";
import graphql from "refractor/graphql";
import json from "refractor/json";
import java from "refractor/java";
import Clipoboard from "./Clipoboard";

registerLanguage(js);
registerLanguage(ts);
registerLanguage(jsx);
registerLanguage(tsx);
registerLanguage(sql);
registerLanguage(bash);
registerLanguage(markdown);
registerLanguage(css);
registerLanguage(scss);
registerLanguage(python);
registerLanguage(html);
registerLanguage(yaml);
registerLanguage(graphql);
registerLanguage(json);
registerLanguage(java);

type codeTypes = {
  value: {
    code: string;
    language: string;
    filename?: string | null;
  };
};

export default function CodeBlock({ value }: codeTypes) {
  return (
    <div className="my-8 border-4 border-ink shadow-brutal overflow-hidden">
      <div className="flex items-center justify-between bg-surface-cream border-b-4 border-ink px-4 py-2.5">
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-ink">
          {value.filename || value.language || "code"}
        </p>
        <Clipoboard content={value.code} />
      </div>
      <div className="overflow-x-auto bg-[#141417]">
        <Refractor
          language={value.language ?? "jsx"}
          value={value.code}
          className="text-sm tracking-normal !m-0 !rounded-none !border-0"
        />
      </div>
    </div>
  );
}
