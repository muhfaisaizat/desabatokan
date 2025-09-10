import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Ftabout from "../assets/desa.png";
import Ftaboutdua from "../assets/desadua.png";

const Home = () => {
  return (
    <section id="Home" className="relative w-full h-[80vh] sm:h-screen">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <img
            src={Ftabout}
            alt="Slide 1"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={Ftaboutdua}
            alt="Slide 2"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      </Swiper>

      {/* Overlay Teks */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg leading-snug">
          Sugeng Rawuh ing Desa Batokan, Tulungagung
        </h1>
        <p className="mt-3 text-white text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl drop-shadow-lg leading-relaxed">
          Tempat di mana kearifan lokal, budaya, dan pertanian menjadi bagian dari kehidupan sehari-hari.
        </p>
      </div>
    </section>
  );
};

export default Home;
