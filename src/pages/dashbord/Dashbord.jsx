import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import circle from "../../assets/img-odam.jpg"
import { IoHome } from "react-icons/io5";
import { GiKnightBanner } from "react-icons/gi";
import { FaGraduationCap } from "react-icons/fa6";
import { RiMoneyDollarBoxFill } from "react-icons/ri";
import { HiOutlineLogout } from "react-icons/hi";
import { FaArrowAltCircleRight } from "react-icons/fa";

const Dashboard = ({ setSigned }) => {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className={`
    min-h-screen bg-[#F2EAE1] p-4 transition-all duration-300
      ${isOpen ? "w-64" : "w-0 overflow-hidden"}
    `}>
      
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold border-l-4 border-[#F8D442] pl-2">
          CRUD OPERATIONS
        </h3>
        <img src={circle} alt="logo" className="w-24 mx-auto mt-4 rounded-4xl" />
      </div>

      <ul className="flex flex-col gap-3">
        <Link to="/">
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FEAF00] hover:text-white transition">
            <IoHome className="text-xl" />
            <span>Home</span>
          </li>
        </Link>

        <Link to="course">
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FEAF00] hover:text-white transition">
            <GiKnightBanner className="text-xl" />
            <span>Course</span>
          </li>
        </Link>

        <Link to="students">
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FEAF00] hover:text-white transition">
            <FaGraduationCap className="text-xl" />
            <span>Students</span>
          </li>
        </Link>

        <Link to="payment">
          <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#FEAF00] hover:text-white transition">
            <RiMoneyDollarBoxFill className="text-xl" />
            <span>Payment</span>
          </li>
        </Link>
      </ul>

      <div className="absolute bottom-6 w-full flex justify-center">
      <Link to="/">
        <button 
          onClick={ () => setSigned(false)} 
          className="flex items-center gap-2 text-red-500 hover:text-red-700 transition" >
          <span>Logout</span>
          <HiOutlineLogout className="text-xl" />
        </button>
      </Link>
      </div>

    </div>
  )
}

export default Dashboard
