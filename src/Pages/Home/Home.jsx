import { useState } from "react";
import CountriesNav from "./CountriesNav";
import Hero from "./Hero";
import CountryPC from "../CountryPC/CountryPC";

function Home() {
    const [searchResult, setSearchResult] = useState(null);

    return (
        <>
            <CountriesNav />
            <Hero onSearchResult={setSearchResult} />

            {searchResult && (
                <div className="flex justify-center py-6 bg-black">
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