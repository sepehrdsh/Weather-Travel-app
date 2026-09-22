import Heropic from "../../assets/Images/Heropic.png";

function Hero() {

    return (
        <section
            dir="rtl" className="w-full px-6 py-12">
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


                    <div className="join w-full max-w-xl">

                        <input
                            type="search"
                            placeholder="نام شهر یا کشور را وارد کنید"
                            className="input input-bordered join-item w-full"
                        />

                        <button className="btn btn-primary join-item">
                            جستجو
                        </button>

                    </div>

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