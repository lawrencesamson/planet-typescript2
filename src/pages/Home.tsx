import React from 'react';
import backgroundImage from '../assets/public/home_background.jpg';
import { useSpring, animated } from '@react-spring/web';

const Home = () => {
   const homeProps = useSpring({
      from: { opacity: 0 },
      to: { opacity: 1 },
      config: { duration: 1500 },
   });

   const headingProps = useSpring({
      from: { transform: 'translateX(-100%)' },
      to: { transform: 'translateX(0%)' },
      config: { tension: 120, friction: 14 },
      delay: 500,
   });

   const exploreProps = useSpring({
      from: { transform: 'scale(0)' },
      to: { transform: 'scale(1)' },
      config: { tension: 120, friction: 14 },
      delay: 2000
   })
   return (
      <animated.div
         style={{
            ...homeProps, backgroundImage: `url(${backgroundImage})`
         }}
         className='relative w-full h-screen bg-cover bg-center text-white  p-20 md:p-30 overflow-hidden'
      >
         <div className='absolute inset-0 bg-black opacity-30'></div>
         <div className="relative flex flex-col md:flex-row items-center justify-center md:justify-between h-full gap-30 md:gap-0">
            <div className="flex flex-col items-start w-full  md:w-1/2 mt-16 md:mt-0">
               <animated.h2 style={headingProps} className="text-xl md:text-2xl tracking-[4px] uppercase mb-4 font-[500]">
                  SO, YOU WANT TO TRAVEL TO
               </animated.h2>
               <animated.h1 style={headingProps} className="text-7xl md:text-[150px] font-[400] mb-6">
                  SPACE
               </animated.h1>
               <p className="text-sm md:text-lg max-w-lg font-['Barlow_Condensed'] text-gray-300">
                  Let’s face it: if you want to go to space, you might as well genuinely go
                  to outer space and not hover kind of on the edge of it. Well sit back,
                  and relax because we’ll give you a truly out of this world experience!
               </p>
            </div>
            <div className="flex justify-center items-start md:center -mt-10 md:mt-0">
               <animated.button
                  style={exploreProps}
                  className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-white text-gray-800 text-2xl md:text-3xl font-bold uppercase tracking-wide hover:shadow-[0_0_0_40px_rgba(255,255,255,0.1)] transition-shadow duration-300"
               >
                  EXPLORE
               </animated.button>
            </div>
         </div>
      </animated.div>
   );
};

export default Home;