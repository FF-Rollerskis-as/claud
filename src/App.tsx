import { HashRouter, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import FounderMirror from "./pages/FounderMirror";
import AgentGallery from "./pages/AgentGallery";
import AgentSpawner from "./pages/AgentSpawner";
import Integrations from "./pages/Integrations";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Layout from "./components/Layout";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="founder-mirror" element={<FounderMirror />} />
          <Route path="agents" element={<AgentGallery />} />
          <Route path="agents/spawn" element={<AgentSpawner />} />
          <Route path="integrations" element={<Integrations />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
