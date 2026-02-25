import { React, useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from "motion/react"
import { NavbarMenu } from "../store/data.js"

const ResponsiveMenu = ({open}) => {

  return (
    <AnimatePresence mode="wait">
     {
       open && (
         <motion.div 
           initial={{ opacity: 0, y: 100 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: 100 }}
          className="absolute top-20 left-0 w-full h-screen z-20"
         >
          <div  className="text-xl font-semibold uppercase bg-primary text-white py-10 m-6 rounded-3xl">
            <ul className="flex flex-col justify-center items-center">
              {
                NavbarMenu.map((item) => {
                  return (
                    <li key={item.id}
                     className="hover:bg-gray-400 px-2 py-6 w-full"
                    >
                      <a 
                       href={item.link}
                       className="px-3 font-semibold"
                    >
                    { item.title }
                    </a>
                    </li>
                  );
                })}
            </ul>
          </div>
         </motion.div>
       )
     }
    </AnimatePresence>
  )
}

export default ResponsiveMenu;
