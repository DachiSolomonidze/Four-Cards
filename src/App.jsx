import "./App.css";

import Starter from "./components/starter/Starter";
import Supervisor from "./components/supervisor";
import TeamBuilder from "./components/teambuilder";
import Karma from "./components/karma";
import Calculator from "./components/calculator";

function App() {
  return (
    <>
      <Starter />

      <main>
        <Supervisor />
        <div className="box-container">
          <TeamBuilder />
          <Karma />
        </div>
        <Calculator />
      </main>
    </>
  );
}

export default App;
