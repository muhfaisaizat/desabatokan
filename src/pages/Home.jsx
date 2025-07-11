import { BiSolidQuoteAltLeft } from "react-icons/bi";
import { CgEditUnmask } from "react-icons/cg";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
// import { RiInstagramFill } from "react-icons/ri";
import Bg from "../assets/lingkaran.png";
import Foto1 from "../assets/ft1.png";
import { FaArrowRight } from "react-icons/fa6";





const Home = () => {

  return (
    <section id="Home">
      <div className="container px-5 pt-44 mx-auto w-full">
        <div className="flex flex-wrap -mx-4 -my-8 justify-center">
          <div className="h-full grid justify-center items-center text-center gap-4">
            <p className="text-4xl font-semibold"><span className="text-[#205BEC]">ー</span> Hello There!</p>
            <h1 className="text-[#205BEC] text-7xl font-semibold italic"><span className="text-black not-italic">I'm </span>Muhamad Fais Aizat</h1>
            <p className="text-gray-500 text-3xl">Full-stack Developer</p>
          </div>
        </div>
      </div>
      <div className="container lg:w-4/5 px-5 pt-24 pb-8 mx-auto">
        <div className="flex flex-wrap -mx-4 -my-8">
          <div className="py-8 px-4 lg:w-1/4 hidden sm:block">
            <div className=" grid items-start gap-4">
              <BiSolidQuoteAltLeft size={30} color="#205BEC" />
              <p className="text-2xl text-gray-500">Bridging the gap between design and logic — building seamless experiences from backend to frontend</p>
            </div>
          </div>
          <div className=" px-4 lg:w-1/2 sm:w-full h-full">
            <div className="h-full relative w-fit flex items-center justify-center">
              <img src={Bg} alt="bg" className="w-[70%] h-full" />
              <img src={Foto1} alt="foto" className="w-[50%] h-full absolute top-0 left-[25%]" />
              <div className="absolute top-[70%] left-1/2 transform -translate-x-1/2 bg-white p-2 rounded-full flex flex-col sm:flex-row gap-2 items-center">
                <a
                  className="order-1 flex-none text-base sm:text-xl md:text-2xl font-semibold rounded-full hover:opacity-80 transition-all flex items-center gap-2 bg-black py-2 px-4 sm:px-6 text-white"
                  href="#Portfolio"
                >
                  Portfolio
                  <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#205BEC] text-white text-xs sm:text-sm flex items-center justify-center">
                    <FaArrowRight size={12} />
                  </span>
                </a>
                <a
                  className="order-1 flex-none text-base sm:text-xl md:text-2xl font-semibold rounded-full hover:opacity-80 transition-all flex items-center border border-black py-2 px-4 sm:px-8"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=muhfaisaizat@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hire Me
                </a>
              </div>

            </div>
          </div>
          <div className=" px-4 lg:w-1/4 hidden sm:block">
            <div className="grid justify-between h-full">
              <div className="flex justify-end flex-wrap gap-2 text-m h-1/2">
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  React
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  FastAPI
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  JavaScript
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-black text-white w-fit">
                  Tailwind CSS
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-black text-white w-fit">
                  PHP
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-black text-white w-fit">
                  ShadCN UI
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  <CgEditUnmask size={14} />
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  Node.js
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full font-medium bg-blue-600 text-white w-fit">
                  NestJS
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full font-medium bg-black text-white w-fit">
                  Phyton
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-black text-white w-fit">
                  MySQL
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-black text-white w-fit">
                  Java
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  Git
                </span>
                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium bg-blue-600 text-white w-fit">
                  <CgEditUnmask size={14} />
                </span>
              </div>
              <div className=" h-1/2 mt-16">
                <p className="text-xl text-gray-500 text-end">Follow Us On</p>
                <div className="flex justify-end gap-4 w-full mt-3">
                  <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://mail.google.com/mail/?view=cm&fs=1&to=muhfaisaizat@gmail.com" target="_blank" rel="noopener noreferrer"><span className="w-10 h-10 rounded-full bg-black text-white text-sm flex items-center justify-center"><MdEmail size={14} /></span></a>
                  <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://www.linkedin.com/in/muhfaisaizat/"><span className="w-10 h-10 rounded-full bg-black text-white text-sm flex items-center justify-center"><FaLinkedin size={14} /></span></a>
                  <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://github.com/muhfaisaizat"><span className="w-10 h-10 rounded-full bg-black text-white text-sm flex items-center justify-center"><FaGithub size={14} /></span></a>
                  {/* <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://www.instagram.com/aizat.zeet" target="_blank" rel="noopener noreferrer"><span className="w-10 h-10 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><RiInstagramFill size={14} /></span></a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Home
