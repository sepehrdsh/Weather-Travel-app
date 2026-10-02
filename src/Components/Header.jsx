import Logo from "../assets/Images/Logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import AuthModal from "./AuthModal";
import { AuthContext } from "../Context/AuthenticateContext";
import { Menu, X } from "lucide-react";

function Header() {
  const [modalType, setModalType] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleFavorite() {
    setIsMenuOpen(false);
    if (user) {
      navigate("/Favorites");
    } else {
      setModalType("favorites");
    }
  }
  function handleMytrip() {
    setIsMenuOpen(false);
    if (user) {
      navigate("/Mytrip");
    } else {
      setModalType("trips");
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
              </div>
            </div>
          </div>
          {modalType && (<AuthModal setModalType={setModalType} type={modalType} />)}
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden btn btn-ghost btn-circle ms-auto text-white">          {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>

        <div className="navbar-end hidden md:flex">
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

      {isMenuOpen && (
        <div dir="rtl" className="md:hidden mt-2 flex flex-col gap-2 rounded-3xl bg-[#172b63]/90 backdrop-blur-xl border border-white/20 p-5 text-white">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-white/10"> صفحه اصلی </NavLink>
          <NavLink to="/About" onClick={() => setIsMenuOpen(false)} className="py-2 border-b border-white/10"> درباره ما </NavLink>
          <button onClick={handleFavorite} className="btn btn-primary rounded-xl bg-indigo-500/30 mt-2"> علاقه‌مندی‌ها </button>
          <button onClick={handleMytrip} className="btn btn-primary rounded-xl bg-indigo-500/30"> سفر های من </button>

          <div className="divider my-1"></div>

          {user ? (
            <div className="flex flex-col gap-2">
              <span className="text-center font-bold">{user.fullname}</span>
              <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="btn rounded-xl bg-indigo-500/30"> خروج </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <NavLink to="/Login" onClick={() => setIsMenuOpen(false)}><button className="btn btn-outline w-full rounded-xl"> ورود</button></NavLink>
              <NavLink to="/Signup" onClick={() => setIsMenuOpen(false)}><button className="btn w-full rounded-xl bg-linear-to-r from-indigo-500 to-violet-500"> ثبت نام </button></NavLink>
            </div>
          )}
        </div>
      )}

      {modalType && (<AuthModal setModalType={setModalType} type={modalType} />)}
    </header>
  );
}

export default Header;