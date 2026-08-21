import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import MobileCallBar from "./components/MobileCallBar/MobileCallBar";
import Home from "./pages/Home";
import GetEstimate from "./pages/GetEstimate/GetEstimate";

export default function App() {
  const location = useLocation();
  const isWizard = location.pathname.startsWith("/get-estimate");

  return (
    <>
      {!isWizard && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/get-estimate" element={<GetEstimate />} />
        </Routes>
      </main>
      {!isWizard && <Footer />}
      {!isWizard && <MobileCallBar />}
    </>
  );
}
