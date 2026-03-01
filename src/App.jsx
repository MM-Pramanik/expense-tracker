//ACT: imports
import PageLayout from "./components/layout/PageLayout";
import { ParentFunction } from "./context/MainContext";

function App() {
  return (
    <>
      <ParentFunction>
        <PageLayout />
      </ParentFunction>
    </>
  );
}

export default App;
