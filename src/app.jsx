import Navbar from"./components/navbar"
import { Routes, Route } from "react-router-dom";
import AboutSection from "./pages/about";
import K3 from "./pages/k3";
import Program from "./pages/program";
import Jadwal from "./pages/jadwal";
import Pendaftaran from "./pages/pendaftaran";

function App() {
  return (
    <>
      <Navbar />

      <div className="container-fluid p-0"> 
        <Routes>
          <Route path="/" element={<AboutSection />} />
          <Route path="k3" element={<K3 />} />
          <Route path="program" element={<Program />} />
          <Route path="jadwal" element={<Jadwal />} />
          <Route path="pendaftaran" element={<Pendaftaran />} />
        </Routes>
      </div>
    </>
  );
}
export default App
