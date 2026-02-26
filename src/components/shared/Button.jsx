import SelectField from "./SelectField";

function Button({ textContent, className, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${className} rounded-sm cursor-pointer`}
    >
      {textContent}
    </button>
  );
}

export default Button;
