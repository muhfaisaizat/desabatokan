import { MdEmail } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";


const Footer = () => {
    return (
        <footer className="text-gray-600 body-font bg-white border-t">
            <div className="px-5 py-8 flex flex-col sm:flex-row items-center justify-between">
                {/* Logo di kiri */}
                <a
                    href="/"
                    className="flex items-center gap-3 focus:outline-none focus:opacity-80"
                >
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Lambang-tulungagung.png"
                        alt="Logo Desa Batokan"
                        className="w-12 sm:w-14 md:w-16"
                    />
                    <div className="flex flex-col text-black">
                        <p className="font-bold text-base sm:text-lg md:text-xl">
                            Desa Batokan
                        </p>
                        <p className="text-xs sm:text-sm md:text-base">
                            Kabupaten Tulungagung
                        </p>
                    </div>
                </a>

                {/* Teks + Sosial Media di kanan */}
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 sm:mt-0">

                    <div className="flex gap-4">
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus:outline-hidden rounded-full focus:opacity-80"
                        >
                            <span className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                                <MdEmail size={18} />
                            </span>
                        </a>
                        <a
                            href="https://api.whatsapp.com/send/?phone=6281330846353&text&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus:outline-hidden rounded-full focus:opacity-80"
                        >
                            <span className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                                <IoLogoWhatsapp size={18} />
                            </span>
                        </a>



                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
