import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
function Orders() {
  const [Orders, setOrders] = useState([]);
  const [editId, setEditId] = useState(null);
  const [midOpen, setMidOpen] = useState(false);
  const [updateAddress, setUpdateAddress] = useState('');
  const [updateContact, setUpdateContact] = useState('');
  const [showEditForm, setShowEditForm] = useState(false);
  useEffect(() => {
    axios('http://localhost:5000/order')
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));

  }, []);

 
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

  const handleCancelOrder = (orderId) => {
    console.log('Order canceled ID:', orderId);
    axios.delete(`http://localhost:5000/order/${orderId}`)
      .then(res => {
        setOrders(Orders.filter(order => order._id !== orderId));
        alert(res.data.message);
      })
      .catch(err => console.log(err));
  }

  const handleUpdate = async (orderId) => {
    try {
      const res = await axios.put(`http://localhost:5000/order/${orderId}`, {
        address: updateAddress,
        contact_no: updateContact
      })

      setOrders(
        Orders.map((order) =>
          order._id === orderId ? { ...order, address: updateAddress, contact_no: updateContact } : order
        )
      );
      setEditId(null);
      setUpdateAddress("");
      setUpdateContact(null);
      setShowEditForm(false);
      alert(res.data.message);
    } catch (err) {
      console.log("Error updating address:", err);
    }
  }

  return (
    <>
      <h1 className="text-center my-4">Your Orders</h1>
      <div className=" flex flex-col ml-6 md:ml-30 lg:ml-40 p-6 md:w-[70%] h-auto justify-center items-center">

        {Orders.length === 0 ? <p className="text-center">No orders yet</p> : Orders.map((order) => (
          <div key={order._id} className="flex flex-row lg:items-start justify-between w-full my-2 p-4 border border-gray-300 rounded-lg">
            <img src={order.image} alt="any" className="md:h-[200px] md:w-[145px] h-[185px] w-[100px]" />
            <div className="ml-5 flex flex-col gap-2 items-start flex-1">
              <h1 className="!text-base md:!text-xl">{order.name}</h1>
              <p className="!text-base lg:!text-xl lg:!font-semibold">${order.price}</p>
              <p className="flex !text-base  lg:!text-xl lg:!font-semibold">Size: {order.size}</p>
              <p className="flex !text-base  lg:!text-xl lg:!font-semibold">Qty: {order.qty}</p>
              <p className="flex !font-light text-gray-500 !text-xs md:!text-sm">Date: {new Date(order.date).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}</p>
              <div className="flex flex-row gap-4">
                <button onClick={() => handleCancelOrder(order._id)} className="p-2 !bg-[#323334] text-white cursor-pointer">Cancle</button>

                {editId === order._id ? (showEditForm && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white p-6 rounded-lg shadow-lg w-max flex flex-col"> Edit Details <br />
                    <input type="text" value={updateAddress} onChange={(e) => setUpdateAddress(e.target.value)} placeholder="Enter new address" className="border p-1 my-4" />
                    <input type="tel" value={updateContact} onChange={(e) => setUpdateContact(e.target.value)} placeholder="Enter new contact" className="border p-1 mb-4" />
                    <div className="flex flex-row gap-4">
                      <button className="bg-black text-white px-2  py-1 ml-2 rounded" onClick={() => { setShowEditForm(false); setEditId(null); }} >Cancel</button>
                      <button
                        onClick={() => handleUpdate(order._id)}
                        className="bg-green-500 text-white px-2 py-1 ml-2 rounded"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>) :
                  (<div className="relative group inline-block">
                    <img alt="edit" className="h-[30px] cursor-pointer" src="/edit-icons.png" onClick={() => { setEditId(order._id); setShowEditForm(true) }} />
                    <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2
                   bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 
                   group-hover:opacity-100 transition-opacity duration-200 w-max">
                      Edit details
                    </span>
                  </div>)
                }
              </div>
            </div>
          </div>
        ))}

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

export default Orders;