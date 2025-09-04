import React, { useState } from "react";
import logo from "../assets/public/Logo.png";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import type { NavLinkProps } from "react-router-dom";


type NavItem = {
   name: string;
   path: string;
};

const Header: React.FC = () => {
   const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

   const toggleSidebar = () => {
      setIsSidebarOpen(!isSidebarOpen);
   };

   const navItems: NavItem[] = [
      { name: "HOME", path: "/" },
      { name: "DESTINATION", path: "/destination" },
      { name: "CREW", path: "/crew" },
      { name: "TECHNOLOGY", path: "/technology" },
   ];

   const getLinkClass: NavLinkProps["className"] = ({ isActive }) =>
      `flex items-center text-sm tracking-widest uppercase transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-0 after:h-1 after:bg-white after:transition-all hover:after:w-full ${isActive ? "after:w-full" : ""
      }`;

   return (
      <header className="fixed top-0 w-full h-[15%] text-white backdrop-blur-sm flex justify-between items-center z-50">
         <div className="flex items-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden ml-10 md:ml-15 border border-white/20">
               <img src={logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
         </div>

         <nav className="hidden md:flex items-center space-x-12 h-full pr-12">
            {navItems.map((item, index) => (
               <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  className={getLinkClass}
               >
                  <span className="font-bold mr-2">{`0${index}`}</span>
                  {item.name}
               </NavLink>
            ))}
         </nav>

         <div className="md:hidden">
            {!isSidebarOpen && (
               <button
                  onClick={toggleSidebar}
                  className="text-white focus:outline-none"
               >
                  <HiMenuAlt3 className="h-8 w-8 mr-10" />
               </button>
            )}
         </div>

         {isSidebarOpen && (
            <div className="fixed top-0 right-0 w-[65%] h-screen bg-black/85 backdrop-blur-[300px] flex flex-col items-start pt-20 px-10 transition-transform duration-300 ease-in-out z-40 ">
               <button
                  onClick={toggleSidebar}
                  className="absolute top-12 right-0 text-white focus:outline-none"
               >
                  <HiX className="h-8 w-8 mr-10" />
               </button>
               <nav className="flex flex-col space-y-8 w-full">
                  {navItems.map((item, index) => (
                     <NavLink
                        key={item.name}
                        to={item.path}
                        end={item.path === "/"}
                        className={getLinkClass}
                     >
                        <span className="font-bold mr-2">{`0${index}`}</span>
                        {item.name}
                     </NavLink>
                  ))}
               </nav>
            </div>
         )}
      </header>
   );
};

export default Header;
