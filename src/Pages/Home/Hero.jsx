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
            <span className="badge badge-primary badge-lg py-5"> ☀️ آب و هوا در سراسر جهان</span>
          </div>
          <div className="mb-6">
            <p className="text-primary text-5xl font-bold leading-tight"> آب و هوای هر نقطه از دنیا،<br /> ساده و سریع</p>
            </div>

        <div className="mb-8">
          <p className="text-lg text-primary leading-8"> کشور یا شهر مورد نظرت رو جستجو کن و <br /> وضعیت آب و هوا رو ببین</p></div>
          <form onSubmit={handleSearch} className="join w-full max-w-xl">
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="نام شهر یا کشور را وارد کنید" className="input input-bordered join-item w-full"/>
            <button type="submit" className="btn btn-primary join-item"><span>جستجو</span></button>
          </form>
        </div>
        <div className="w-1/2">
            <img src={Heropic} alt="weather landscape" className=" w-full h-auto object-cover 
            [clip-path:polygon(50%_2%,58%_3%,66%_6%,73%_10%,80%_14%,86%_19%,91%_26%,95%_34%,97%_43%,96%_52%,93%_60%,88%_67%,82%_73%,75%_78%,68%_83%,60%_87%,52%_90%,44%_91%,36%_89%,28%_85%,21%_80%,14%_74%,9%_67%,5%_59%,3%_50%,3%_41%,5%_32%,9%_24%,14%_17%,21%_11%,28%_7%,36%_4%,44%_2%)]"/>
        </div>
      </div>
    </section>
  );
}

export default Hero;