import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import AgricultureMarketplace from "./pages/AgricultureMarketplace";
import ProduceSourcing from "./pages/ProductSourcing";
import LogisticsSupport from "./pages/LogisticsSupport";
import FarmConsultation from "./pages/FarmConsultation";
import BuyerSupplierConnection from "./pages/BuyerSupplierConnection";
import DigitalAgriculturalSolutions from "./pages/DigitalAgriculturalSolutions";
import MarketPlace from "./pages/MarketPlace";
import RequestPage from "./pages/RequestPage";

function App() {
  return (
    <>
      <Navbar />
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/marketplace" element={<MarketPlace />} />
         <Route path="/requestpage" element={<RequestPage />} />

        <Route path="/contact" element={<Contact />} />
       <Route
  path="/services/agricultural-marketplace"
  element={<AgricultureMarketplace />}/>

  <Route
  path="/services/product-sourcing"
  element={<ProduceSourcing />}
/>

<Route
  path="/services/logistics-support"
  element={<LogisticsSupport />}
/>

<Route
  path="/services/farm-consultation"
  element={<FarmConsultation />}
/>

<Route
  path="/services/buyer-supplier-connection"
  element={<BuyerSupplierConnection />}
/>

<Route
  path="/services/digital-agricultural-solutions"
  element={<DigitalAgriculturalSolutions />}
/>





      </Routes>
    </>
  );
}

export default App;