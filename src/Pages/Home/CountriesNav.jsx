import { Link } from "react-router-dom";

function CountriesNav() {
    return (
        <nav className="w-full px-6">
            <div className="flex justify-center">
                <ul className="menu menu-horizontal flex gap-5 bg-white/40 backdrop-blur-4xl border border-white/40 shadow-lg rounded-box px-50 text-black font-bold text-l">
                    <li><Link to="/continent/asia"> آسیا </Link></li>
                    <li><Link to="/continent/africa"> آفریقا </Link></li>
                    <li><Link to="/continent/north-america"> آمریکای شمالی </Link></li>
                    <li><Link to="/continent/south-america"> آمریکای جنوبی </Link></li>
                    <li><Link to="/continent/antarctic"> قطب جنوب </Link></li>
                    <li><Link to="/continent/europe"> اروپا </Link></li>
                    <li><Link to="/continent/oceania"> اقیانوسیه </Link></li>
                </ul>
            </div>
        </nav>
    )
};

export default CountriesNav;