import React from "react";
import { Container } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import LeftNav from "./components/LeftNav";
import StorePage from "./pages/StorePage";
import SkuPage from "./pages/SkuPage";
import PlanningPage from "./pages/PlanningPage";
import ChartPage from "./pages/ChartPage";

const App: React.FC = () => {
  return (
    <div style={{ display: "flex" }}>
      <NavBar />
      <LeftNav />
      <Container style={{ marginTop: "64px" }}>
        <Routes>
          <Route path="/store" element={<StorePage />} />
          <Route path="/sku" element={<SkuPage />} />
          <Route path="/planning" element={<PlanningPage />} />
          <Route path="/chart" element={<ChartPage />} />
          <Route path="/" element={<h2>Welcome to My Dashboard</h2>} />
        </Routes>
      </Container>
    </div>
  );
};

export default App;
