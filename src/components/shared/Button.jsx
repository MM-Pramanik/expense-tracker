import SelectField from "../transactions/SelectRecur";

function Button({ children, textContent, className, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`${className} rounded-sm cursor-pointer flex items-center gap-2`}
    >
      {textContent}
      {children}
    </button>
  );
}

export default Button;
