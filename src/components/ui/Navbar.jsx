import { useState, useEffect } from "react";

const Navbar = () => {
    useEffect(() => {
        import("preline");
    }, []);

    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["Home", "Portfolio", "About"];
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(id);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <header className="flex  sm:justify-start sm:flex-nowrap w-full text-sm py-3 fixed top-0 left-0 z-50">
            <nav className="max-w-[90%] w-full mx-auto px-4 py-2 flex flex-wrap basis-full items-center justify-between bg-white rounded-3xl shadow-lg">
                <a
                    href="/"
                    className="flex items-center gap-3 sm:order-1 flex-none focus:outline-none focus:opacity-80"
                >
                    {/* Gambar */}
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Lambang-tulungagung.png"
                        alt="Logo"
                        className="w-12 sm:w-16 md:w-20 lg:w-24"
                    />

                    {/* Teks atas & bawah */}
                    <div className="flex flex-col text-black">
                        <p className="font-bold text-base sm:text-lg md:text-xl">
                            Desa Batokan
                        </p>
                        <p className="text-xs sm:text-sm md:text-base">
                            Kabupaten Tulungagung
                        </p>
                    </div>
                </a>
                <div className="sm:order-3 flex items-center gap-x-2">
                    <button type="button" className="sm:hidden hs-collapse-toggle relative size-9 flex justify-center items-center gap-x-2 rounded-3xl border border-gray-200 bg-black text-white shadow-2xs hover:bg-gray-900 focus:outline-hidden  disabled:opacity-50 disabled:pointer-events-none" id="hs-navbar-alignment-collapse" aria-expanded="false" aria-controls="hs-navbar-alignment" aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-alignment">
                        <svg className="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" x2="21" y1="6" y2="6" /><line x1="3" x2="21" y1="12" y2="12" /><line x1="3" x2="21" y1="18" y2="18" /></svg>
                        <svg className="hs-collapse-open:block hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        <span className="sr-only">Toggle</span>
                    </button>
                    <a href="https://api.whatsapp.com/send/?phone=6281330846353&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className=" hidden sm:inline-flex py-2 px-3  items-center gap-x-2 text-[14px] font-medium rounded-3xl  border-gray-200 bg-black text-white shadow-2xs hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none hover:cursor-pointer hover:text-black">
                        Hubungi Pelayanan Desa
                    </a>
                </div>
                <div id="hs-navbar-alignment" className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow sm:grow-0 sm:basis-auto sm:block sm:order-2" aria-labelledby="hs-navbar-alignment-collapse">
                    <div className="flex flex-col gap-5 mt-5  sm:flex-row sm:items-center sm:mt-0 sm:ps-5 text-[14px]">
                        <a className={`font-medium ${activeSection === "Home" ? "text-[#ffd700]" : "text-gray-600 hover:text-gray-400"}`} href="#Home" aria-current="page">Beranda</a>
                        <a className={`font-medium ${activeSection === "Portfolio" ? "text-[#ffd700]" : "text-gray-600 hover:text-gray-400"}`} href="#About">Tentang Desa</a>
                      

                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navbar
