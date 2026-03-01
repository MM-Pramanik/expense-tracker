//ACT: Imports
import React from "react";
import TransactionItem from "./TransactionItem";
import { useTransObjContext } from "../../context/MainContext";
function TransactionList() {
  const { addTransaction, setAddTransaction } = useTransObjContext();
  return (
    <>
      {addTransaction.length > 0 &&
        addTransaction.map((item) => (
          <TransactionItem
            key={item.id}
            context={{ addTransaction, setAddTransaction }}
            item={item}
          />
        ))}
    </>
  );
}

export default TransactionList;
