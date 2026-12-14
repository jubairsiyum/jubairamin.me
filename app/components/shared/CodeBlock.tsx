import { Refractor, registerLanguage } from "react-refractor";
import js from "refractor/javascript";
import ts from "refractor/typescript";
import tsx from "refractor/tsx";
import jsx from "refractor/jsx";
import php from "refractor/php";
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
registerLanguage(php);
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

const SUPPORTED_LANGUAGES = new Set([
  "javascript",
  "js",
  "typescript",
  "ts",
  "jsx",
  "tsx",
  "php",
  "sql",
  "bash",
  "sh",
  "shell",
  "markdown",
  "md",
  "css",
  "scss",
  "python",
  "py",
  "markup",
  "html",
  "yaml",
  "yml",
  "graphql",
  "json",
  "java",
]);

function normalizeLanguage(lang?: string | null): string {
  const cleaned = (lang || "").toLowerCase().trim();
  if (cleaned === "ts") return "typescript";
  if (cleaned === "js") return "javascript";
  if (cleaned === "py") return "python";
  if (cleaned === "sh" || cleaned === "shell") return "bash";
  if (cleaned === "yml") return "yaml";
  if (cleaned === "md") return "markdown";
  if (cleaned === "html") return "markup";
  return SUPPORTED_LANGUAGES.has(cleaned) ? cleaned : "bash";
}

type CodeBlockProps = {
  value: {
    code: string;
    language?: string;
    filename?: string | null;
  };
};

export default function CodeBlock({ value }: CodeBlockProps) {
  const language = normalizeLanguage(value.language);

  return (
    <div className="my-6 w-full max-w-full min-w-0 rounded-lg border-2 border-outline overflow-hidden bg-[#131418] shadow-[4px_4px_0_0_var(--shadow-hard)]">
      <div className="flex items-center justify-between gap-2 border-b-2 border-white/15 bg-[#1c1d22] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
          <p className="text-xs font-mono font-semibold text-zinc-300 truncate">
            {value.filename || value.language || "code"}
          </p>
        </div>
        <Clipoboard content={value.code} />
      </div>
      <div className="overflow-x-auto p-1 w-full">
        <Refractor
          language={language}
          value={value.code}
          className="text-[13.5px] leading-relaxed tracking-normal !m-0 !rounded-none !border-0 !bg-transparent"
        />
      </div>
    </div>
  );
}
