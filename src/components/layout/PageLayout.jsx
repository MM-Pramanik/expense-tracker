import TransactionForm from "../transactions/TransactionForm";
import TransactionList from "../transactions/TransactionList";
import SectionCard from "./SectionCard";
function PageLayout({ children }) {
  return (
    <div>
      <SectionCard>
        <TransactionForm clasName="flex flex-col justify-center p-5 gap-2 " />
      </SectionCard>
      <SectionCard>
        <TransactionList />
      </SectionCard>
    </div>
  );
}

export default PageLayout;
