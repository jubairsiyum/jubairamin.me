import NotFoundComponent from "./components/shared/NotFound";

export default function NotFound() {
  return (
    <NotFoundComponent
      title="Page not found"
      description="The page you're looking for doesn't exist or may have moved. Head back to explore my work, writing, or experience."
      backHref="/"
      backLabel="Return Home"
    />
  );
}
