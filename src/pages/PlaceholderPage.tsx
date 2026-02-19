interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="ds-page-stack">
      <div className="border-b border-border pb-8">
        <h1 className="text-title-main">{title}</h1>
        <p className="text-body text-muted-foreground mt-2">
          This page is coming soon.
        </p>
      </div>
    </div>
  );
}
