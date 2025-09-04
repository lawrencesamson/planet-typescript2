import React, { useState } from "react";
import moon from "../assets/public/mon.png";
import mars from "../assets/public/mars.png";
import Europa from "../assets/public/Europa.png";
import Titan from "../assets/public/titan.png";
import backgroundImage from "../assets/public/destination.jpg";
import { useSpring, animated } from "@react-spring/web";

type Planet = {
   name: string;
   image: string;
   description: string;
   distance: string;
   travelTime: string;
};

const Destination: React.FC = () => {
   const [activePlanet, setActivePlanet] = useState<string>("Moon");

   const planets: Planet[] = [
      {
         name: "Moon",
         image: moon,
         description:
            "See our planet as you've never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you're there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
         distance: "384,400 km",
         travelTime: "3 days",
      },
      {
         name: "Mars",
         image: mars,
         description:
            "Don’t forget to pack your hiking boots. You'll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
         distance: "225 mil. km",
         travelTime: "9 months",
      },
      {
         name: "Europa",
         image: Europa,
         description:
            "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, and hockey. Or just a relax in the sun.",
         distance: "628 mil. km",
         travelTime: "3 years",
      },
      {
         name: "Titan",
         image: Titan,
         description:
            "The only moon known to have a dense atmosphere other than Earth, Titan is a prime spot for a science trip. You can also explore the surface of Saturn's largest moon while wearing a helmet.",
         distance: "1.6 bil. km",
         travelTime: "7 years",
      },
   ];

   const currentPlanet = planets.find((planet) => planet.name === activePlanet)!;

   const contentProps = useSpring({
      from: { opacity: 0, transform: "translateY(20px)" },
      to: { opacity: 1, transform: "translateY(0px)" },
      reset: true,
      key: activePlanet,
   });

   return (
      <div
         style={{
            backgroundImage: `url(${backgroundImage})`,
         }}
         className="w-full h-screen bg-cover bg-center text-white overflow-hidden flex justify-center items-center"
      >
         <div className="w-full md:w-[90%] h-[90%] min-h-max p-10 md:p-10 py-20 flex flex-col">
            <h1 className="uppercase text-center md:text-left text-xl tracking-[4.725px] mt-24 md:mt-0 lg:mt-24">
               <span className="font-bold opacity-25 mr-4">01</span> Pick your
               destination
            </h1>

            <div className="flex flex-col lg:flex-row items-center justify-center mt-10 space-y-10 lg:space-y-0 lg:space-x-20">
               {/* Planet Image */}
               <animated.div
                  style={contentProps}
                  className="w-[170px] h-[170px] md:w-[300px] md:h-[300px] lg:w-[400px] lg:h-[400px] rounded-full"
               >
                  <img
                     src={currentPlanet.image}
                     alt={currentPlanet.name}
                     className="w-full h-full object-contain"
                  />
               </animated.div>

               {/* Planet Info */}
               <animated.div
                  style={contentProps}
                  className="w-full lg:w-1/2 text-center lg:text-left"
               >
                  {/* Tabs */}
                  <div className="flex justify-center lg:justify-start space-x-6 uppercase tracking-[2.362px] text-sm md:text-base">
                     {planets.map((planet) => (
                        <button
                           key={planet.name}
                           onClick={() => setActivePlanet(planet.name)}
                           className={`relative pb-2 transition-colors duration-300 ${activePlanet === planet.name
                              ? "text-white after:w-full after:bg-white"
                              : "text-[#D0D6F9] after:w-0 after:bg-gray-400"
                              } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all hover:text-white hover:after:w-full hover:after:bg-white`}
                        >
                           {planet.name}
                        </button>
                     ))}
                  </div>

                  {/* Name + Description */}
                  <h2 className="text-6xl md:text-8xl mt-5 uppercase">
                     {currentPlanet.name}
                  </h2>
                  <p className="mt-5 text-[#D0D6F9] text-base md:text-lg lg:pr-10">
                     {currentPlanet.description}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-[#383B4B] my-8"></div>

                  {/* Distance + Travel Time */}
                  <div className="flex flex-col md:flex-row justify-center lg:justify-start space-y-6 md:space-y-0 md:space-x-12">
                     <div className="flex-1">
                        <h4 className="uppercase text-[#D0D6F9] text-sm tracking-[2.362px]">
                           Avg. Distance
                        </h4>
                        <p className="uppercase text-3xl mt-1">
                           {currentPlanet.distance}
                        </p>
                     </div>
                     <div className="flex-1">
                        <h4 className="uppercase text-[#D0D6F9] text-sm tracking-[2.362px]">
                           Est. Travel Time
                        </h4>
                        <p className="uppercase text-3xl mt-1">
                           {currentPlanet.travelTime}
                        </p>
                     </div>
                  </div>
               </animated.div>
            </div>
         </div>
      </div>
   );
};

export default Destination;
