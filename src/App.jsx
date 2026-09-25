import './App.css';
import Header from "./Pages/Home/Header";
import Home from "./Pages/Home/Home";
import { Routes , Route } from 'react-router-dom';
import  Favorites  from "./Pages/Favorites/Favorites";
import About from "./Pages/About/About";
import Countries from "./Pages/Countries/Countries";
import CountryCard from "./Pages/CountryCard/CountryCard";
import "flag-icons/css/flag-icons.min.css";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Footer from './Components/Footer';



function App() {


  return (
    <main className='bg-white'>

      <Header />

      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/Favorites" element={<Favorites />} /> 
        <Route path="/About" element={<About />} /> 
        <Route path="/continent/:continent" element={<Countries />} />
        <Route path="/country/:country" element={<CountryCard  />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
      </Routes>

      <Footer />
    </main>
  )
}

export default App;