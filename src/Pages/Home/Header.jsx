import Logo from "../../assets/Images/Logo.png";
import { NavLink } from "react-router-dom";


function Header() {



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
                                <li>
                                    <NavLink to="/" className="hover:text-primary"> صفحه اصلی </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/About" className="hover:text-primary"> درباره ما </NavLink>
                                </li>
                            </ul>
                        </nav>
                        <div>
                            <NavLink to="/Favorites" className="btn btn-primary   "> علاقه‌مندی‌ها </NavLink>
                        </div>
                    </div>
                </div>

                <div className="navbar-end">
                    <div className="flex items-center gap-2">
                        <div>
                            <button className="btn btn-outline btn-primary">
                                ورود
                            </button>
                        </div>

                        <div>
                            <button className="btn btn-primary">
                                ثبت نام
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;