import NotFoundComponent from "../components/shared/NotFound";

export default function TilNotFound() {
  return (
    <NotFoundComponent
      title="T.I.L. note not found"
      description="This quick engineering note doesn't exist or has been renamed."
      backHref="/til"
      backLabel="View All T.I.L. Notes"
    />
  );
}
