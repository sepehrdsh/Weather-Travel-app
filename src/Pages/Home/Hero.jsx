import { useState } from "react";
import Heropic from "../../assets/Images/Heropic.png";

function Hero({ onSearchResult }) {
  const [query, setQuery] = useState("");
  console.log(query)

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
          
        },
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
      <div className="max-w-7xl mx-auto flex items-center gap-12">
        <div className="w-1/2">
          <div className="mb-5">
          </div>
          <div className="mb-6">
            <p className="text-primary text-5xl font-bold leading-tight"> آب و هوا و یه سری جزئیات دیگه در هر نقطه از دنیا،<br /> ساده و سریع</p>
            </div>

        <div className="mb-8">
          <p className="text-lg text-primary leading-8 font-bold"> کشور یا شهر مورد نظرت رو جستجو کن و  اطلاعات  خودتو به چالش بکش</p></div>
          <form onSubmit={handleSearch} className="join w-full max-w-xl">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام شهر یا کشور را وارد کنید" className="input input-bordered join-item w-full bg-[#9898bd38] placeholder-black text-black"/>
            <button type="submit" className="btn btn-primary join-item bg-[#2420f3]"><span>جستجو</span></button>
          </form>
        </div>
          <div className="w-1/2 relative flex items-center justify-center py-6">
              <div className="absolute -top-0.5 left-15 w-30 h-10 bg-slate-200/70 rounded-full -rotate-12"></div>
              <div className="absolute top-1/3 -left-8 w-7 h-24 bg-slate-200/71 rounded-full rotate-6"></div>
              <div className="absolute -bottom-2 left-20 w-24 h-14 bg-slate-200/70 rounded-full -rotate-6"></div>
              <div className="absolute bottom-4 -right-2 w-20 h-12 bg-slate-200/70 rounded-full rotate-12"></div>

              <img
                  src={Heropic}
                  alt="weather landscape"
                  className="relative w-full h-auto object-cover shadow-lg"
                  style={{ borderRadius: "58% 42% 35% 65% / 45% 38% 62% 55%" }}
              />
          </div>
      </div>
    </section>
  );
}

export default Hero;