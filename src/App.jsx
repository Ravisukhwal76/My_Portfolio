import { Routes, Route } from "react-router-dom";
import "./styles/global.css";

import HomePage from "./pages/HomePage";
import AllProjects from "./pages/AllProjects/AllProjects";
import Gallery from "./pages/Gallery/Gallery";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<AllProjects />} />
      <Route path="/gallery" element={<Gallery />} />
    </Routes>
  );
}
