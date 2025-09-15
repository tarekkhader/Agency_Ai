import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services/Services";
import OurWork from "./components/OurWork";
import Teams from "./components/Teams";
import Contact from "./components/Contact";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
const App = () => {
  return (
    <div>
      <Toaster />
      <Navbar />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Teams />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
