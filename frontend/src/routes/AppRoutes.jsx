import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import LogInteraction from "../pages/LogInteraction";
import HCPDirectory from "../pages/HCPDirectory";
import InteractionHistory from "../pages/InteractionHistory";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/interaction" element={<LogInteraction />} />
      <Route path="/hcp" element={<HCPDirectory />} />
      <Route path="/history" element={<InteractionHistory />} />
    </Routes>
  );
}

export default AppRoutes;