//ACT: Imports
import { createContext, useContext, useState, useCallback } from "react";

//ACT: Contexts
export const TransactionObjContext = createContext();

export const ParentFunction = ({ children }) => {
  const [addTransaction, setAddTransaction] = useState([]);
  return (
    <TransactionObjContext.Provider
      value={{ addTransaction, setAddTransaction }}
    >
      {children}
    </TransactionObjContext.Provider>
  );
};

export const useTransObjContext = () => {
  return useContext(TransactionObjContext);
};
