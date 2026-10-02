import { useState } from "react";
import Heropic from "../../assets/Images/Heropic.png";

function Hero({ onSearchResult }) {
  const [query, setQuery] = useState("");
  console.log(query);

  async function handleSearch(e) {
    e.preventDefault();

    if (!query.trim()) return;

    try {
      const response = await fetch(
        `https://api.restcountries.com/countries/v5/names.common/${query}?response_fields=names.common,codes.alpha_2,flag.emoji`,
        {
          headers: {
            Authorization: "Bearer rc_live_17d7d11e10364a4d92a739921b429c5e",
          },
        }
      );

      const data = await response.json();
      console.log(data);

      const result = data.data.objects[0];
      console.log(result);

      onSearchResult({
        code: result.codes.alpha_2,
        name: result.names.common,
        flagEmoji: result.flag.emoji,
      });
    } catch (err) {
      console.error(err);
      onSearchResult(null);
    }
  }

  return (
    <section className="w-full px-6 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-right">
          <div className="mb-5"></div>
          <div className="mb-6">
            <p className="text-white text-5xl font-bold leading-[1.7]"><span className="text-indigo-400"></span></p>
          </div>
          <div className="mb-8">
            <p className="text-lg text-indigo-200 leading-8 font">
              با استفاده از سرچ باکس  زیر اطلاعات مختصری درباره مقصد سفر کسب نمایید.
            </p>
          </div>
          <form onSubmit={handleSearch} className="join w-full max-w-xl h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-indigo-400/30 shadow-[0_8px_30px_rgba(37,99,235,0.25)]">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="نام شهر یا کشور را وارد کنید"
              className="input join-item w-full h-full bg-transparent border-none text-white placeholder:text-indigo-200 text-right focus:outline-none"
            />

            <button
              type="submit"
              className="btn btn-primary join-item h-15.5 rounded-xl border-none bg-linear-to-r from-indigo-500 to-violet-500 text-white text-xl px-8"> جستجو </button>
          </form>
        </div>

        <div className="w-full md:w-1/2 relative flex items-center justify-center py-6">
          <div className="absolute -top-0.5 left-15 w-30 h-10 bg-indigo-400/20 rounded-full -rotate-12 blur-sm"></div>
          <div className="absolute top-1/3 -left-8 w-7 h-24 bg-blue-400/20 rounded-full rotate-6 blur-sm"></div>
          <div className="absolute -bottom-2 left-20 w-24 h-14 bg-violet-500/30 rounded-full -rotate-6 blur-sm"></div>
          <div className="absolute bottom-4 -right-2 w-20 h-12 bg-blue-500/30 rounded-full rotate-12 blur-sm"></div>
          <img
            src={Heropic}
            alt="weather landscape"
            className="relative w-full h-auto object-cover shadow-[0_0_45px_rgba(37,99,235,0.45)]"
            style={{
              borderRadius: "58% 42% 35% 65% / 45% 38% 62% 55%",
            }}
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;