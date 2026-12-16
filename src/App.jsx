import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hills from "./components/Hills";
import Home from "./pages/Home";
import Meditate from "./pages/Meditare";
import Learn from "./pages/Learn";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <Hills />
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meditare" element={<Meditate />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}
