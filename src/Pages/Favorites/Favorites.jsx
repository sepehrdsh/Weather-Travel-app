import { useContext } from "react";
import { AuthContext } from "../../Context/AuthenticateContext";
import CountryPC from "../CountryPC/CountryPC";


function Favorites() {

    const { favorites } = useContext(AuthContext);

    return (
        <div className="bg-white min-h-screen py-10 px-6">
            {favorites.length === 0 ? (
                <p className="text-center text-base-content/60">
                    هنوز کشوری به علاقه‌مندی‌ها اضافه نکردی
                </p>
            ) : (
                <div className="flex flex-wrap justify-center gap-4">
                    {favorites.map((fav) => (
                        <CountryPC key={fav.code} code={fav.code} name={fav.name} />
                    ))}
                </div>
            )}
        </div>
    );
}
export default Favorites;