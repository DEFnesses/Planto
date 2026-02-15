import React from "react";

import logo from "../assets/logo.svg";
import seach from "../assets/search.svg";
import bag from "../assets/bag.svg";
import menu from "../assets/menu.svg";

const Header = () => {
    return (
        <div className="flex justify-between items-center w-full">
            <div className="flex items-center">
                <img
                    className="w-[48px] h-[48px] mr-[13px]"
                    src={logo}
                    alt=""
                />
                <h2 className="text-[28px] font-bold opacity-75">Planto.</h2>
            </div>
            <div>
                <ul className="flex gap-x-[56px] text-[24px] opacity-75">
                    <li>
                        <a href="">Home</a>
                    </li>
                    <li>
                        <a href="">Plants Type</a>
                    </li>
                    <li>
                        <a href="">More</a>
                    </li>
                    <li>
                        <a href="">Contact</a>
                    </li>
                </ul>
            </div>
            <div className="flex gap-x-[59px]">
                <a href="">
                    <img src={seach} alt="" />
                </a>
                <a href="">
                    <img src={bag} alt="" />
                </a>
                <a href="">
                    <img src={menu} alt="" />
                </a>
            </div>
        </div>
    );
};

export default Header;
