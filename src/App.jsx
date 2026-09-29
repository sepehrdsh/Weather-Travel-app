import './App.css';
import Header from "./Components/Header";
import Home from "./Pages/Home/Home";
import { Routes, Route } from 'react-router-dom';
import Favorites from "./Pages/Favorites/Favorites";
import About from "./Pages/About/About";
import Countries from "./Pages/Countries/Countries";
import CountryCard from "./Pages/CountryCard/CountryCard";
import "flag-icons/css/flag-icons.min.css";
import Footer from './Components/Footer';
import Login from './Components/Login';
import Signup from './Components/Signup';
import Mytrip from "./Pages/Mytrip/Mytrip";



function App() {
  return (
    <main
      className="min-h-screen w-full overflow-hidden relative bg-[#020b2d] text-white"
      style={{
        backgroundImage: `
          radial-gradient(circle at 10% 35%, rgba(37, 99, 235, 0.35), transparent 25%),
          radial-gradient(circle at 90% 10%, rgba(30, 64, 175, 0.3), transparent 25%),
          radial-gradient(circle at 50% 70%, rgba(37, 99, 235, 0.15), transparent 35%)
        `,
      }}
    >
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Favorites" element={<Favorites />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/About" element={<About />} />
        <Route path="/Mytrip" element={<Mytrip />} />
        <Route path="/continent/:continent" element={<Countries />} />
        <Route path="/country/:country" element={<CountryCard />} />
      </Routes>

      <Footer />
    </main>
  );
}

export default App;