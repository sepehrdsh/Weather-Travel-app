function About() {
    return (
        <div dir="rtl" className="bg-white min-h-screen">

            {/* Hero Section */}
            <section className="px-6 py-20">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="badge badge-primary badge-lg mb-6">
                        درباره‌ی SkyNow
                    </span>

                    <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
                        دنیا رو یه جستجو
                        <span className="text-primary"> فاصله‌ت </span>
                        باهاش داره
                    </h1>

                    <p className="text-lg text-gray-600 leading-8 max-w-2xl mx-auto">
                        SkyNow جایی‌ست که کنجکاوی‌ت درباره‌ی هر گوشه‌ی این کره‌ی خاکی،
                        در چند ثانیه به یه جواب واضح تبدیل می‌شه؛ از آسمون آفتابی توکیو
                        تا بارون پاریس، همه‌جا فقط یه سرچ باهات فاصله داره.
                    </p>
                </div>
            </section>

            <div className="divider max-w-4xl mx-auto"></div>

            {/* Story Section */}
            <section className="px-6 py-16">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        چرا SkyNow ساخته شد؟
                    </h2>
                    <p className="text-gray-600 leading-8 text-lg">
                        همه‌مون این تجربه رو داشتیم: می‌خوایم سفر کنیم، یا فقط کنجکاویم
                        بدونیم الان تو یه شهر دیگه‌ی دنیا چه خبره، اما اطلاعات یا پخش و
                        پلا هستن یا اونقدر پیچیده‌ن که حوصله‌ی خوندنشون رو نداریم.
                        SkyNow دقیقاً برای حل همین مشکل ساخته شده — یه جای ساده، سریع
                        و بدون شلوغی، که هم بهت بگه اون کشور یا شهر چجوریه، هم الان
                        آسمونش چه رنگیه.
                    </p>
                </div>
            </section>

            {/* Features Section */}
            <section className="px-6 py-16 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                        چی می‌تونی اینجا پیدا کنی؟
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">

                        <div className="card bg-white shadow-md">
                            <div className="card-body items-center text-center">
                                <span className="text-4xl mb-2">🔍</span>
                                <h3 className="card-title text-gray-900">جستجوی آنی</h3>
                                <p className="text-gray-600">
                                    اسم هر کشور یا شهری رو که بخوای تایپ کن،
                                    نتیجه همون لحظه جلوی چشمته.
                                </p>
                            </div>
                        </div>

                        <div className="card bg-white shadow-md">
                            <div className="card-body items-center text-center">
                                <span className="text-4xl mb-2">🌍</span>
                                <h3 className="card-title text-gray-900">گشت‌وگذار قاره‌ای</h3>
                                <p className="text-gray-600">
                                    دوست داری فقط بگردی؟ از آسیا تا اقیانوسیه،
                                    کشورهای هر قاره رو یه‌جا مرور کن.
                                </p>
                            </div>
                        </div>

                        <div className="card bg-white shadow-md">
                            <div className="card-body items-center text-center">
                                <span className="text-4xl mb-2">☁️</span>
                                <h3 className="card-title text-gray-900">آب‌وهوای لحظه‌ای</h3>
                                <p className="text-gray-600">
                                    دما، رطوبت و وضعیت باد رو به‌روز و دقیق،
                                    برای هر نقطه‌ای که انتخاب کنی.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="px-6 py-16">
                <div className="max-w-4xl mx-auto">
                    <div className="stats stats-vertical md:stats-horizontal shadow w-full">
                        <div className="stat place-items-center">
                            <div className="stat-title text-gray-500">کشور</div>
                            <div className="stat-value text-primary">+۲۵۰</div>
                            <div className="stat-desc text-gray-500">از سراسر جهان</div>
                        </div>
                        <div className="stat place-items-center">
                            <div className="stat-title text-gray-500">قاره</div>
                            <div className="stat-value text-primary">۷</div>
                            <div className="stat-desc text-gray-500">پوشش کامل کره‌ی زمین</div>
                        </div>
                        <div className="stat place-items-center">
                            <div className="stat-title text-gray-500">به‌روزرسانی</div>
                            <div className="stat-value text-primary">لحظه‌ای</div>
                            <div className="stat-desc text-gray-500">داده‌های آب‌وهوایی زنده</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Creator Section */}
            <section className="px-6 py-16 bg-gray-50">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-10">
                        پشت این پروژه کی هست؟
                    </h2>

                    <div className="card bg-white shadow-md max-w-sm mx-auto">
                        <div className="card-body items-center text-center">
                            <div className="avatar placeholder mb-2">
                                <div className="bg-primary text-primary-content rounded-full w-20">
                                    <span className="text-3xl">س</span>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900">سپهر</h3>
                            <p className="text-gray-600 mb-3">
                                طراح و توسعه‌دهنده‌ی SkyNow
                            </p>

                            <a href="mailto:sepehr.ds97@gmail.com" className="btn btn-outline btn-primary btn-sm">
                                sepehr.ds97@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className="px-6 py-20 bg-primary">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        همین حالا شروع کن
                    </h2>
                    <p className="text-white/90 mb-8 text-lg">
                        اولین مقصدت رو انتخاب کن، بقیه‌ش با SkyNow
                    </p>
                    <a href="/" className="btn btn-lg bg-white text-primary hover:bg-white/90 border-none">
                        برو به صفحه‌ی اصلی
                    </a>
                </div>
            </section>

        </div>
    );
}

export default About;