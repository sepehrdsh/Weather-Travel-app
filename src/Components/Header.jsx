import Logo from "../assets/Images/Logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import AuthModal from "./AuthModal";
import { AuthContext } from "../Context/AuthenticateContext";

function Header() {
  const [modalType, setModalType] = useState(null);
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleFavorite() {
    if (user) {
      navigate("/Favorites");
    } else {
      setModalType("favorites");
    }
  }
  function handleMytrip () {
    if (user) {
      navigate("/Mytrip");
    } else {
      setModalType("trips")
    }
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/");
  }

  return (
    <header className="w-full px-5 py-3 relative z-20">
      <div className="navbar min-h-16 text-white rounded-full bg-[#172b63]/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.15)] gap-5 px-7">

        <div className="navbar-start"><NavLink to="/"><img src={Logo} alt="SkyNow" className="w-32 md:w-50 " /> </NavLink></div>
        <div className="navbar-center hidden md:flex">
          <div className="flex items-center gap-10">
            <nav>
              <ul className="flex items-center gap-10 text-sm font-bold text-white">
                <li><NavLink to="/" className="hover:text-indigo-300 transition-colors"> صفحه اصلی </NavLink></li>
                <li><NavLink to="/About" className="hover:text-indigo-300 transition-colors"> درباره ما </NavLink> </li>
              </ul>
            </nav>

            <div className="flex gap-2">
              <div>
                <button onClick={handleFavorite} className="btn btn-primary rounded-xl border border-indigo-400/30 bg-indigo-500/20 hover:bg-indigo-500/40 text-white pt-1"> علاقه‌مندی‌ها </button>
              </div>
              <div>
                <button onClick={handleMytrip} className="btn btn-primary rounded-xl border border-indigo-400/30 bg-indigo-500/20 hover:bg-indigo-500/40 text-white pt-1"> سفر های من </button>
                {modalType && (<AuthModal setModalType = {setModalType} type={modalType} />)}
              </div>
            </div>
          </div>
        </div>
        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-white font-bold">{user.fullname}</span>
              <button onClick={handleLogout} className="btn rounded-xl border border-indigo-400/40 bg-indigo-500/20 hover:bg-indigo-500/40 text-white"> خروج </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <NavLink to="/Login"><button className="btn btn-outline rounded-xl border-indigo-400 text-white hover:bg-indigo-500/20"> ورود</button></NavLink>
              <NavLink to="/Signup"><button className="btn rounded-xl border-none bg-linear-to-r from-indigo-500 to-violet-500 text-white hover:from-indigo-400 hover:to-violet-400"> ثبت نام </button> </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;