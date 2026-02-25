import { React, useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { NavbarMenu } from "/src/store/data.js"
import { FaApple } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";
import { MdMenu } from "react-icons/md";
import { FaDumbbell } from "react-icons/fa6";
import ResponsiveMenu from "/src/components/ResponsiveMenu.jsx"
import MobileSearch from "/src/components/MobileSearch.jsx"

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef(null);


  useEffect(() => {
    const clickOutHandler = (e) => {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", clickOutHandler);
    return () => document.removeEventListener("mousedown", clickOutHandler);
  }, []);


  return (
    <>
    <nav>
     <div className="container flex justify-between items-center py-3">
       {/*Logo section*/ } 
       <div className="text-3xl flex items-center gap-2 font-bold py-3">
        <FaDumbbell />
        <Link to="/">Coder</Link>
         <Link to="/" className="text-secondary">Gym</Link>
       </div>
       {/*Menu section*/ } 
        <div className="hidden md:block">
          <ul className="flex items-center gap-6 text-gray-600">
            {
              NavbarMenu.map((item) => {
                return (
                  <li key={item.id}>
                    <Link 
                     to={item.link}
                     className="inline-block px-3 hover:text-primary font-semibold"
                  >
                  { item.title }
                  </Link>
                  </li>
                );
              })}
          </ul>
        </div>
       {/*Icons section*/ } 
       <div 
        className="flex items-center gap-4"
        ref={inputRef}
       >

        <button 
         onClick={() => setSearchOpen(!searchOpen)}
         className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-200"
        >
           <CiSearch className="text-2xl fill-gray-500"/>
        </button>
       
        {searchOpen && (
          <input 
           type="text" 
           placeholder="Search..." 
           className="border border-gray-500 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-300 ease-in-out"
          />
        )}


        <button className="text-2xl hover:bg-primary hover:text-white hover:fill-white rounded-full p-2 duration-200">
           <PiShoppingCartThin className="fill-gray-500"/>
        </button>
        <button 
        className="hover:bg-primary hover:text-white text-primary font-semibold border-2 rounded-md border-primary px-6 py-2 duration-200 hidden md:block"
        >
         Login
        </button>
       </div>
       {/*Mobile hamburger Menu section*/ } 
       <div 
        className="md:hidden"
        onClick={() => setOpen(!open)}
       >
        <MdMenu className="text-4xl fill-gray-400 cursor-pointer" />
       </div>
     </div>
    </nav>
       {/*Mobile bar section*/ } 
        < ResponsiveMenu open={open} />
       {/*Mobile Search section*/ } 
        <MobileSearch
         open={searchOpen}
         onClose={() => setSearchOpen(false)}
        />
    </>
  )
}

export default NavBar;
