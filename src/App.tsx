import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Perks from "./pages/Perks";
import Projects from "./pages/Projects";
import Meetings from "./pages/Meetings";
import Join from "./pages/Join";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Perks" element={<Perks />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Meetings" element={<Meetings />} />
        <Route path="/Join" element={<Join />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;
