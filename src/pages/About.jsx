import MapSection from "@/components/ui/MapSection";




const About = () => {
    return (
        <section id="About" className=" px-5 py-10 mx-auto">
            <section className="text-gray-700 body-font">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                        {/* Judul Desa */}
                        <div className="md:w-1/2">
                            <div className="w-20 h-1 bg-[#ffd700] mb-4"></div>
                            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                                DESA BATOKAN
                            </h1>
                        </div>

                        {/* Deskripsi Desa */}
                        <div className="md:w-1/2">
                            <p className="leading-relaxed text-justify">
                                Desa Batokan adalah salah satu desa yang berada di Kecamatan Ngantru,
                                Kabupaten Tulungagung, Provinsi Jawa Timur dengan kode pos 66252.
                                Pada tanggal 23 April 2025, Desa Batokan menerima kunjungan Bupati
                                Tulungagung dalam acara Sambang Deso Mbangun Deso, yang juga
                                ditandai dengan penyerahan BLT secara simbolis serta peresmian jalan
                                usaha tani sebagai bentuk dukungan untuk sektor pertanian masyarakat.
                            </p>
                            <p className="mt-4 leading-relaxed text-justify">
                                Desa Batokan juga dikenal aktif melestarikan tradisi lokal, salah satunya
                                adalah perayaan budaya tahunan Gebyar Kupatan yang menjadi wujud
                                rasa syukur sekaligus upaya menjaga warisan leluhur. Kegiatan ini juga
                                berperan dalam mendorong ekonomi lokal dan mengangkat potensi UMKM
                                yang ada di desa.
                            </p>


                        </div>
                    </div>
                </div>

                <section className="py-16">
                    <div className="max-w-6xl mx-auto px-4">
                        {/* Judul */}
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                            Wilayah Desa
                        </h2>
                        <div className="w-20 h-1 bg-[#ffd700] mx-auto mb-10"></div>

                        {/* Statistik Wilayah */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center mb-12">
                            <div>
                                <p className="text-5xl font-extrabold text-[#ffd700]">2</p>
                                <p className="mt-2 text-gray-600">Dusun</p>
                            </div>
                            <div>
                                <p className="text-5xl font-extrabold text-[#ffd700]">6</p>
                                <p className="mt-2 text-gray-600">Rukun Warga</p>
                            </div>
                            <div>
                                <p className="text-5xl font-extrabold text-[#ffd700]">16</p>
                                <p className="mt-2 text-gray-600">Rukun Tetangga</p>
                            </div>
                        </div>

                        {/* Detail Wilayah */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Dusun */}
                            <div>
                                <h5 className="text-xl font-semibold text-gray-800 mb-4">Wilayah Dusun</h5>
                                <ul className="space-y-2 text-gray-600">
                                    <li className="flex items-center gap-2">
                                        Dusun Batokan
                                    </li>
                                    <li className="flex items-center gap-2">
                                         Dusun Lemah Duwur
                                    </li>
                                </ul>
                            </div>

                            {/* Batas Wilayah */}
                            <div>
                                <h5 className="text-xl font-semibold text-gray-800 mb-4">Batas Wilayah</h5>
                                <ul className="space-y-2 text-gray-600">
                                    <li className="flex items-center gap-2">
                                         Utara: Desa Banjarsari
                                    </li>
                                    <li className="flex items-center gap-2">
                                        Timur: Desa Mojoagung
                                    </li>
                                    <li className="flex items-center gap-2">
                                       Selatan: Desa Mojoagung
                                    </li>
                                    <li className="flex items-center gap-2">
                                         Barat: Sungai
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>


                <MapSection />

            </section>

        </section>
    );
};

export default About;
