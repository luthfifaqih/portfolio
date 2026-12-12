type ChipsProps = {
  items: readonly string[];
  label?: string;
  size?: "md" | "lg";
};

const sizes = {
  md: "px-2.5 py-1 text-sm",
  lg: "px-3.5 py-2 text-base",
};

export function Chips({ items, label, size = "md" }: ChipsProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className={`rounded-lg bg-accent-soft font-semibold text-accent ${sizes[size]}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
