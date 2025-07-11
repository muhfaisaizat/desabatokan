import Ftabout from "../assets/about.png"
import { BsFillTelephoneFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { IoSchool } from "react-icons/io5";

const About = () => {
    return (
        <section id="About" className=" px-5 py-10 mx-auto">
            <div className="lg:w-4/5 mx-auto flex flex-wrap">
                <img
                    alt="ecommerce"
                    className="lg:w-1/2 w-full lg:h-auto object-cover object-center rounded"
                    src={Ftabout}
                />
                <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0 ">
                    <div className="py-4">
                        <p className="text-4xl font-semibold"><span className="text-[#205BEC]">ー</span> About Me</p>
                        <h1 className="text-[#205BEC] text-6xl font-semibold italic"><span className="text-black not-italic">Who is </span>Muhamad Fais Aizat ?</h1>
                    </div>
                    <p className="text-2xl text-gray-500 my-5">I am a Fullstack Web Developer with a strong passion for code and technology. Ever since I started programming, I’ve enjoyed solving problems and building digital solutions — from designing responsive front-end interfaces to developing robust back-end systems. Writing code is not just a job, it's a passion that drives me to keep learning and growing every day. I’m always excited to explore new tools, frameworks, and challenges in the world of web development.In addition to my technical skills, I possess strong interpersonal skills, including: Adaptability, Problem-Solving, Communication, Teamwork, and Critical Thinking — all of which support my ability to collaborate and thrive in dynamic work environments</p>
                    <div className="p-2 flex flex-col sm:flex-row gap-2">
                        <a
                            className="flex text-[1rem] font-semibold focus:outline-hidden rounded-full hover:opacity-80 items-center gap-2 py-2 px-3 text-gray-500 bg-white shadow-lg"
                            href="https://api.whatsapp.com/send/?phone=6282245886429&text&type=phone_number&app_absent=0"
                        >
                            <span className="w-10 h-10 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center">
                                <BsFillTelephoneFill />
                            </span>
                            +62822-4588-6429
                        </a>
                        <a
                            className="flex text-[1rem] font-semibold focus:outline-hidden rounded-full hover:opacity-80 items-center gap-2 py-2 px-3 text-gray-500 bg-white shadow-lg"
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=muhfaisaizat@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="w-10 h-10 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center">
                                <MdEmail />
                            </span>
                            muhfaisaizat@gmail.com
                        </a>
                    </div>
                </div>
            </div>
            <div className="container px-5 pt-40 mx-auto w-full">
                <div className="flex flex-wrap -mx-4 -my-8 justify-center">
                    <div className="h-full grid justify-center items-center text-center gap-4">
                        <p className="text-4xl font-semibold"><span className="text-[#205BEC]">ー</span> Education & Work</p>
                        <h1 className="text-[#205BEC] text-5xl sm:text-7xl font-semibold italic"><span className="text-black not-italic">My </span>Education <span className="text-black not-italic">& </span>Work Experience</h1>
                    </div>
                </div>
            </div>
            <div className="container lg:w-4/5 flex flex-wrap px-5 py-24 mx-auto items-stretch h-full">
                {/* Education */}
                <div className="md:w-1/2 md:pr-12 md:py-8  mb-10 md:mb-0 pb-10  h-full">
                    <div className="bg-white border-l-4 border-[#205BEC] rounded-2xl p-6 h-full">
                        <div className="flex items-center gap-6 border-b-2 p-2 border-b-gray-200">
                            <IoSchool size={40} color="#205BEC" />
                            <h1 className="text-4xl font-bold">Education</h1>
                        </div>
                        <div className="py-8 flex justify-between">
                            <div className="grid gap-2">
                                <h1 className="text-2xl font-semibold">Jember State Polytechnic</h1>
                                <p className="text-xl text-gray-500">D3 Informatics Management</p>
                            </div>
                            <div className="bg-black text-2xl text-white font-semibold flex justify-center items-center px-4 rounded-3xl my-auto py-2">
                                <p>2022 - 2025</p>
                            </div>
                        </div>
                        <div className="py-8 flex justify-between">
                            <div className="grid gap-2">
                                <h1 className="text-2xl font-semibold">State Senior High School 1 Karangrejo</h1>
                                <p className="text-xl text-gray-500">Science Department</p>
                            </div>
                            <div className="bg-black text-2xl text-white font-semibold flex justify-center items-center px-4 rounded-3xl my-auto py-2">
                                <p>2019 - 2022</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Work Experience */}
                <div className="md:w-1/2 md:pl-12 md:py-8 mb-10 md:mb-0 pb-10 h-full">
                    <div className="bg-white border-l-4 border-[#205BEC] rounded-2xl p-6 h-full">
                        <div className="flex items-center gap-6 border-b-2 p-2 border-b-gray-200">
                            <IoSchool size={40} color="#205BEC" />
                            <h1 className="text-4xl font-bold">Work Experience</h1>
                        </div>
                        <div className="py-8 flex justify-between">
                            <div className="grid gap-2">
                                <h1 className="text-2xl font-semibold">Internship Cv Codespace Indonesia</h1>
                                <p className="text-xl text-gray-500">Full Stack Engineering</p>
                            </div>
                            <div className="bg-black text-2xl text-white font-semibold flex justify-center items-center px-4 rounded-3xl my-auto py-2">
                                <p>2024</p>
                            </div>
                        </div>
                        <div className="py-8 flex justify-between">
                            <div className="grid gap-2">
                                <h1 className="text-2xl font-semibold">Certified Internships and Independent Studies MSIB Merdeka Campus</h1>
                                <p className="text-xl text-gray-500">
                                    Attend the Front-End Web Development Industry class at partner PT Educa Sisfomedia Indonesia
                                </p>
                            </div>
                            <div className="bg-black text-2xl text-white font-semibold flex justify-center items-center px-4 rounded-3xl my-auto py-2">
                                <p>2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default About;
