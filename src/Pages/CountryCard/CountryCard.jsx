import { useState, useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Heart } from "lucide-react";
import Modal from "../../Components/Modal";
import { AuthContext  } from "../../Context/AuthenticateContext";
import { useContext } from "react";
import  AuthModal  from "../../Components/AuthModal";
import { NotebookText } from  "lucide-react";



function getWeatherDescription(code) {
    const weatherCodes = {
        0: "☀️ آسمان صاف",
        1: "🌤️ کمی ابری",
        2: "⛅ نیمه‌ابری",
        3: "☁️ ابری",
        45: "🌫️ مه",
        48: "🌫️ مه یخ‌زده",
        51: "🌦️ نم‌نم باران",
        53: "🌦️ باران ملایم",
        55: "🌧️ باران شدید",
        61: "🌧️ باران کم",
        63: "🌧️ باران متوسط",
        65: "🌧️ باران شدید",
        71: "🌨️ برف کم",
        73: "🌨️ برف متوسط",
        75: "❄️ برف شدید",
        80: "🌦️ رگبار کم",
        81: "🌧️ رگبار متوسط",
        82: "⛈️ رگبار شدید",
        95: "⛈️ رعد و برق",
    };
    return weatherCodes[code] || "نامشخص";
}
function CountryCard() {
    const { user , favorites , setFavorites } = useContext(AuthContext);
    
    
    const { country } = useParams();

    const [countryData, setCountryData] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen , setIsModalOpen] = useState(false);
    const isFavorite = favorites.some((fav) => fav.code === country);
    const [message , setMessage] = useState("");


    function handleclose () {
        setIsModalOpen(false);
    }

    function handleHeartClick (){
        if(!user) {
            setIsModalOpen(true);
            console.log(" add to favorite:" , country);
            return;

        }

        let updateFavorites;

        if(isFavorite) {
            updateFavorites = favorites.filter((fav) => fav.code !== country);
            setMessage("از علاقه مندی ها حذف شد")
        } else {
            const newFavorite = {
                code : country,
                name: countryData.names?.common,
            };
            updateFavorites = [...favorites , newFavorite];
            setMessage("به علاقه مندی ها اضافه شد");

        }
        setTimeout(() => setMessage(""), 2000);
        setFavorites(updateFavorites);
        localStorage.setItem("favorites" , JSON.stringify(updateFavorites));
    }

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError(null);
                console.log("country param:", country);
                const countryRes = await fetch(
                    `https://api.restcountries.com/countries/v5/codes.alpha_2/${country}?response_fields=names.common,capitals,population,region,currencies,languages,codes.alpha_2`,
                    {
                        headers: {
                            Authorization: "Bearer rc_live_17d7d11e10364a4d92a739921b429c5e"
                        }
                    }
                );
                const countryRaw = await countryRes.json();
                console.log("raw response:", countryRaw);
                const countryInfo = countryRaw.data.objects[0];
                setCountryData(countryInfo);


                console.log(countryInfo.capitals[0]);
                const { lat, lng } = countryInfo.capitals[0].coordinates;
                const weatherRes = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature,cloud_cover&timezone=auto`
                );
                const weatherData = await weatherRes.json();
                console.log(weatherData);
                setWeather(weatherData.current);
                console.log(weatherData.current);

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
        <div dir="rtl" className="flex flex-col items-center justify-center py-10">
            <div className="card w-full max-w-sm bg-base-100 shadow-xl">                
                <div className="card-body flex">
                    <div className="flex items-center justify-center">
                     <span className={`fi fi-${countryData.codes?.alpha_2?.toLowerCase()} text-9xl`}></span>                    </div>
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
                                <p>{getWeatherDescription(weather.weather_code)}</p>
                                <p>🌡️ دما:{" ° "}{weather.temperature_2m}C</p>
                                <p>🤔 دمای احساسی: {weather.apparent_temperature}°C</p>
                                <p>💧 رطوبت: {weather.relative_humidity_2m}%</p>
                                <p>☁️ پوشش ابر: {weather.cloud_cover}%</p>
                                <p>💨 باد: {weather.wind_speed_10m}km/h</p>
                            </div>
                        )}

                </div> 
            </div>
            <div className="flex gap-5 pr-70">
                <Link to="/Mytrip" className="mt-2"> <NotebookText className="size-10" /> </Link>
                <button onClick={handleHeartClick} className="mt-1 cursor-pointer group"><Heart className="size-11 transition-transform duration-100 group-active:scale-75" fill={isFavorite ? "red" : "white"} color={isFavorite ? "red" : "currentColor" } /></button>
                {isModalOpen && (
                <AuthModal setModalType={() => setIsModalOpen(false)} type="favorites" />
                )}
                
            </div>
            <span className="h-4 text-xs text-base-content/70">{message}</span>
        </div>

    );
}

export default CountryCard;