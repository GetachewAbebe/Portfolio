export default function TagList({ items }: { items: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-cyan-400/10 px-2.5 py-1 text-sm text-cyan-200">
          {item}
        </li>
      ))}
    </ul>
  );
}
