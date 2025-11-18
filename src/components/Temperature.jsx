import React from "react";
import "./Temperature.css"; // external CSS

const Temperature = ({ value }) => {
  let status = "";

  if (value > 30) {
    status = "Hot";
  } else if (value < 15) {
    status = "Cold";
  } else {
    status = "Normal";
  }

  return (
    <div className="temp-box">
      <h2>Temperature: {value}°C</h2>
      <h3 className={`status ${status.toLowerCase()}`}>Status: {status}</h3>
    </div>
  );
};

export default Temperature;
