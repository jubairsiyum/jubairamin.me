import NotFoundComponent from "../components/shared/NotFound";

export default function BlogNotFound() {
  return (
    <NotFoundComponent
      title="Article not found"
      description="This article could not be found. Browse all published engineering articles instead."
      backHref="/blog"
      backLabel="View All Articles"
    />
  );
}
