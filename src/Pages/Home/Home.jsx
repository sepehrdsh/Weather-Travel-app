import { useState } from "react";
import CountriesNav from "./CountriesNav";
import Hero from "./Hero";
import CountryPC from "../CountryPC/CountryPC";
// import destinations from "../../Data/travelMockData";
// console.log(destinations);

function Home() {
    const [searchResult, setSearchResult] = useState(null);

    return (
        <>
            <CountriesNav />
            <Hero onSearchResult={setSearchResult} />

            {searchResult && (
                <div className="flex justify-self-center items-center w-20 bg-blue-200">
                    <CountryPC
                        code={searchResult.code}
                        name={searchResult.name}
                        flagEmoji={searchResult.flagEmoji}
                    />
                    
                </div>
                
            )}
            
        </>
        
    );
}


export default Home;