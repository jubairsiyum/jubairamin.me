export const mode = process.env.NODE_ENV;

// Optional: Giscus comments configuration
export const giscusRepo = (process.env.NEXT_PUBLIC_GISCUS_REPO || "") as `${string}/${string}`;
export const giscusRepoId = process.env.NEXT_PUBLIC_GISCUS_REPOID || "";
export const giscusCategoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORYID || "";

// Optional: Umami analytics configuration
export const umamiSiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "";

// GitHub username for contribution graph
export const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "jubairsiyum";
export const githubJoinYear = Number(process.env.NEXT_PUBLIC_GITHUB_JOIN_YEAR) || 2020;
