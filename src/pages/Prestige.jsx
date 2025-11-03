import React, { useState, useRef } from 'react'
import { Link } from "react-router-dom"
import axios from 'axios';

export default function Prestige({ name, price, image, art }) {
    const [open, setOpen] = useState(false);
    const [midOpen, setMidOpen] = useState(false);
    const [size, setSize] = useState("");
    const handleClick = () => {
        setOpen(!open);
    }
    const handleMidClick = () => {
        setMidOpen(!midOpen);
    }
    const scrolRef2 = useRef(null);
    const [activeIndex2, setActiveIndex2] = useState(0);
    const handleScroll2 = () => {
        const container = scrolRef2.current;
        const scrollLeft = container.scrollLeft;
        const itemWidth = container.firstChild.offsetWidth + 16;
        const index = Math.round(scrollLeft / itemWidth);
        setActiveIndex2(index);
    }
    const addToShoppingBag = async () => {
        if (!size) {
            alert("Please select a size before adding to the shopping bag.");
            return;
        }
        try {
            const existingItems = await axios.get("http://localhost:5000/wishlist");
            const isDuplicate = existingItems.data.some(item =>
                item.name === name &&
                item.art === art
            );

            if (isDuplicate) {
                alert("This item is already in your shopping bag!");
                return;
            }
        } catch (error) {
            console.error("Error checking for duplicate items:", error);
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/wishlist", {
                name: name,
                price: price,
                image: image,
                size: size,
                art: art
            });
            alert("Item added to shopping bag!");
        }
        catch (error) {
            console.error("Error adding item to shopping bag:", error);
        }
    }

    return (
        <>
            <div className="grid lg:grid-cols-3 gap-3 grid-cols-2 p-12">
                <img
                    className="curlon sm:h-[340px] sm:w-[90%] md:w-[416px] md:h-[400px] lg:h-[572px]"
                    src={image}
                    alt="bed"
                />
                <img
                    className="curlon sm:h-[340px] sm:w-[90%] md:w-[416px] md:h-[400px] lg:h-[572px]"
                    src="/cooker.jpg"
                    alt="bed"
                />
                <div className="flex flex-col items-start w-max">
                    <h1 className="mb-3 lg:!font-medium name">{name}</h1>
                    <h2 className="!text-[24px] !font-medium mb-3 price">${price}</h2>
                    <p className="!text-lg !font-light mb-3">Gray / Dark</p>
                    <img
                        src={image}
                        className="item-img h-[72px] w-[53px] object-contain mb-6"
                        alt="Small"
                    />
                    <p className="text-sm text-gray-600 mb-4 ">
                        <img src="/Vector (8).png" className="w-[15px] h-5 inline-block" alt="location" />{" "}
                        Not available in stores
                    </p>
                    <div className="w-full xl:w-[416px]">
                        <div onClick={handleClick} className="border border-gray-400 flex flex-row items-center justify-between px-3 py-2 cursor-pointer">
                            <span className="w-full text-nowrap" id="size">
                                {size || "Select size"}
                            </span>
                            <img
                                src="/Vector 10.png"
                                className="h-[6px] w-[12px] mr-2"
                                alt="Dropdown arrow"
                            />
                        </div>
                        <div className={`${open ? "flex" : "hidden"} flex-col bg-[white] border-1 border-[#f4e7e7] text-[#323334] px-4 py-2`}>
                            <div onClick={() => setOpen(!open)} className="cursor-pointer flex justify-end">✕</div>
                            <select
                                className="cursor-pointer focus:outline-none bg-transparent overflow-hidden"
                                size="5"
                                onChange={(e) => {
                                    setSize(e.target.value);
                                    setOpen(false);
                                }}
                                value={size}
                            >
                                <option
                                    className="cursor-pointer hover:bg-gray-200 p-1 rounded-md bg-white"
                                    value=""
                                >
                                    Select Size
                                </option>
                                <option
                                    className="cursor-pointer hover:bg-gray-200 p-1 rounded-md bg-white"
                                    value="1 ltr"
                                >
                                    1 ltr
                                </option>
                                <option
                                    className="cursor-pointer hover:bg-gray-200 p-1 rounded-md bg-white"
                                    value="3 ltr"
                                >
                                    3 ltr
                                </option>
                                <option
                                    className="cursor-pointer hover:bg-gray-200 p-1 rounded-md bg-white"
                                    value="5 ltr"
                                >
                                    5 ltr
                                </option>
                                <option
                                    className="cursor-pointer hover:bg-gray-200 p-1 rounded-md bg-white"
                                    value="7 ltr"
                                >
                                    7 ltr
                                </option>
                            </select>
                        </div>
                    </div>
                    <button
                        className="!w-full text-nowrap mt-4 bg-[#323334] text-white cursor-pointer "
                        onClick={addToShoppingBag}
                    >
                        ADD TO SHOPPING BAG
                    </button>
                </div>
            </div>
            <img
                className="bedsheet w-[87%] h-[290px] sm:w-[94%] lg:w-[848px] md:h-[450px] lg:h-[586px] lg:ml-12 ml-5 mt-6"
                src="/cooker.jpg"
                alt="bed"
            />
            <div className="bg-gray-300 w-[87%] sm:w-[94%] lg:w-[848px] ml-5 lg:ml-12 mt-6 p-6 sm:p-10">
                <h1 className="text-lg font-semibold mb-2">{name}</h1>
                <p className="text-sm mb-2 !font-light">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur et
                    quisquam iusto, eum dolores est recusandae beatae quaerat? Molestiae
                    beatae similique vero et voluptas nobis doloribus sed perferendis
                    consequatur veritatis.
                </p>
                <p className="text-sm mb-1">Composition- steel 100%</p>
                <p className="text-sm article">Art No. - {art}</p>
            </div>
            <h1 className="mt-12 ml-6 md:ml-12">Also like</h1>
            <div className="overflow-x-auto hidden md:flex md:flex-row md:justify-center md:items-center md:mx-5 gap-4 mb-12">
                <div className={`${midOpen ? "hidden" : "flex"} flex-row justify-center items-center mt-[24px] mx-5 gap-4`}>
                    <img
                        src="/left_arrow.png"
                        className="w-[45px] h-[32px] cursor-pointer hover:scale-[1.20]"
                        onClick={handleMidClick}
                        alt='arrow'
                    />
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 75.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px] xl:w-[306px] xl:h-[365px]"
                            alt='any'
                        />
                        <div className="h-[70px] lg:h-[90px] flex flex-col justify-between lg:gap-3 mt-3">
                            <Link to="/Handm" className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Flannel duvet cover set
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 70.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px] xl:w-[306px] xl:h-[365px]"
                            alt='any'
                        />
                        <div className="h-[70px] lg:h-[90px] flex flex-col justify-between lg:gap-3 mt-3">
                            <Link to="/Handm" className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Ribbed-wool throw
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 67.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px] xl:w-[306px] xl:h-[365px]"
                            alt='any'
                        />
                        <div className="h-[70px] lg:h-[90px] flex flex-col justify-between lg:gap-0 mt-3">
                            <Link to="/Handm" className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Washed linen pillowcase
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 76.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px] xl:w-[306px] xl:h-[365px]"
                            alt='any'
                        />
                        <div className="h-[70px] lg:h-[90px] flex flex-col justify-between lg:gap-3 mt-3">
                            <Link to='/Handm' className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Fitted cotton sheet
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <img
                        src="/right_arrow.png"
                        className="w-[45px] h-[32px] cursor-pointer hover:scale-[1.2]"
                        onClick={handleMidClick}
                        alt='arrow'
                    />
                </div>
                <div className={`${midOpen ? "flex" : "hidden"} flex-row justify-center items-center mt-[24px] mx-5 gap-4`}>
                    <img
                        src="/left_arrow.png"
                        className="w-[45px] h-[32px] cursor-pointer hover:scale-[1.20]"
                        onClick={handleMidClick}
                        alt='arrow'
                    />
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 11.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px]  xl:w-[306px] xl:h-[365px]"
                            alt='any'
                        />
                        <div className="h-[70px] flex flex-col justify-between lg:justify-center lg:gap-3 mt-3">
                            <Link to='/Jute' className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Round Jute Placement
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 12.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px]  xl:w-[306px] xl:h-[365px]"
                            alt='any'
                        />
                        <div className="h-[70px] flex flex-col justify-between lg:justify-center lg:gap-3 mt-3">
                            <Link to='/Basket' className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Metal Wire Basket
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Rectangle 8.png"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px]  xl:w-[306px] xl:h-[365px]"
                            alt="any"
                        />
                        <div className="h-[70px] flex flex-col justify-between lg:justify-center lg:gap-3 mt-3">
                            <Link to='/Plates' className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Ceramic Plates
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <div className="flex flex-col mb-4">
                        <img
                            src="/Bamboo_box.webp"
                            className="md:w-[240px] md:h-[174px] lg:h-[247px]  xl:w-[306px] xl:h-[365px]"
                            alt='box'
                        />
                        <div className="h-[70px] flex flex-col justify-between lg:justify-center lg:gap-3 mt-3">
                            <Link to="/Box" className="!font-bold !text-sm lg:!text-lg hover:scale-[1.05]">
                                Bamboo Box
                            </Link>
                            <p className="!font-bold !text-lg lg:!text-[24px]">30$</p>
                        </div>
                    </div>
                    <img
                        src="/right_arrow.png"
                        className="w-[45px] h-[32px] cursor-pointer hover:scale-[1.2]"
                        onClick={handleMidClick}
                        alt='arrow'
                    />
                </div>
            </div>

            <div
                onScroll={handleScroll2}
                ref={scrolRef2}
                id="scroll"
                className="h-70 w-full grid grid-rows-1 grid-flow-col gap-4 mt-6 pr-6 pl-6 overflow-x-auto overflow-y-hidden  md:hidden"
            >
                <div className="elem flex flex-col h-[260px] w-[188px] relative">
                    <img src="/tray.jpg" className="h-[260px] w-[188px]" alt='tray' />
                    <div className="h-18 w-full p-2.5 bg-[#b7b79a60] absolute bottom-0">
                        <Link to="/Tray" className="!font-bold !text-[#00000085] inline-block hover:scale-[1.05] transition-transform duration-300">
                            Tray
                        </Link>
                        <h1 className="!text-[#00000085]">30$</h1>
                    </div>
                </div>
                <div className="elem flex flex-col h-[260px] w-[188px] relative">
                    <img src="/image 3.png" className="h-[260px] w-[188px]" alt='im' />
                    <div className="absolute bottom-0 w-full h-18 p-2.5  bg-[#b7b79a60]">
                        <Link to='/Chair' className="!font-bold !text-[#00000085] inline-block hover:scale-[1.05] transition-transform duration-300">
                            Vintage Chair
                        </Link>
                        <h1 className="!text-[#00000085]">30$</h1>
                    </div>
                </div>
                <div className="elem flex flex-col h-[260px] w-[188px] relative">
                    <img src="/Rectangle 75.png" className="h-[260px] w-[188px] " alt='any' />
                    <div className="absolute bottom-0 w-full h-18 p-2.5 bg-[#b7b79a60]">
                        <Link to='/Handm' className="!font-bold !text-[#00000085] inline-block hover:scale-[1.05] transition-transform duration-300">
                            Duvet Cover Set
                        </Link>
                        <h1 className="!text-[#00000085]">30$</h1>
                    </div>
                </div>
                <div className="elem flex flex-col h-[260px] w-[188px] relative">
                    <img src="/curlbed.jpg" className="h-[260px] w-[188px]" alt='bed' />
                    <div className="absolute bottom-0 w-full h-18 p-2.5 bg-[#b7b79a60]">
                        <Link to='/Curlon' className="!font-bold !text-[#00000085] inline-block hover:scale-[1.05] transition-transform duration-300">
                            Curlon Bed
                        </Link>
                        <h1 className="!text-[#00000085]">30$</h1>
                    </div>
                </div>
            </div>
            <div className="justify-center my-4 h-2 flex md:hidden">
                {[...Array(4)].map((_, i) => (
                    <span
                        key={i}
                        className={` h-1.5 w-1.5 ${i === activeIndex2 ? "bg-black" : "bg-gray-400"} border-black rounded-full mr-1`}
                    />
                ))}
            </div>

        </>

    )
}
