export function SystemModel({ items }: { items: Array<{ label: string; detail: string }> }) {
  return (
    <div className="system-model">
      {items.map((item, index) => (
        <div className="system-step" key={item.label}>
          <div className="system-step__index">{String(index + 1).padStart(2, "0")}</div>
          <h3>{item.label}</h3>
          <p>{item.detail}</p>
        </div>
      ))}
    </div>
  );
}
