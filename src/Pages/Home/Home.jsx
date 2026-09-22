import CountriesNav from "./CountriesNav";
import Hero from "./Hero";
import CountryCard from "../CountryCard/CountryCard";

function Home() {
    return (
        <>
            <CountriesNav />
            <Hero />
            <div className="flex justify-center py-10 ">
                <CountryCard countryName="Brazil" />
            </div>
 

        </>
    );
}

export default Home;