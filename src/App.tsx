
import Navbar from "./components/Navbar"
import Accueil from "./components/Acceuil";
import Propos from "./components/Propos";

<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
</style>

function App() {
  return (
    <main>
      <Navbar/>
      <Accueil/>
      <Propos/>

    </main>
  );
}

export default App;
