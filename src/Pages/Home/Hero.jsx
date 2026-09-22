import { useState } from "react";
import Heropic from "../../assets/Images/Heropic.png";

function Hero({ onSearchResult }) {
    const [query, setQuery] = useState("");
    const [searching, setSearching] = useState(false);
    const [searchError, setSearchError] = useState(null);

    async function handleSearch(e) {
        e.preventDefault();

        if (!query.trim()) return;

        try {
            setSearching(true);
            setSearchError(null);

            const res = await fetch(
                `https://api.restcountries.com/countries/v5/names.common/${query}?response_fields=names.common,codes.alpha_3,flag.emoji`,
                {
                    headers: {
                        Authorization: "Bearer rc_live_17d7d11e10364a4d92a739921b429c5e"
                    }
                }
            );
            const data = await res.json();
            const result = data.data.objects[0];

            if (!result) {
                setSearchError("کشوری با این اسم پیدا نشد");
                onSearchResult(null);
                return;
            }

            onSearchResult({
                code: result.codes.alpha_3,
                name: result.names.common,
                flagEmoji: result.flag.emoji
            });

        } catch (err) {
            console.error(err);
            setSearchError("مشکلی در جستجو پیش آمد");
            onSearchResult(null);
        } finally {
            setSearching(false);
        }
    }

    return (
        <section dir="rtl" className="w-full px-6 py-12">
            <div className="max-w-7xl mx-auto flex items-center gap-12">
                <div className="w-1/2">
                    <div className="mb-5">
                        <span className="badge badge-primary badge-lg">
                            آب و هوا در سراسر جهان
                        </span>
                    </div>
                    <div className="mb-6">
                        <p className="text-primary text-5xl font-bold leading-tight">
                            آب و هوای هر نقطه از دنیا،
                            <br />
                            ساده و سریع
                        </p>
                    </div>
                    <div className="mb-8">
                        <p className="text-lg text-primary leading-8">
                            کشور یا شهر مورد نظرت رو جستجو کن و
                            <br />
                            وضعیت آب و هوا رو ببین
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="join w-full max-w-xl">
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="نام شهر یا کشور را وارد کنید"
                            className="input input-bordered join-item w-full"
                        />
                        <button
                            type="submit"
                            className="btn btn-primary join-item"
                            disabled={searching}
                        >
                            {searching ? (
                                <span className="loading loading-spinner loading-sm"></span>
                            ) : (
                                "جستجو"
                            )}
                        </button>
                    </form>

                    {searchError && (
                        <p className="text-error mt-2">{searchError}</p>
                    )}
                </div>

                <div className="w-1/2">
                    <img
                        src={Heropic}
                        alt="weather landscape"
                        className="
                            w-full h-auto object-cover 
                            [clip-path:polygon(8%_22%,18%_12%,30%_5%,41%_2%,60%_5%,84%_14%,75%_10%,86%_15%,92%_29%,94%_45%,91%_63%,84%_76%,73%_84%,63%_91%,50%_93%,38%_92%,27%_86%,17%_78%,9%_66%,5%_51%,5%_36%)]
                        "
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;