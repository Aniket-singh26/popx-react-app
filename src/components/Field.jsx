import "./Field.css";

export default function Field({
  label,
  required,
  type = "text",
  ...inputProps
}) {
  return (
    <div className="field">
      <label htmlFor={inputProps.id}>
        {label}
        {required && <span className="req">*</span>}
      </label>
      <input type={type} {...inputProps} />
    </div>
  );
}
