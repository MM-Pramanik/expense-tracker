//ACT: Imports
import React, { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";
import SelectRecur from "./SelectRecur";
import { useTransObjContext } from "../../context/MainContext";
import SelectCat from "./SelectCat";
//ACT: Component
function TransactionForm({ clasName }) {
  //ACT: Normal Variable
  const today = new Date().toLocaleDateString("en-CA"); //ACT: State
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [recurrence, setRecurrence] = useState("");
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState("");

  //ACT: Use context
  const { addTransaction, setAddTransaction } = useTransObjContext();

  //ACT: Functions
  const getClearInput = () => {
    setDesc("");
    setAmount("");
    setRecurrence("");
    setDate(today);
  };

  const onSubmit = () => {
    const convertedAmount = Number(amount);
    if (Number.isNaN(convertedAmount)) {
      alert("type a fucking in the 2nd input");
      getClearInput();
      return;
    }
    if (!desc.trim()) {
      alert("Put some fucking value into the inputs");
      return;
    }
    if (!category || category === "") {
      alert("Select Category");
      return;
    }
    const dataSet = {
      id: crypto.randomUUID(),
      desc: desc,
      amount: convertedAmount,
      category: category,
      recur: recurrence,
      date: date,
    };
    setAddTransaction((prev) => [...prev, dataSet]);
    console.log(addTransaction);
    console.log(typeof dataSet.amount);
    getClearInput();
  };

  //ACT: JSX
  return (
    <form className={clasName}>
      <div className="flex">
        {/* {Description Input */}
        <InputField
          value={desc}
          onChange={setDesc}
          className="flex-1 h-15 border outline-0"
        />

        {/* expense Input */}
        <InputField
          value={amount}
          onChange={setAmount}
          className="border w-25 rounded-br-lg rounded-tr-lg outline-0"
        />
      </div>
      <div className="flex mt-3.5 justify-between gap-4 ">
        <SelectRecur
          selectOpt={[
            {
              id: "1",
              recur: "Weekly",
            },
            {
              id: "2",
              recur: "Monthly",
            },
          ]}
          stateSet={{ recurrence, setRecurrence }}
          className="bg-amber-300 p-2 rounded-sm font-semibold cursor-pointer border-0"
        />

        {/* Category Selection */}
        <SelectCat
          stateSet={{ category, setCategory }}
          selectOpt={["Food", "Clothes", "Accessories", "Others"]}
          // className="bg-amber-300 p-2 rounded-sm font-semibold cursor-pointer border-0"
        />

        {/*Selection: Date */}
        <InputField
          value={date}
          onChange={setDate}
          type="date"
          className="px-1 outline-0 border border-gray-300 rounded-sm cursor-pointer"
        />

        {/*AddBtn */}
        <Button
          onClick={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          textContent="Add"
          className="
      px-4 py-2 
      text-sm font-medium text-teal-700 
      bg-teal-50 border border-teal-200 rounded-md
      transition-all duration-200 shadow-sm
      hover:bg-teal-100 hover:border-teal-300 hover:shadow
      active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500
    "
        />
      </div>
    </form>
  );
}

export default TransactionForm;
