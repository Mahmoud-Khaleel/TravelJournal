import "./App.css";
import Header from "./components/Header";
import Entry from "./components/Entry";
import Footer from "./components/Footer";
import data from "./entryData";

function App() {
  const entryElements = data.map((entry) => {
    return <Entry key={entry.id} {...entry} />;
  });
  return (
    <>
      <Header />
      {entryElements}
      <Footer />
    </>
  );
}

export default App;
