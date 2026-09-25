import { Link } from "react-router-dom";


function CountryPC({ code , name , flagEmoji }) {
        console.log(flagEmoji)

    return (
        <Link to={`/country/${code}`} className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-base-200 transition-colors">
            <span className={`fi fi-${code.toLowerCase()} text-6xl`}></span>
            <p className="text-sm font-medium text-base-content/80">{name}</p>
        </Link>
    );



}

export default CountryPC;