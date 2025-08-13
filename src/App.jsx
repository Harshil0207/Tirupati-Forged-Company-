import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import AboutUs from "./Pages/AboutUs/AboutUs";
import ContactUs from "./Pages/ContactUs/ContactUs";
import Hero from "./Pages/Home/Hero";
import ManufacturePage from "./Pages/Manufacture/Manufacture";
import Flanges from "./Pages/Products/Flanges";
import ForgedPipeFitting from "./Pages/Products/ForgedPipeFitting";
import AutoParts from "./Pages/Products/AutoParts";
import Gears from "./Pages/Products/Gears";
import SeamlessRolledRing from "./Pages/Products/SeamlessRolledRing";
import HammerUnion from "./Pages/Products/HammerUnion";
import PlantFacilities from "./Pages/PlantFacilities/PlantFacilities";
import QualityControl from "./Pages/QualityControl/QualityControl";
import Investor from "./Pages/Investor/Investor";
import Financials from "./Pages/Investor/Financials";
import Shareholding from "./Pages/Investor/ShareHolding";

function App() {
  const [velocity] = useState(100);

  return (
    <Router>
      <div className="flex flex-col min-h-screen w-full">
        {/* <Header /> */}
        <Navbar />
        <main className="flex-1 ">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <AboutUs />
                </>
              }
            />
            <Route path="/manufacture" element={<ManufacturePage />} />
            <Route path="/products/flanges" element={<Flanges />} />
            <Route
              path="/products/forged-pipe-fitting"
              element={<ForgedPipeFitting />}
            />
            <Route path="/products/auto-parts" element={<AutoParts />} />
            <Route path="/products/gears" element={<Gears />} />
            <Route
              path="/products/seamless-rolled-ring"
              element={<SeamlessRolledRing />}
            />
            <Route path="/products/hammer-union" element={<HammerUnion />} />
            <Route path="/plant-facilities" element={<PlantFacilities />} />
            <Route path="/quality-control" element={<QualityControl />} />
            <Route path="/investor" element={<Investor />} />
            <Route path="/investor/financials" element={<Financials />} />
            <Route path="/investor/shareholding" element={<Shareholding />} />
            <Route path="/contact-us" element={<ContactUs />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
