import React, { useState } from "react";
import backgroundImage from "../assets/public/crew.jpg";
import douglas from "../assets/public/douglas.png";
import mark from "../assets/public/mark.png";
import victor from "../assets/public/victor.png";
import anousheh from "../assets/public/ansari.png";
import { useSpring, animated } from "@react-spring/web";

// Define type for a crew member
type CrewMember = {
   role: string;
   name: string;
   bio: string;
   image: string;
};

const Crew: React.FC = () => {
   const [activeIndex, setActiveIndex] = useState<number>(0);

   const crewMembers: CrewMember[] = [
      {
         role: "Commander",
         name: "Douglas Hurley",
         bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
         image: douglas,
      },
      {
         role: "Mission Specialist",
         name: "Mark Shuttleworth",
         bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Ubuntu operating system. Shuttleworth became the first South African in space as a space tourist.",
         image: mark,
      },
      {
         role: "Pilot",
         name: "Victor Glover",
         bio: "Victor J. Glover is an American astronaut and pilot in the U.S. Navy. He was selected by NASA in 2013 and is a veteran of the U.S. Navy. He is the first African American to fly to space.",
         image: victor,
      },
      {
         role: "Flight Engineer",
         name: "Anousheh Ansari",
         bio: "Anousheh Ansari is an Iranian-American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, and the first Iranian to fly to space.",
         image: anousheh,
      },
   ];

   const currentCrew = crewMembers[activeIndex];

   const contentProps = useSpring({
      from: { opacity: 0, transform: "translateY(20px)" },
      to: { opacity: 1, transform: "translateY(0px)" },
      reset: true,
      key: activeIndex,
   });

   const imageProps = useSpring({
      from: { opacity: 0, transform: "scale(0.8)" },
      to: { opacity: 1, transform: "scale(1)" },
      reset: true,
      key: activeIndex,
   });

   return (
      <div
         style={{
            backgroundImage: `url(${backgroundImage})`,
         }}
         className="w-full h-screen bg-cover bg-center text-white overflow-hidden flex justify-center items-center"
      >
         <div className="w-full md:w-[90%] h-[90%] min-h-max p-10 md:p-10 flex flex-col">
            <h1 className="uppercase text-center md:text-left text-xl tracking-[4.725px] mt-24 md:mt-0 lg:mt-24">
               <span className="font-bold opacity-25 mr-4">02</span> Meet your crew
            </h1>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-center mt-10 space-y-10 lg:space-y-0 lg:space-x-0">
               {/* Crew Image */}
               <animated.div
                  style={imageProps}
                  className="w-full lg:w-1/2 flex justify-center lg:justify-end"
               >
                  <div className="w-[200px] h-[200px] md:w-[600px] md:h-[400px] rounded-lg">
                     <img
                        src={currentCrew.image}
                        alt={currentCrew.name}
                        className="w-full h-full object-contain"
                     />
                  </div>
               </animated.div>

               {/* Crew Info */}
               <animated.div
                  style={contentProps}
                  className="w-full lg:w-1/2 text-center lg:text-left"
               >
                  <div className="mb-8">
                     <h2 className="uppercase text-lg text-gray-400">
                        {currentCrew.role}
                     </h2>
                     <h3 className="uppercase text-4xl mt-2">{currentCrew.name}</h3>
                  </div>
                  <p className="text-[#D0D6F9] text-base md:text-lg lg:pr-10">
                     {currentCrew.bio}
                  </p>
                  <div className="flex justify-center lg:justify-start space-x-4 my-10">
                     {crewMembers.map((_, index) => (
                        <button
                           key={index}
                           onClick={() => setActiveIndex(index)}
                           className={`w-3 h-3 rounded-full transition-all duration-300 ${activeIndex === index ? "bg-white" : "bg-gray-400"
                              }`}
                        />
                     ))}
                  </div>
               </animated.div>
            </div>
         </div>
      </div>
   );
};

export default Crew;
