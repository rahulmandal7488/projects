import "./App.css";
import "./index.css";
import List from "./components/List";
import Card from "./components/Card";
import StudentTable from "./components/StudentTable";
import Cardian from "./components/Cardian";

function App() {
  return (
    <>
      <List />
      <hr />
      <Card />
      <hr />
      <StudentTable />
      <hr />
      <Cardian />
    </>
  );
}

export default App;
