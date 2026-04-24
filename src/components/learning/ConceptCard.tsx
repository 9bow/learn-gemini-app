interface ConceptCardProps {
  title: string;
  children: React.ReactNode;
}

export default function ConceptCard({ title, children }: ConceptCardProps) {
  return (
    <details className="concept-card">
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}
