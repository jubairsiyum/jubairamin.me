"use client";

import { useTheme } from "next-themes";
import Giscus from "@giscus/react";
import { giscusRepo, giscusRepoId, giscusCategoryId } from "@/lib/env.api";

export default function Comments() {
  const { resolvedTheme } = useTheme();
  const giscusTheme = resolvedTheme === "dark" ? "transparent_dark" : "light";

  if (!giscusRepo || !giscusRepoId || !giscusCategoryId) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <Giscus
        id="comments"
        repo={giscusRepo}
        repoId={giscusRepoId}
        category="Announcements"
        categoryId={giscusCategoryId}
        mapping="title"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme={giscusTheme}
        lang="en"
        loading="lazy"
      />
    </div>
  );
}
