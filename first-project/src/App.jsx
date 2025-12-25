import Header from "./components/Header";
import Footer from "./components/Footer";
import Welcome from "./components/Welcome";
import Student from "./components/Student";
import Counter from "./components/Counter";
import ClickExample from "./components/ClickExample";
function App() {
//   // const name = "Rahul";
//   const student = {
//   name: "Rahul",
//   email: "rahul@gmail.com",
// };

  return (
    <>
      {/* <Header />
      <Footer />
      <Welcome name="Baleshwar Mandal" />
      <Student name="Rahul" age={22} /> */}
      {/* <Student data={student} /> */}
      <Counter />
      <ClickExample />
    </>
  );
}

export default App;