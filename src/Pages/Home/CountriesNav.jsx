import { Link } from "react-router-dom";

function CountriesNav() {
  return (
    <nav className="w-full px-6">
    <div className="flex justify-start md:justify-center overflow-x-auto">
        <ul className="menu menu-horizontal flex gap-3 flex-nowrap bg-[#172b63]/60 backdrop-blur-xl border border-indigo-400/40 shadow-[0_8px_30px_rgba(37,99,235,0.25)] rounded-full px-5 py-3 my-2 text-white font-bold text-sm">
          <li><Link to="/continent/asia" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> آسیا </Link></li>
          <li><Link to="/continent/africa" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> آفریقا </Link> </li>
          <li><Link to="/continent/north-america" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> آمریکای شمالی </Link></li>
          <li> <Link to="/continent/south-america" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> آمریکای جنوبی</Link></li>
          <li><Link to="/continent/antarctic" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> قطب جنوب </Link> </li>
          <li><Link to="/continent/europe" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> اروپا</Link></li>
          <li><Link to="/continent/oceania" className="rounded-full bg-indigo-900/50 px-5 py-2 hover:bg-indigo-500/40 transition-all"> اقیانوسیه</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default CountriesNav;