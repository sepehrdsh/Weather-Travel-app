import { useState, useEffect } from "react";

function CountryCard({ countryName }) {
    const [country, setCountry] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);

                const countryRes = await fetch(
                    `https://api.restcountries.com/countries/v5/names.common/${countryName}?response_fields=names.common,capitals,population,region,currencies,languages,flag.emoji`,
                    {
                        headers: {
                            Authorization: "Bearer rc_live_17d7d11e10364a4d92a739921b429c5e"
                        }
                    }
                );
                const countryData = await countryRes.json();
                const countryInfo = countryData.data.objects[0];
                setCountry(countryInfo);

                // نکته: coordinates داخل capitals[0] هست، نه مستقیم روی خود کشور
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
    }, [countryName]);

    if (loading) {
        return (
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body items-center">
                    <span className="loading loading-spinner loading-lg"></span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card w-96 bg-base-100 shadow-xl">
                <div className="card-body">
                    <p className="text-error">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div dir="rtl" className="card w-96 bg-base-100 shadow-xl">
            <div className="card-body">

                <h2 className="card-title text-2xl">
                    {country.flag.emoji} {country.names.common}
                </h2>

                <div className="divider my-1"></div>

                <div className="space-y-1 text-base-content/80">
                    <p>🏛️ پایتخت: {country.capitals?.[0]?.name}</p>
                    <p>👥 جمعیت: {country.population?.toLocaleString()} نفر</p>
                    <p>🌍 منطقه: {country.region}</p>
                    <p>
                        💰 واحد پول:
                        {country.currencies?.map((c) => c.name).join(", ")}
                    </p>
                    <p>
                        🗣️ زبان:
                        {country.languages?.map((l) => l.name).join(", ")}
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
    );
}

export default CountryCard;