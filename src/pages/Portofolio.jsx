import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "../components/ui/accordion"
import { TbCodeCircleFilled } from "react-icons/tb";
import { useState } from "react";
import { CgLivePhoto } from "react-icons/cg";
import { FaGithub } from "react-icons/fa6";


import svr from "../assets/svr.png"
import sirqu from "../assets/sirqu.png"
import fm from "../assets/fm.png"
import cx from "../assets/cx.png"
import sm from "../assets/sm.png"
import ep from "../assets/ep.png"
import be from "../assets/be.png"

const Portofolio = () => {
    const [showAll, setShowAll] = useState(false);
    return (
        <section id="Portfolio">
            <div className="container lg:w-4/5 px-5 mx-auto py-8 ">

                <div className="h-full flex justify-between items-center my-8 gap-4">

                    <h1 className="text-[#205BEC] text-6xl font-semibold italic"><span className="text-black not-italic">let's have a  </span>look at my portfolio</h1>
                    <p className="text-2xl my-auto  font-semibold text-white bg-black p-3 rounded-3xl hidden sm:block"><span className="text-[#205BEC]">ー</span> Portfolio</p>
                </div>

                <Accordion
                    type="multiple"
                    className="w-full"
                    defaultValue={["item-1", "item-2", "item-3", "item-4", "item-5", "item-6", "item-7",]}
                >
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-xl font-bold"> Predict Tomatoes </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                            <section className="text-gray-600 body-font overflow-hidden w-full">
                                <div className="w-full">
                                    <div className="w-full  flex flex-wrap">
                                        <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={svr} />
                                        <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                            <div className="flex justify-between mb-6">
                                                <div className="flex gap-2 items-center ">
                                                    <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                    <div className="grid gap-2">
                                                        <h1 className="text-2xl font-bold">Predict Tomatoes</h1>
                                                        <p> Made at Jember State Polytechnic</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline May 2025 – June 2025</div>
                                            </div>
                                            <p className="text-lg my-4 w-full ">A system that helps consumers and farmers to predict tomato prices. Using the Support Vector Regression (SVR) method, this application analyzes previous price data to provide future price estimates.</p>
                                            <p className="text-xl my-4 w-full font-semibold ">My Role: Fullstack </p>
                                            <div className="grid gap-2">
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Slicing UI/UX designs into interactive interfaces using React.js
                                                </span>
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Building the backend using FastAPI
                                                </span>
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Connecting frontend with backend (fetch data)
                                                </span>
                                            </div>
                                            <div className="flex gap-3 w-full mt-4">
                                                <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] px-2 " href="https://predictiontomat.onrender.com/"><span className="w-8 h-8 rounded-full  text-white text-sm flex items-center justify-center"><CgLivePhoto color="#205BEC" /></span> Live Demo</a>
                                                <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] pr-2 " href="https://github.com/muhfaisaizat/SVR-tomato-price-prediction"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><FaGithub /></span>Github</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-xl font-bold">SIRQU</AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                            <section className="text-gray-600 body-font overflow-hidden w-full">
                                <div className="w-full">
                                    <div className="w-full  flex flex-wrap">
                                        <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={sirqu} />
                                        <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                            <div className="flex justify-between mb-6">
                                                <div className="flex gap-2 items-center ">
                                                    <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                    <div className="grid gap-2">
                                                        <h1 className="text-2xl font-bold">SIRQU</h1>
                                                        <p> Made at CV Codespace Indonesia</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline Oct 2024 – Dec 2024</div>
                                            </div>
                                            <p className="text-lg my-4 w-full ">SIRQU is a web-based Point of Sale (POS) application developed to support sales operations and store management, particularly for MSMEs. This application allows users to efficiently record sales transactions, manage products, and monitor financial reports.</p>
                                            <p className="text-xl my-4 w-full font-semibold ">My Role: Fullstack </p>
                                            <div className="grid gap-2">
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Slicing UI/UX designs into interactive interfaces using React.js
                                                </span>
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Building the backend using Express.js
                                                </span>
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Creating a RESTful API for integration with mobile applications
                                                </span>
                                                <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                    Connecting frontend with backend (fetch data)
                                                </span>
                                            </div>
                                            <div className="flex gap-3 w-full mt-4">
                                                {/* <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] px-2 " href="https://predictiontomat.onrender.com/"><span className="w-8 h-8 rounded-full  text-white text-sm flex items-center justify-center"><CgLivePhoto color="#205BEC" /></span> Live Demo</a> */}
                                                {/* <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] pr-2 " href="https://github.com/muhfaisaizat/SVR-tomato-price-prediction"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><FaGithub /></span>Github</a> */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </AccordionContent>
                    </AccordionItem>
                    {showAll && (
                        <>
                            <AccordionItem value="item-3">
                                <AccordionTrigger className="text-xl font-bold">File Master </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                                    <section className="text-gray-600 body-font overflow-hidden w-full">
                                        <div className="w-full">
                                            <div className="w-full  flex flex-wrap">
                                                <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={fm} />
                                                <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                                    <div className="flex justify-between mb-6">
                                                        <div className="flex gap-2 items-center ">
                                                            <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                            <div className="grid gap-2">
                                                                <h1 className="text-2xl font-bold">File Master </h1>
                                                                <p> Made at CV Codespace Indonesia</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline Nov 2024</div>
                                                    </div>
                                                    <p className="text-lg my-4 w-full ">This application was developed to help companies manage document filing and licensing processes efficiently, securely, and in an organized manner. With File Master, companies can minimize the use of physical documents and improve data accuracy and accessibility.</p>
                                                    <p className="text-xl my-4 w-full font-semibold ">My Role: Fullstack </p>
                                                    <div className="grid gap-2">
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Slicing UI/UX designs into interactive interfaces using React.js
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Building the backend using Express.js
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Connecting frontend with backend (fetch data)
                                                        </span>
                                                    </div>
                                                    <div className="flex gap-3 w-full mt-4">
                                                        {/* <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] px-2 " href="https://predictiontomat.onrender.com/"><span className="w-8 h-8 rounded-full  text-white text-sm flex items-center justify-center"><CgLivePhoto color="#205BEC" /></span> Live Demo</a> */}
                                                        <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] pr-2 " href="https://github.com/muhfaisaizat/FileMaster"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><FaGithub /></span>Github</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </section>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4">
                                <AccordionTrigger className="text-xl font-bold">CodespaceX </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                                    <section className="text-gray-600 body-font overflow-hidden w-full">
                                        <div className="w-full">
                                            <div className="w-full  flex flex-wrap">
                                                <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={cx} />
                                                <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                                    <div className="flex justify-between mb-6">
                                                        <div className="flex gap-2 items-center ">
                                                            <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                            <div className="grid gap-2">
                                                                <h1 className="text-2xl font-bold">CodespaceX </h1>
                                                                <p> Made at CV Codespace Indonesia</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline Aug 2024 – Sep 2024</div>
                                                    </div>
                                                    <p className="text-lg my-4 w-full ">A web-based project management application developed to improve collaboration and team management efficiency within a company or organization. This application allows users (admins, talent, and customers) to manage projects, set deadlines, assign responsibilities, and monitor work progress in real time.</p>
                                                    <p className="text-xl my-4 w-full font-semibold ">My Role: Fullstack </p>
                                                    <div className="grid gap-2">
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Slicing UI/UX designs into interactive interfaces using React.js
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Building RESTful APIs and backend systems using NestJS
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Connecting frontend with backend (fetch data)
                                                        </span>

                                                    </div>
                                                    
                                                </div>
                                            </div>
                                        </div>
                                    </section>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-5">
                                <AccordionTrigger className="text-xl font-bold">Shift Master </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                                    <section className="text-gray-600 body-font overflow-hidden w-full">
                                        <div className="w-full">
                                            <div className="w-full  flex flex-wrap">
                                                <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={sm} />
                                                <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                                    <div className="flex justify-between mb-6">
                                                        <div className="flex gap-2 items-center ">
                                                            <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                            <div className="grid gap-2">
                                                                <h1 className="text-2xl font-bold">Shift Master  </h1>
                                                                <p> Made at PT Educa Sisfomedia Indonesia</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline May 2024 – June 2024</div>
                                                    </div>
                                                    <p className="text-lg my-4 w-full ">A web-based application designed to help companies efficiently manage employee attendance, overtime, payroll, and leave data. This application was designed to simplify internal company administration processes and improve the accuracy of employee data recording.</p>
                                                    <p className="text-xl my-4 w-full font-semibold ">My Role: Front-End Developer </p>
                                                    <div className="grid gap-2">
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Slicing UI/UX designs into interactive interfaces using React.js
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Connecting frontend with backend (fetch data)
                                                        </span>

                                                    </div>
                                                    <div className="flex gap-3 w-full mt-4">
                                                        {/* <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] px-2 " href="https://predictiontomat.onrender.com/"><span className="w-8 h-8 rounded-full  text-white text-sm flex items-center justify-center"><CgLivePhoto color="#205BEC" /></span> Live Demo</a> */}
                                                        <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] pr-2 " href="https://github.com/muhfaisaizat/Pencatatan-Absen-Lembur-Penggajian-dan-Cuti-App-11-3"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><FaGithub /></span>Github</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </section>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-6">
                                <AccordionTrigger className="text-xl font-bold">E-Posyandu </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                                    <section className="text-gray-600 body-font overflow-hidden w-full">
                                        <div className="w-full">
                                            <div className="w-full  flex flex-wrap">
                                                <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={ep} />
                                                <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                                    <div className="flex justify-between mb-6">
                                                        <div className="flex gap-2 items-center ">
                                                            <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                            <div className="grid gap-2">
                                                                <h1 className="text-2xl font-bold">E-Posyandu </h1>
                                                                <p> Made at Jember State Polytechnic</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline Oct 2023 – Dec 2023</div>
                                                    </div>
                                                    <p className="text-lg my-4 w-full ">A web-based information system application developed to support village Posyandu activities. This application aims to facilitate Posyandu cadres in digitally and structured recording of toddlers, pregnant women, immunizations, and other routine activities.</p>
                                                    <p className="text-xl my-4 w-full font-semibold ">My Role: Project Manager, UI/UX Designer & Fullstack Developer </p>
                                                    <div className="grid gap-2">
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Leading the development team and managing the project from start to finish
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Designing a user-friendly user interface (UI/UX) tailored to the needs of Posyandu cadres
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Developing the entire system using PHP Native, from front-end to back-end
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Developing the database and system logic for managing data on toddlers, pregnant women, immunizations, and other Posyandu activities
                                                        </span>

                                                    </div>
                                                    <div className="flex gap-3 w-full mt-4">
                                                        {/* <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] px-2 " href="https://predictiontomat.onrender.com/"><span className="w-8 h-8 rounded-full  text-white text-sm flex items-center justify-center"><CgLivePhoto color="#205BEC" /></span> Live Demo</a> */}
                                                        <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] pr-2 " href="https://github.com/muhfaisaizat/E-Posyandu"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><FaGithub /></span>Github</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </section>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-7">
                                <AccordionTrigger className="text-xl font-bold">Bengkel Expert  </AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance bg-white p-6 rounded-3xl mb-6 ">
                                    <section className="text-gray-600 body-font overflow-hidden w-full">
                                        <div className="w-full">
                                            <div className="w-full  flex flex-wrap">
                                                <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded-3xl" src={be} />
                                                <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                                                    <div className="flex justify-between mb-6">
                                                        <div className="flex gap-2 items-center ">
                                                            <TbCodeCircleFilled size={40} color="#205BEC" className="hidden sm:block" />
                                                            <div className="grid gap-2">
                                                                <h1 className="text-2xl font-bold">Bengkel Expert  </h1>
                                                                <p> Made at Jember State Polytechnic</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center justify-center text-center bg-gray-200 px-3 rounded-3xl font-semibold my-auto py-2">Timeline March 2023 – June 2023</div>
                                                    </div>
                                                    <p className="text-lg my-4 w-full ">A desktop-based Point of Sale (POS) application developed specifically for custom welding workshops. It's designed to help workshop owners efficiently manage sales transactions, customer data, services offered, and financial records.</p>
                                                    <p className="text-xl my-4 w-full font-semibold ">My Role: UI/UX Designer & Fullstack </p>
                                                    <div className="grid gap-2">
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                          Designing an application interface that aligns with the workshop workflow.
                                                        </span>
                                                        <span className="inline-flex items-center py-1.5 px-3 rounded-full  font-medium border  w-fit">
                                                            Developing applications using Java for desktop platforms.
                                                        </span>
                                                        

                                                    </div>
                                                    <div className="flex gap-3 w-full mt-4">
                                                        {/* <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] px-2 " href="https://predictiontomat.onrender.com/"><span className="w-8 h-8 rounded-full  text-white text-sm flex items-center justify-center"><CgLivePhoto color="#205BEC" /></span> Live Demo</a> */}
                                                        <a className="flex-none text-[1rem] font-semibold focus:outline-hidden rounded-full focus:opacity-80 flex items-center gap-1  text-gray-500 border border-[#205BEC] pr-2 " href="https://github.com/muhfaisaizat/BengkelExpert"><span className="w-8 h-8 rounded-full bg-[#205BEC] text-white text-sm flex items-center justify-center"><FaGithub /></span>Github</a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </section>
                                </AccordionContent>
                            </AccordionItem>
                        </>
                    )}
                </Accordion>

                <div className="flex justify-center items-center w-full">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="sm:inline-flex py-2 px-3 items-center gap-x-2 text-[14px] font-medium rounded-3xl border-gray-200 bg-black text-white shadow-2xs hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none hover:cursor-pointer hover:text-black"
                    >
                        {showAll ? "Hide Portfolio" : "View All Portfolio"}
                    </button>
                </div>

            </div>
        </section>
    )
}

export default Portofolio
