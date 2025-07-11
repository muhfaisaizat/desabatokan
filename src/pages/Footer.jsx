import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer className="text-gray-600 body-font bg-white">
            <div className=" px-5 py-8 flex items-center sm:flex-row flex-col">
                 <a className=" text-[2rem] font-semibold focus:outline-hidden focus:opacity-80 flex items-center gap-1" href="/"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center font-bold italic">P</span>PortoQu<span className="text-[#205BEC]">.</span></a>
                
                <p className="text-sm text-gray-500 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">By Aizat
                    
                </p>
                <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
                    <div className="flex justify-end gap-4 w-full mt-3">
                  <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://mail.google.com/mail/?view=cm&fs=1&to=muhfaisaizat@gmail.com" target="_blank" rel="noopener noreferrer"><span className="w-10 h-10 rounded-full bg-black text-white text-sm flex items-center justify-center"><MdEmail size={14} /></span></a>
                  <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://www.linkedin.com/in/muhfaisaizat/"><span className="w-10 h-10 rounded-full bg-black text-white text-sm flex items-center justify-center"><FaLinkedin size={14} /></span></a>
                  <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://github.com/muhfaisaizat"><span className="w-10 h-10 rounded-full bg-black text-white text-sm flex items-center justify-center"><FaGithub size={14} /></span></a>
                  {/* <a className="sm:order-1 flex-none text-[2rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1 bg-white p-2" href="https://www.instagram.com/aizat.zeet" target="_blank" rel="noopener noreferrer"><span className="w-10 h-10 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><RiInstagramFill size={14} /></span></a> */}
                </div>
                </span>
            </div>
        </footer>
    )
}

export default Footer
