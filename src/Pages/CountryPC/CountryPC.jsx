import { Link } from "react-router-dom";


function CountryPC({ code , name , flagEmoji }) {
    return (
        <Link to={`/country/${code}`} className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-base-200 transition-colors">
            <span className="text-6xl">{flagEmoji}</span>
            <p className="text-sm font-medium text-base-content/80">{name}</p>
        </Link>
    );



}

export default CountryPC;