import React from "react";

import plant1 from "../assets/plant1.png";
import plant2 from "../assets/plant2.png";
import plant3 from "../assets/plant3.png";
import portrait from "../assets/pt1.png";
import bag from "../assets/bag.svg";
import play from "../assets/play.svg"

const Main = () => {
    return (
        <div className="pt-[200px] mb-[125px]">
            <div className="flex justify-between flex-wrap">
                <div className="w-[890px]">
                    <h1 className="ml-[-10px] mb-[-20px] text-[118px] font-semibold text-white/75">
                        Breath Natureal
                    </h1>
                    <p className="mb-[20px] text-[23px] text-white/75">
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Provident maxime, alias beatae cupiditate eius,
                        porro a praesentium ut iste voluptatum id voluptatem
                        facilis, quaerat corrupti veniam perferendis ex incidunt
                        nihil.
                    </p>
                    <div className="text-white/75">
                        <button className="w-[217px] h-[64px] mr-[35px] text-[28px] border-2 border-white/75 rounded-[12px]">
                            Explore
                        </button>
                        <button className="mr-[16px] p-4 border-2 rounded-full">
                            <img className="pl-[5px]" src={play} alt="" />
                        </button>
                        <span className="text-[20px]">Live Demo...</span>
                    </div>
                </div>
                <div className="flex items-end w-[512px] h-[644px] bg-white/5 border rounded-[77px]">
                    <img
                        className="absolute top-40 w-[460px]"
                        src={plant1}
                        alt=""
                    />
                    <div className="pl-[72px]">
                        <p className="mb-[20px] text-[23px]">
                            Trendy House Plant
                        </p>
                        <h4 className="mb-[20px] text-[38px]">
                            Calathea plant
                        </h4>
                        <button className="w-[217px] h-[64px] mb-[84px] mr-[35px] text-[28px] border-2 border-white rounded-[12px]">
                            Buy Now
                        </button>
                    </div>
                </div>
                <div className="w-[410px] p-[40px] mb-[68px] bg-white/5 border rounded-[45px]">
                    <div className="flex mb-[22px]">
                        <img className="mr-[28px]" src={portrait} alt="" />
                        <div>
                            <p>Alena Patel</p>
                            <span className="inline-block w-[105px] h-[15px] bg-[url(./assets/stars1.svg)]"></span>
                        </div>
                    </div>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Tempore distinctio amet nemo magnam eius...
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center">
                <h3 className="mb-[110px] text-[55px] font-semibold">
                    Our Trendy plants
                </h3>
                <div className="flex w-full mb-[136px] bg-white/5 border rounded-[151px]">
                    <img
                        className="absolute top-308 left-30 w-[600 px]"
                        src={plant2}
                        alt=""
                    />
                    <div className="flex flex-col gap-y-[24px] py-[125px] pl-[854px] pr-[40px]">
                        <h6 className="text-[38px] font-semibold">
                            For Small Decs Ai Plat
                        </h6>
                        <p className="text-[20px] font-semibold">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Ab sunt laudantium vel hic itaque error iure
                            provident.
                        </p>
                        <p className="text-[38px] font-semibold">Rs. 599/-</p>
                        <div className="flex">
                            <button className="w-[217px] h-[64px] mr-[35px] text-[28px] border-2 border-white/75 rounded-[12px]">
                                Explore
                            </button>
                            <button className="p-3 border-2 border-white/75 rounded-[12px]">
                                <img
                                    className="w-[36px]"
                                    src={bag}
                                    alt=""
                                />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex w-full bg-white/5 border rounded-[151px]">
                    <img
                        className="absolute top-500 left-220 w-[600 px]"
                        src={plant3}
                        alt=""
                    />
                    <div className="flex flex-col w-[750px] gap-y-[24px] py-[125px] pl-[125px] pr-[40px]">
                        <h6 className="text-[38px] font-semibold">
                            For Fresh Decs Ai Plat
                        </h6>
                        <p className="text-[20px] font-semibold">
                            Lorem ipsum dolor sit amet consectetur adipisicing
                            elit. Ab sunt laudantium vel hic itaque error iure
                            provident.
                        </p>
                        <p className="text-[38px] font-semibold">Rs. 579/-</p>
                        <div className="flex">
                            <button className="w-[217px] h-[64px] mr-[35px] text-[28px] border-2 border-white/75 rounded-[12px]">
                                Explore
                            </button>
                            <button className="p-3 border-2 border-white/75 rounded-[12px]">
                                <img
                                    className="w-[36px]"
                                    src={bag}
                                    alt=""
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Main;
