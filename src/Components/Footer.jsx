function Footer() {
    return (
        <footer dir="rtl" className="w-full bg-base-200 mt-10">
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">SkyNow</span>
                    <span className="text-sm text-base-content/60">© تمامی حقوق محفوظ است</span>
                </div>

                <p className="text-sm text-base-content/60 text-center">
                    ساخته‌شده با ❤️ برای دیدن آب و هوای هر نقطه از دنیا
                </p>

                <p className="text-xs text-base-content/40">
                    نسخه ۱.۰.۰
                </p>
            </div>
        </footer>
    );
}

export default Footer;