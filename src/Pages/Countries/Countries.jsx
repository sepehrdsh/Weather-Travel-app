import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import CountryPC from "../../Pages/CountryPC/CountryPC";

// چون API فقط region های Africa, Americas, Antarctic, Asia, Europe, Oceania رو می‌شناسه
// و آمریکای شمالی/جنوبی زیرمجموعه‌ی subregion هستن، این نگاشت رو می‌سازیم
const continentQueryMap = {
    asia: { type: "region", value: "Asia" },
    africa: { type: "region", value: "Africa" },
    europe: { type: "region", value: "Europe" },
    oceania: { type: "region", value: "Oceania" },
    antarctic: { type: "region", value: "Antarctic" },
    "north-america": { type: "subregion", value: "North America" },
    "south-america": { type: "subregion", value: "South America" },
};

function Countries() {
    const { continent } = useParams();

    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCountries() {
            try {
                setLoading(true);
                setError(null);

                const queryInfo = continentQueryMap[continent];

                if (!queryInfo) {
                    setError("قاره‌ی نامعتبر");
                    setCountries([]);
                    return;
                }

                const res = await fetch(
                    `https://api.restcountries.com/countries/v5?${queryInfo.type}=${queryInfo.value}&limit=100&response_fields=names.common,codes.alpha_2,flag.emoji`,
                    {
                        headers: {
                            Authorization: "Bearer rc_live_17d7d11e10364a4d92a739921b429c5e"
                        }
                    }
                );
                const data = await res.json();
                setCountries(data.data.objects);

            } catch (err) {
                console.error(err);
                setError("مشکلی در دریافت لیست کشورها پیش آمد");
            } finally {
                setLoading(false);
            }
        }

        fetchCountries();
    }, [continent]);

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center py-20">
                <p className="text-error">{error}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap justify-center gap-4 py-10 px-6">
            {countries.map((c) => (
                <CountryPC
                    key={c.codes.alpha_2}
                    code={c.codes.alpha_2}
                    name={c.names.common}
                    flagEmoji={c.flag.emoji}
                />
            ))}
        </div>
    );
}

export default Countries;