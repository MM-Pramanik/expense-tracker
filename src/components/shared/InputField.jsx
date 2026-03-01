function InputField({ value, onChange, type = "text", className = "border" }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${className} pl-2 text-[18px] text-gray-400`}
    />
  );
}
export default InputField;
