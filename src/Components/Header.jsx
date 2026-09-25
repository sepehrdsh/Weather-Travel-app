import Logo from "../../assets/Images/Logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import Modal  from "./Modal";
import {AuthContext} from "../Context/AuthenticateContext";



function Header() {
      const [isModalOpen , setIsModalOpen] = useState(false);
      const { user , setUser } = useContext(AuthContext);
      const navigate = useNavigate();

      function handleFavorite () {
        if(user) {
            navigate("/Favorites");
        } else{
            setIsModalOpen(true);
        }
      }

      function handleLogout () {
        localStorage.removeItem("currentUser");
        setUser(null);
        navigate("/");
      }


    return(
        <header className="w-full px-6 py-4">
            <div className="navbar bg-white text-black rounded-2xl shadow-sm">
                <div className="navbar-start">
                    <div>
                        <img src={Logo} alt="logo-site " className="w-35" />
                    </div>
                </div>
                <div className="navbar-center">
                    <div className="flex items-center pl-140 gap-10">
                        <nav>
                            <ul className="flex items-center gap-6">
                                <li><NavLink to="/" className="hover:text-primary"> صفحه اصلی </NavLink></li>
                                <li><NavLink to="/About" className="hover:text-primary"> درباره ما </NavLink></li>
                            </ul>
                        </nav>
                        <div>
                         <button onClick={handleFavorite} className="btn btn-primary"> علاقه‌مندی‌ها </button>
                            {isModalOpen && <Modal setIsModalOpen={setIsModalOpen} />}
                        </div>
                    </div>
                </div>
                <div className="navbar-end">
                    {user ? (
                        <div className="flex items-center">
                            <span>{user.fullname}</span>
                            <button onClick={handleLogout} className="btn btn-primary"> خروج </button>
                            </div>
                    ) : (
                    <div className="flex items-center gap-2">
                        <NavLink to="/Login"><button className="btn btn-outline btn-primary">ورود</button></NavLink>
                        <NavLink to="/Signup"><button className="btn btn-primary">ثبت نام</button></NavLink>
                    </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;