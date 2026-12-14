"use client";

import { useTheme } from "next-themes";
import Giscus from "@giscus/react";
import { giscusRepo, giscusRepoId, giscusCategoryId } from "@/lib/env.api";

export default function Comments() {
  const { resolvedTheme } = useTheme();
  const giscusTheme = resolvedTheme === "dark" ? "transparent_dark" : "light";

  return (
    <Giscus
      id="comments"
      repo={giscusRepo}
      repoId={giscusRepoId}
      category="Announcements"
      categoryId={giscusCategoryId}
      mapping="title"
      term="Welcome to @giscus/react component!"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme={giscusTheme}
      lang="en"
      loading="lazy"
    />
  );
}
