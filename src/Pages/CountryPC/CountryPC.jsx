import { Link } from "react-router-dom";


function CountryPC({ code , name , flagEmoji }) {
        console.log(flagEmoji)

    return (
        <section className="">
        <Link to={`/country/${code}`} className="flex flex-col items-center gap-2 p-4 rounded-xl hover: transition-colors bg-blue-500 text-black">
            <span className={`fi fi-${code.toLowerCase()} text-6xl`}></span>
            <p className="text-sm font-black">{name}</p>
        </Link>
        </section>
    );



}

export default CountryPC;