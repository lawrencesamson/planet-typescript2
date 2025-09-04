import React, { useState } from 'react';
import backgroundImage from "../assets/public/technology.jpg";
import rocket from "../assets/public/rocket.png";
import rocket2 from "../assets/public/rocket2.jpg";
import rocket3 from "../assets/public/rocket3.png";
import { useSpring, animated, type SpringValues } from '@react-spring/web';

interface TechnologyItem {
   name: string;
   description: string;
   image: string;
}

const Technology: React.FC = () => {
   const [activeIndex, setActiveIndex] = useState<number>(0);

   const technologyItems: TechnologyItem[] = [
      {
         name: 'Launch Vehicle',
         description:
            "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to transport a payload from Earth's surface to space, usually to an orbit or a trajectory.",
         image: rocket,
      },
      {
         name: 'Spaceport',
         description:
            "A spaceport or cosmodrome is a site for launching or landing spacecraft, similar to a seaport for ships or an airport for aircraft.",
         image: rocket2,
      },
      {
         name: 'Space Capsule',
         description:
            "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to re-enter Earth's atmosphere without wings.",
         image: rocket3,
      },
   ];

   const currentTech: TechnologyItem = technologyItems[activeIndex];

   // ✅ Type-safe animations
   const contentProps: SpringValues<{ opacity: number; transform: string }> =
      useSpring({
         from: { opacity: 0, transform: 'translateY(20px)' },
         to: { opacity: 1, transform: 'translateY(0px)' },
         reset: true,
      });

   const imageProps: SpringValues<{ opacity: number; transform: string }> =
      useSpring({
         from: { opacity: 0, transform: 'scale(0.8)' },
         to: { opacity: 1, transform: 'scale(1)' },
         reset: true,
      });

   return (
      <div
         style={{ backgroundImage: `url(${backgroundImage})` }}
         className="w-full h-screen bg-cover bg-center text-white overflow-hidden flex justify-center items-center"
      >
         <div className="w-full md:w-[95%] h-[90%] min-h-max p-10 md:p-10 flex flex-col">
            <h1 className="uppercase text-center md:text-left text-xl tracking-[4.725px] mt-24 md:mt-0 lg:mt-24">
               <span className="font-bold opacity-25 mr-4">03</span> Space launch 101
            </h1>

            <div className="w-full h-[90%] flex flex-col-reverse lg:flex-row items-center justify-center mt-10 space-y-10 lg:space-y-10 lg:space-x-20">
               {/* Animated text section */}
               <animated.div
                  style={contentProps}
                  className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left gap-[15px]"
               >
                  {/* Buttons */}
                  <div className="flex space-x-4 lg:flex-col lg:space-x-0 lg:space-y-4">
                     {technologyItems.map((_, index) => (
                        <button
                           key={index}
                           onClick={() => setActiveIndex(index)}
                           className={`w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-400 transition-all duration-300 flex items-center justify-center ${activeIndex === index
                              ? 'bg-white text-black'
                              : 'bg-transparent text-white'
                              }`}
                        >
                           {index + 1}
                        </button>
                     ))}
                  </div>

                  {/* Title + subtitle */}
                  <div className="mb-8">
                     <h2 className="uppercase text-lg text-gray-400 tracking-[2.362px]">
                        The terminology ...
                     </h2>
                     <h3 className="uppercase text-4xl mt-2">{currentTech.name}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-[#D0D6F9] text-base md:text-lg lg:pr-10">
                     {currentTech.description}
                  </p>
               </animated.div>

               {/* Animated image section */}
               <animated.div
                  style={imageProps}
                  className="w-full lg:w-1/2 flex justify-center lg:justify-end"
               >
                  <div className="w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-lg overflow-hidden">
                     <img
                        src={currentTech.image}
                        alt={currentTech.name}
                        className="w-full h-full object-cover"
                     />
                  </div>
               </animated.div>
            </div>
         </div>
      </div>
   );
};

export default Technology;
