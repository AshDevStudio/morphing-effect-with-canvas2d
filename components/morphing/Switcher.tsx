type SwitcherItem = {
  state: number;
  color: string;
};

type SwitcherProps = {
  progress: number;
  items: readonly SwitcherItem[];
  onSelect: (state: number) => void;
};

export function Switcher({ progress, items, onSelect }: SwitcherProps) {
  return (
    <div className="switcher-container">
      <div className="switcher-progress">{progress.toFixed(2)}</div>

      <div className="switcher">
        {items.map((item) => (
          <div className="switcher-button-wrapper" key={item.state}>
            <button
              type="button"
              aria-label={`Switch to state ${item.state}`}
              style={{ background: item.color }}
              onClick={() => onSelect(item.state)}
            />
            <p>{item.state}</p>
          </div>
        ))}
      </div>
    </div>
  );
}