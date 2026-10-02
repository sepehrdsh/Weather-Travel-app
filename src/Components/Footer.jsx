function Footer() {
    return (
        <footer dir="rtl" className="w-full bg-blue-800 mt-10">
            <div className=" mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-black">SkyNow</span>
                    <span className="text-sm text-black ">© تمامی حقوق محفوظ است</span>
                </div>

                <p className="text-sm text-black text-center">
                    ساخته‌شده با ❤️ برای دیدن یه سری جزئیات در هر نقطه از دنیا
                </p>

                <p className="text-xs text-black">
                    نسخه ۱.۰.۰
                </p>
            </div>
        </footer>
    );
}

export default Footer;