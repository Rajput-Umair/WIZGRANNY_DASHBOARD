import React from "react";
import Dashboard from "./pages/Dashboard";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <>
      <Routes>
        <Route index element={<Dashboard />} path="/dashboard" />
      </Routes>
    </>
  );
};

export default App;
