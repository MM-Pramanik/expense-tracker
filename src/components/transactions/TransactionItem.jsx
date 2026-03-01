//ACT: Imports
import { Trash } from "lucide-react";
import Button from "../shared/Button";
function TransactionItem({ item, context }) {
  //ACT: Destructure Object
  const { addTransaction, setAddTransaction } = context;
  //ACT: Functions
  const handleDelete = (item) => {
    setAddTransaction((prev) => prev.filter((elem) => elem.id !== item.id));
    console.log("Deleted item:", item.id);
  };
  return (
    <ul>
      <li className="flex justify-between gap-2 border border-gray-300 p-2 rounded-sm">
        <span>
          {new Date(item.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "2-digit",
          })}
        </span>
        <span>{item.desc}</span>
        <span className="font-semibold">{item.amount}</span>
        {item.recur && (
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 mr-1 rounded-full"></div>
            <span>{item.recur}</span>
          </div>
        )}
        <Button
          onClick={() => handleDelete(item)}
          className="p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 rounded-full"
        >
          <Trash size={14} />
        </Button>
      </li>
    </ul>
  );
}

export default TransactionItem;

/* 

{
  "id": "9f76636e-1b59-4984-962a-d94c3564460f",
  "desc": "asdf",
  "amount": 324,
  "recur": "Monthly",
  "date": "2026-03-01"
}
*/
