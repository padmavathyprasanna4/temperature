import React from "react";
import Temperature from "./components/Temperature.jsx";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "40px" }}>
        Temperature Display
      </h1>

      <Temperature value={35} />
      <Temperature value={10} />
      <Temperature value={25} />
    </div>
  );
}

export default App;
