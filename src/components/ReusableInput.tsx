interface ReusableInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ReusableInput({
  label,
  type = "text",
  value,
  onChange,
}: ReusableInputProps) {
  return (
    <div style={{ marginBottom: "8px" }}>
      <label>
        {label}
        <br />
        <input type={type} value={value} onChange={onChange} />
      </label>
    </div>
  );
}
