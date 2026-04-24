interface Reference {
  title: string;
  url: string;
  accessed?: string;
}

interface ReferencesProps {
  items: Reference[];
}

export default function References({ items }: ReferencesProps) {
  return (
    <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid var(--sl-color-gray-5)' }}>
      <h4 style={{ marginTop: 0, fontSize: '0.95rem' }}>참고 자료</h4>
      <ul style={{ fontSize: '0.9rem', paddingLeft: '1.25rem' }}>
        {items.map((item, i) => (
          <li key={i} style={{ marginBottom: '0.25rem' }}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
            {item.accessed && <span style={{ color: 'var(--sl-color-gray-3)' }}> (접근: {item.accessed})</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
