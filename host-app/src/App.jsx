import React from "react";
import VueWrapper from "./VueWrapper";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="app-container">
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1
            style={{ fontSize: "28px", marginBottom: "5px", color: "#000000" }}
          >
            Microfrontend Example
          </h1>
          <p style={{ color: "#666666", margin: "0", fontSize: "14px" }}>
            React Host + Vue Remote Module
          </p>
        </div>
        <h1
          style={{ fontSize: "20px", marginBottom: "15px", color: "#000000" }}
        >
          React Host App
        </h1>
        <h2
          style={{
            fontSize: "16px",
            marginBottom: "12px",
            color: "#333333",
            marginTop: "0",
          }}
        >
          Vue Component:
        </h2>
        <div className="vue-section">
          <VueWrapper />
        </div>
      </div>
    </div>
  );
}
