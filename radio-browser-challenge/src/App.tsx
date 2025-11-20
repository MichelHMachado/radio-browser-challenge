import { useEffect } from "react";
import "./App.css";
import Main from "./components/Main";
import Sidebar from "./components/Sidebar";

function App() {
  useEffect(() => {
    const getAllStations = async () => {
      console.log("Starting to fetch");
      await fetch(
        "https://de1.api.radio-browser.info/json/stations/search?name=a"
      )
        .then((response) => response.json())
        .then((data) => console.log(data))
        .catch((error) => console.error("Error:", error));
    };
    getAllStations();
  }, []);

  return (
    <div className="flex w-full h-full">
      <Sidebar />
      <Main />
    </div>
  );
}

export default App;
