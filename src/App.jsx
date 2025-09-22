import { useState } from "react";
import TrafficLight from "./TrafficLight";
import "./App.css";

function App() {
  const [mode, setMode] = useState("normal");
  const [lightState, setLightState] = useState(0); 

  return (
    <div className="App">
      <h1>Traffic Light Simulator</h1>
      <TrafficLight mode={mode} setLightState={setLightState} />
      <button onClick={() => setMode(mode === "normal" ? "night" : "normal")}>
        Toggle Mode
      </button>

      <div className="road">
        <div
          className="car"
          style={{
          animationPlayState:
          // lightState === 0 ? "paused" : "running", // red = paused
          lightState === 1 ? "running" : "paused", 
        }}
      >

      <div className="window"></div>
      </div>
      </div>
    </div>
  );
}

export default App;
