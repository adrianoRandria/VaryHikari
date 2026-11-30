import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Accueil from "./components/Acceuil";
import Propos from "./components/Propos";
import Produit from "./components/Produit";
import Footer from "./components/Footer";
import Chargement from "./components/Chargement";
import  Contact  from "./components/Contact";
import PourquoiNous from "./components/PourquoiNous";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3063);

    return () => clearTimeout(timer); 
  }, []);

  if (isLoading) {
    return <Chargement />;
  }

  return (
    <main>
      <Navbar />
      <Accueil />
      <Propos />
      <Produit />
      <Contact/>
      <PourquoiNous/>
      <Footer />
    </main>
  );
}

export default App;
