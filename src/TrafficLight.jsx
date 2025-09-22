import { useState, useEffect } from "react";
import "./App.css";

function TrafficLight({ mode, setLightState }) {
  const [state, setState] = useState(0);
//   const [timer, setTimer] = useState(3); // countdown seconds
  const durations = [3, 2, 1]; // red, green, yellow

  useEffect(() => {
    let interval;

    if (mode === "normal") {
      setState(0);
    //   setTimer(durations[0]);

    interval = setInterval(() => {
        setState((s) => (s + 1) % 3); // cycle red → green → yellow
      }, 1000); // every 1 second
    } else if (mode === "night") {
      setState(3);
      interval = setInterval(() => {
        setState((s) => (s === 3 ? 4 : 3)); // blink yellow
      }, 500);
    }
    
    return () => clearInterval(interval);
  }, [mode]);

  const timer = durations[state % 3];

    useEffect(() => {
        setLightState(state);
  }, [state, setLightState]);

  const redOn = mode === "normal" && state === 0;
  const greenOn = mode === "normal" && state === 1;
  const yellowOn = 
    (mode === "normal" && state === 2) || (mode === "night" && state === 3);

  return (
    <div className="traffic-light">
      <div className={`led red ${redOn ? "on" : ""}`}></div>
      <div className={`led yellow ${yellowOn ? "on" : ""}`}></div>
      <div className={`led green ${greenOn ? "on" : ""}`}></div>
      {mode === "normal" && <div className="timer">Next in: {timer}s</div>}
    </div>
  );
}

export default TrafficLight;

//green light does not work here
// import { useState, useEffect } from "react";
// import "./App.css";

// function TrafficLight({ mode, setLightState }) {
//   const [state, setState] = useState(0); // 0=red,1=green,2=yellow
//   const [timer, setTimer] = useState(3);
//   const durations = [3, 2, 1]; // red, green, yellow

//   useEffect(() => {
//     let interval;

//     if (mode === "normal") {
//       setState(0);
//       setTimer(durations[0]);

//       interval = setInterval(() => {
//         setTimer((t) => {
//           if (t <= 1) {
//             // move to next state
//             setState((s) => {
//               const next = (s + 1) % 3;
//               setTimer(durations[next]); // reset timer for next state
//               return next;
//             });
//             return 0;
//           }
//           return t - 1; // countdown
//         });
//       }, 1000);
//     } else if (mode === "night") {
//       setState(3);
//       interval = setInterval(() => {
//         setState((s) => (s === 3 ? 4 : 3)); // blink yellow
//       }, 500);
//     }

//     return () => clearInterval(interval);
//   }, [mode]);

//   // communicate state to parent (for car)
//   useEffect(() => {
//     setLightState(state);
//   }, [state, setLightState]);

//   const redOn = mode === "normal" && state === 0;
//   const greenOn = mode === "normal" && state === 1;
//   const yellowOn = (mode === "normal" && state === 2) || (mode === "night" && state === 3);

//   return (
//     <div className="traffic-light">
//       <div className={`led red ${redOn ? "on" : ""}`}></div>
//       <div className={`led yellow ${yellowOn ? "on" : ""}`}></div>
//       <div className={`led green ${greenOn ? "on" : ""}`}></div>
//       {mode === "normal" && <div className="timer">Next in: {timer}s</div>}
//     </div>
//   );
// }

// export default TrafficLight;



