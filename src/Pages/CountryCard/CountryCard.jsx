import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function CountryCard() {
    const { country } = useParams();

    const [countryData, setCountryData] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);

                const countryRes = await fetch(
                    `https://api.restcountries.com/countries/v5/codes.alpha_3/${country}?response_fields=names.common,capitals,population,region,currencies,languages,flag.emoji`,
                    {
                        headers: {
                            Authorization: "Bearer rc_live_17d7d11e10364a4d92a739921b429c5e"
                        }
                    }
                );
                const countryRaw = await countryRes.json();
                const countryInfo = countryRaw.data.objects[0];
                setCountryData(countryInfo);

                const { lat, lng } = countryInfo.capitals[0].coordinates;
                const weatherRes = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
                );
                const weatherData = await weatherRes.json();
                setWeather(weatherData.current);

            } catch (err) {
                console.error(err);
                setError("مشکلی در دریافت اطلاعات پیش آمد");
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [country]);

    if (loading) {
        return (
            <div className="flex justify-center py-10">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center py-10">
                <p className="text-error">{error}</p>
            </div>
        );
    }

    return (
        <div dir="rtl" className="flex justify-center py-10">
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">

                    <h2 className="card-title text-2xl">
                        {countryData.flag.emoji} {countryData.names.common}
                    </h2>

                    <div className="divider my-1"></div>

                    <div className="space-y-1 text-base-content/80">
                        <p>🏛️ پایتخت: {countryData.capitals?.[0]?.name}</p>
                        <p>👥 جمعیت: {countryData.population?.toLocaleString()} نفر</p>
                        <p>🌍 منطقه: {countryData.region}</p>
                        <p>
                            💰 واحد پول:{" "}
                            {countryData.currencies?.map((c) => c.name).join(", ")}
                        </p>
                        <p>
                            🗣️ زبان:{" "}
                            {countryData.languages?.map((l) => l.name).join(", ")}
                        </p>
                    </div>

                    <div className="divider my-1"></div>

                    {weather && (
                        <div className="grid grid-cols-2 gap-2 text-base-content/80">
                            <p>🌡️ دما: {weather.temperature_2m}°C</p>
                            <p>💧 رطوبت: {weather.relative_humidity_2m}%</p>
                            <p>💨 باد: {weather.wind_speed_10m} km/h</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default CountryCard;