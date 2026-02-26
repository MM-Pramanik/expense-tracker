import InputField from "../shared/InputField";
import Button from "../shared/Button";
import SelectField from "../shared/SelectField";
function TransactionForm({ clasName }) {
  return (
    <form className={clasName}>
      <div className="flex">
        <InputField clasName="flex-1 h-15 border outline-0" />
        <InputField clasName="border w-25 rounded-br-lg rounded-tr-lg outline-0" />
      </div>
      <div className="flex mt-3.5 justify-between gap-4 ">
        <SelectField className="bg-amber-300 p-2 rounded-sm font-semibold cursor-pointer border-0" />

        <Button
          onClick={(e) => {
            e.preventDefault();
            // console.log("clicked");
          }}
          textContent="Date"
          className="bg-gray-300 p-2 font-semibold"
        />
        <Button
          onClick={(e) => {
            e.preventDefault();
            // console.log("clicked");
          }}
          textContent="Add"
          className="bg-blue-400 p-2 font-semibold"
        />
      </div>
    </form>
  );
}

export default TransactionForm;
