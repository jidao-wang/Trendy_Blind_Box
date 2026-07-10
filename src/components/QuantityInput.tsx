interface QuantityInputProps {
  id: string;
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}

export function QuantityInput({ id, label, min, max, value, onChange }: QuantityInputProps) {
  return (
    <label className="quantity" htmlFor={id}>
      <span>{label}</span>
      <div className="quantity-control">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>
          -
        </button>
        <input
          id={id}
          max={max}
          min={min}
          type="number"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
          +
        </button>
      </div>
    </label>
  );
}
