
const latestPosts = [
    {
        title: "Kegiatan rutin PKK Desa Batokan",
        image: "https://dummyimage.com/720x600",
        description:
            "PKK Desa Batokan aktif melaksanakan kegiatan rutin sebagai wadah pemberdayaan perempuan dan meningkatkan kesejahteraan keluarga.",
    },
    {
        title: "Foging nyamuk demam berdarah Desa Batokan",
        image: "https://dummyimage.com/720x600",
        description:
            "Upaya pencegahan penyebaran DBD dengan melakukan fogging di wilayah Desa Batokan demi menjaga kesehatan warga.",
    },
    {
        title: "Pelatihan teknik operasi/pengelolaan website Desa dan sistem informasi Desa",
        image: "https://dummyimage.com/720x600",
        description:
            "Aparatur Desa Batokan mengikuti pelatihan untuk meningkatkan keterampilan dalam mengelola website desa dan sistem informasi digital.",
    },
    {
        title: "Produk Unggulan Desa Batokan",
        image: "https://dummyimage.com/720x600",
        description:
            "Berbagai produk unggulan khas Desa Batokan yang menjadi kebanggaan dan mendukung perekonomian masyarakat.",
    },
    {
        title: "Jual Kerupuk Rezeki Dikeruk",
        image: "https://dummyimage.com/720x600",
        description:
            "Kerupuk renyah khas Desa Batokan yang menjadi salah satu produk lokal favorit dan banyak diminati.",
    },
    {
        title: "Desa Batokan Kini Sudah Daring",
        image: "https://dummyimage.com/720x600",
        description:
            "Website Desa Batokan kini hadir secara daring sebagai media informasi, komunikasi, dan layanan masyarakat.",
    },
];


const Portofolio = () => {

    return (
        <section id="Portfolio">
            <div className="max-w-6xl mx-auto py-6 px-4">
                {/* Judul Section */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl  text-center mb-10 text-gray-800">
                    Info <span className="font-bold">Terkini</span> dari Website Desa Batokan
                </h2>

                {/* Grid Card */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {latestPosts.map((post, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                        >
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    {post.title}
                                </h3>
                                <p className="mt-2 text-gray-600 text-sm">
                                    {post.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <section className="text-gray-600 body-font ">
                <div className="max-w-6xl  mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
                    {/* Gambar */}
                    <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
                        <img
                            className="object-cover object-center rounded"
                            alt="Kepala Desa"
                            src="https://dummyimage.com/720x600"
                        />
                    </div>

                    {/* Sambutan */}
                    <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
                        <h1 className="title-font sm:text-4xl text-3xl mb-4 font-bold text-gray-900">
                            Sambutan Kepala Desa Batokan
                        </h1>
                        <p className="mb-8 leading-relaxed text-justify">
                            Dengan penuh rasa syukur, saya menyambut Anda di Website Desa
                            Batokan. Kehadiran website ini diharapkan menjadi sarana informasi
                            yang transparan, cepat, dan bermanfaat bagi masyarakat. Mari bersama
                            kita wujudkan Desa Batokan yang maju, sejahtera, dan berdaya saing
                            tanpa melupakan nilai-nilai kearifan lokal.
                        </p>

                        {/* Tombol Aksi */}
                       
                    </div>
                </div>
            </section>
        </section>
    )
}

export default Portofolio
