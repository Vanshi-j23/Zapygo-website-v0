// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const teamMembers = [
//   { name: "Mihir Kedia", role: "Co-Founder", image: "/assets/mihir.png" },
//   { name: "Ichha Rathod", role: "Co-Founder", image: "/assets/ichha.png" },
//   { name: "Narendra Vaidya", role: "Business Finance Head", image: "/assets/narendra.png" },
// ];

// export default function AboutUs() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const navigate = useNavigate();

//   return (
//     <div style={{ width: '1440px', backgroundColor: 'white', padding: '60px 0', minHeight: '100vh' }}>
      
//       {/* Navbar */}
//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         padding: '0 60px',
//         marginBottom: '60px',
//       }}>
//         <div 
//           onClick={() => navigate('/')}
//           style={{ fontSize: '28px', fontWeight: 'bold', color: '#df1f26', fontFamily: 'sans-serif', cursor: 'pointer' }}>
//           ZAPYGO
//         </div>

//         <div style={{
//           display: 'flex',
//           border: '2px solid #df1f26',
//           borderRadius: '60px',
//           overflow: 'hidden',
//         }}>
//           {[
//             { label: 'HOME', path: '/' },
//             { label: 'WHY ZAPYGO', path: '/' },
//             { label: 'ABOUT US', path: '/about' },
//             { label: 'CONTACT US', path: '/' },
//           ].map((item) => (
//             <p key={item.label}
//               onClick={() => navigate(item.path)}
//               style={{
//                 color: item.label === 'ABOUT US' ? 'white' : 'black',
//                 backgroundColor: item.label === 'ABOUT US' ? '#df1f26' : 'transparent',
//                 fontSize: '16px',
//                 fontFamily: 'Source Sans Pro, sans-serif',
//                 margin: '0',
//                 padding: '12px 30px',
//                 cursor: 'pointer',
//                 transition: 'background 0.2s, color 0.2s',
//                 whiteSpace: 'nowrap',
//               }}
//               onMouseEnter={e => {
//                 if (item.label !== 'ABOUT US') {
//                   e.currentTarget.style.backgroundColor = '#df1f26';
//                   e.currentTarget.style.color = 'white';
//                 }
//               }}
//               onMouseLeave={e => {
//                 if (item.label !== 'ABOUT US') {
//                   e.currentTarget.style.backgroundColor = 'transparent';
//                   e.currentTarget.style.color = 'black';
//                 }
//               }}
//             >
//               {item.label}
//             </p>
//           ))}
//         </div>
//       </div>

//       {/* Title */}
//       <div style={{ textAlign: 'center', marginBottom: '20px' }}>
//         <h2 style={{
//           fontSize: '64px',
//           fontFamily: 'sans-serif',
//           fontWeight: 900,
//           display: 'inline',
//           backgroundColor: '#df1f26',
//           color: 'black',
//           padding: '0 8px',
//           lineHeight: '1.2',
//         }}>
//           Meet Our Team
//         </h2>
//       </div>

//       <p style={{
//         textAlign: 'center',
//         fontSize: '18px',
//         color: '#111',
//         marginBottom: '50px',
//         fontFamily: 'sans-serif',
//       }}>
//         The talented individuals driving ZapyGo's innovation and<br />
//         success in revolutionizing Fuel Tech.
//       </p>

//       {/* Cards */}
//       <div style={{
//         display: 'flex',
//         justifyContent: 'center',
//         gap: '30px',
//         padding: '0 60px',
//         alignItems: 'flex-end',
//       }}>
//         {teamMembers.map((member, index) => {
//           const isActive = index === activeIndex;
//           return (
//             <motion.div
//               key={member.name}
//               onClick={() => setActiveIndex(index)}
//               animate={{
//                 width: isActive ? 500 : 380,
//                 height: isActive ? 520 : 460,
//               }}
//               transition={{ duration: 0.5, ease: 'easeInOut' }}
//               style={{
//                 position: 'relative',
//                 borderRadius: '24px',
//                 overflow: 'hidden',
//                 cursor: 'pointer',
//                 flexShrink: 0,
//               }}
//             >
//               <img
//                 src={member.image}
//                 alt={member.name}
//                 style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//               />
//               <div style={{
//                 position: 'absolute',
//                 bottom: 0, left: 0, right: 0,
//                 height: '40%',
//                 background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
//               }} />
//               <AnimatePresence>
//                 {isActive && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 20 }}
//                     transition={{ duration: 0.3 }}
//                     style={{ position: 'absolute', bottom: '24px', left: '24px' }}
//                   >
//                     <p style={{ color: 'white', fontSize: '28px', fontWeight: 'bold', fontFamily: 'sans-serif', margin: 0 }}>
//                       {member.name}
//                     </p>
//                     <p style={{ color: 'white', fontSize: '18px', fontFamily: 'sans-serif', margin: 0, fontWeight: 600 }}>
//                       {member.role}
//                     </p>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }


// import { motion } from 'framer-motion';
// // import { Navbar } from '../Navbar';

// import svgPaths from "../../../imports/AboutUs/svg-1m1r4zn6ar";
// import imgImg2 from "../../../imports/AboutUs/21f89f33-e426-4434-aa33-d866cb58e697.png";
// import imgImg1 from "../../../imports/AboutUs/906b83a0-fab1-4790-b468-c81f5c03ed9e.png";
// import imgImg4 from "../../../imports/AboutUs/e79f07ad-744a-430f-9b02-32da76a36078.png";

// export default function AboutUsPage({ className }: { className?: string }) {
//   return (
//     <div className={className || "bg-white h-[937px] overflow-clip relative w-[1440px]"} data-name="About Us">
//       <div className="absolute contents left-[calc(25%+107px)] top-[162px]">
//         <motion.div 
//           className="absolute h-0 left-[calc(33.33%+22px)] top-[221px] w-[436px]"
//           initial={{ width: 0 }}
//           animate={{ width: 436 }}
//           transition={{ duration: 0.8, delay: 0.3 }}
//         >
//           <div className="absolute inset-[-24px_0]">
//             <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 436 48">
//               <path d="M0 24C360.9 24 436 24 436 24" id="Vector 1" stroke="var(--stroke-0, #DF1F26)" strokeWidth="48" />
//             </svg>
//           </div>
//         </motion.div>
//         <motion.p 
//           className="-translate-x-1/2 absolute font-['Space_Grotesk:Regular',sans-serif] font-normal h-[77px] leading-[normal] left-[calc(33.33%+240.5px)] text-[60px] text-black text-center top-[162px] w-[445px]"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           Meet Our Team
//         </motion.p>
//         <motion.p 
//           className="-translate-x-1/2 absolute font-['Roboto:Regular',sans-serif] font-normal h-[82px] leading-[normal] left-[calc(25%+365px)] text-[20px] text-black text-center top-[273px] w-[516px]" 
//           style={{ fontVariationSettings: "'wdth' 100" }}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//         >
//           {`The talented individuals driving ZapyGo's innovation and success in revolutionizing Fuel Tech.`}
//         </motion.p>
//       </div>
      
//       {/* Team Member Card 2 - Center */}
//       <motion.div 
//         className="absolute h-[460px] left-[calc(41.67%+20px)] rounded-[49px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[355px] w-[349px]" 
//         data-name="Img2"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.5 }}
//         whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
//       >
//         <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[49px]">
//           <img alt="" className="absolute h-full left-[-5.51%] max-w-none top-[0.03%] w-[105.43%]" src={imgImg2} />
//         </div>
//         <div className="flex flex-row items-end size-full">
//           <div className="content-stretch flex items-end pl-[52px] pr-[370px] pt-[356px] size-full" />
//         </div>
//       </motion.div>
      
//       {/* Team Member Card 1 - Left (Mihir Kedia) */}
//       <motion.div 
//         className="absolute content-stretch flex h-[460px] items-end left-[29px] pl-[51px] pr-[371px] pt-[356px] rounded-[49px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[355px] w-[496px]" 
//         data-name="Img1"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.3 }}
//         whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
//       >
//         <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[49px]">
//           <motion.img 
//             alt="" 
//             className="absolute h-[150.38%] left-[0.02%] max-w-none top-[-6.68%] w-full" 
//             src={imgImg1}
//             whileHover={{ scale: 1.1 }}
//             transition={{ duration: 0.4 }}
//           />
//         </div>
//         <div className="font-['Roboto:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[0px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
//           <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[normal] mb-0 text-[40px] text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
//             Mihir Kedia
//           </p>
//           <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[normal] mb-0 text-[30px] text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
//             Co-Founder
//           </p>
//           <p className="leading-[normal] text-[20px]">&nbsp;</p>
//         </div>
//       </motion.div>
      
//       {/* Team Member Card 3 - Right */}
//       <motion.div 
//         className="absolute content-stretch flex h-[460px] items-start left-[calc(75%-16px)] pb-[33px] pl-[50px] pr-[200px] pt-[323px] rounded-[49px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[355px] w-[349px]" 
//         data-name="Img4"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.7 }}
//         whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
//       >
//         <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[49px]">
//           <motion.img 
//             alt="" 
//             className="absolute h-[113.8%] left-0 max-w-none top-[-6.9%] w-full" 
//             src={imgImg4}
//             whileHover={{ scale: 1.1 }}
//             transition={{ duration: 0.4 }}
//           />
//         </div>
//       </motion.div>
      
//       {/* Navbar and Logo */}
//       <Navbar variant="dark" />
//     </div>
//   );
// }


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// // import { Link, useNavigate, useLocation } from "react-router-dom";
// import { Navbar } from "./Navbar";
// import svgPaths from "../../imports/Desktop1/svg-4rvbqokhn1";
// import imgImg1 from "../../imports/AboutUs/906b83a0-fab1-4790-b468-c81f5c03ed9e.png";
// import imgImg2 from "../../imports/AboutUs/21f89f33-e426-4434-aa33-d866cb58e697.png";
// import imgImg4 from "../../imports/AboutUs/e79f07ad-744a-430f-9b02-32da76a36078.png";

// const teamMembers = [
//   { name: "Mihir Kedia", role: "Co-Founder", image: imgImg1 },
//   { name: "Ichha Rathod", role: "Co-Founder", image: imgImg2 },
//   { name: "Narendra Vaidya", role: "Business Finance Head", image: imgImg4 },
// ];



// // function ZapygoFinalLogo1() {
// //   return (
// //     <div className="absolute inset-[3.72%_83.55%_83.98%_2.99%]" data-name="Zapygo_Final_logo (1) 3">
// //       <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 193.879 99.1315">
// //         <g id="Zapygo_Final_logo (1) 3">
// //           <path d={svgPaths.p2f09fa00} fill="var(--fill-0, #212221)" id="Vector" />
// //           <path d={svgPaths.p1ae300} fill="var(--fill-0, #212221)" id="Vector_2" />
// //           <path d={svgPaths.p1b700580} fill="var(--fill-0, #212221)" id="Vector_3" />
// //           <path d={svgPaths.p356cf980} fill="var(--fill-0, #212221)" id="Vector_4" />
// //           <path d={svgPaths.pc8d300} fill="var(--fill-0, #212221)" id="Vector_5" />
// //           <path d={svgPaths.pd7f080} fill="var(--fill-0, #212221)" id="Vector_6" />
// //           <path d={svgPaths.p12ab72f0} fill="var(--fill-0, #212221)" id="Vector_7" />
// //           <path d={svgPaths.p1d129480} fill="var(--fill-0, #212221)" id="Vector_8" />
// //           <path d={svgPaths.p283e2d80} fill="var(--fill-0, #212221)" id="Vector_9" />
// //           <path d={svgPaths.p162b2f00} fill="var(--fill-0, #212221)" id="Vector_10" />
// //           <path d={svgPaths.p37d77400} fill="var(--fill-0, #DF1F26)" id="Vector_11" />
// //         </g>
// //       </svg>
// //     </div>
// //   );
// // }
// export default function AboutUs() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const isLight = false;
//   return (
//     <div style={{ width: '1440px', backgroundColor: 'white', paddingBottom: '80px', minHeight: '100vh', position: 'relative' }}>
//         {/* <div style={{ width: '1440px', backgroundColor: 'white', paddingBottom: '80px', minHeight: '100vh', position: 'relative' }}> */}

//       <Navbar variant="dark" />

//       {/* Navbar */}




//       {/* <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         padding: '30px 60px',
//       }}> */}



//         {/* Logo */}
//         {/* Logo */}



        
// {/* <div onClick={() => navigate('/')} style={{ cursor: 'pointer', width: '200px', height: '100px', position: 'relative', flexShrink: 0 }}>
//   <svg style={{ width: '100%', height: '100%' }} fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 193.879 99.1315">
//     <g id="Zapygo_Final_logo (1) 3">
//       <path d={svgPaths.p2f09fa00} fill="#212221" />
//       <path d={svgPaths.p1ae300} fill="#212221" />
//       <path d={svgPaths.p1b700580} fill="#212221" />
//       <path d={svgPaths.p356cf980} fill="#212221" />
//       <path d={svgPaths.pc8d300} fill="#212221" />
//       <path d={svgPaths.pd7f080} fill="#212221" />
//       <path d={svgPaths.p12ab72f0} fill="#212221" />
//       <path d={svgPaths.p1d129480} fill="#212221" />
//       <path d={svgPaths.p283e2d80} fill="#212221" />
//       <path d={svgPaths.p162b2f00} fill="#212221" />
//       <path d={svgPaths.p37d77400} fill="#DF1F26" />
//     </g>
//   </svg>
// </div> */}





//         {/* Nav links */}
//         {/* <div style={{
//           display: 'flex',
//           border: '2px solid #df1f26',
//           borderRadius: '60px',
//           overflow: 'hidden',
//         }}>
//           {[
//             { label: 'HOME', path: '/' },
//             { label: 'WHY ZAPYGO', path: '/' },
//             { label: 'ABOUT US', path: '/about' },
//             { label: 'CONTACT US', path: '/' },
//           ].map((item) => (
//             <p
//               key={item.label}
//               onClick={() => navigate(item.path)}
//               style={{
//                 color: item.label === 'ABOUT US' ? 'white' : 'black',
//                 backgroundColor: item.label === 'ABOUT US' ? '#df1f26' : 'transparent',
//                 fontSize: '16px',
//                 fontFamily: 'Source Sans Pro, sans-serif',
//                 margin: '0',
//                 padding: '12px 28px',
//                 cursor: 'pointer',
//                 transition: 'background 0.2s, color 0.2s',
//                 whiteSpace: 'nowrap',
//               }}
//               onMouseEnter={e => {
//                 if (item.label !== 'ABOUT US') {
//                   e.currentTarget.style.backgroundColor = '#df1f26';
//                   e.currentTarget.style.color = 'white';
//                 }
//               }}
//               onMouseLeave={e => {
//                 if (item.label !== 'ABOUT US') {
//                   e.currentTarget.style.backgroundColor = 'transparent';
//                   e.currentTarget.style.color = 'black';
//                 }
//               }}
//             >
//               {item.label}
//             </p>
//           ))}
//         </div>
//       </div> */}

//       {/* Title */}
//       <motion.div
//         style={{ textAlign: 'center', marginTop: '120px', marginBottom: '16px', position: 'relative', display: 'inline-block', width: '100%' }}
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <span style={{ position: 'relative', display: 'inline-block' }}>
//           {/* Red highlight behind text */}
//           <motion.span
//             style={{
//               position: 'absolute',
//               bottom: '8px',
//               left: 0,
//               height: '40px',
//               backgroundColor: '#df1f26',
//               zIndex: 0,
//               borderRadius: '2px',
//             }}
//             initial={{ width: 0 }}
//             animate={{ width: '100%' }}
//             transition={{ duration: 0.8, delay: 0.3 }}
//           />
//           <span style={{
//             position: 'relative',
//             zIndex: 1,
//             fontSize: '64px',
//             fontFamily: 'Space Grotesk, sans-serif',
//             fontWeight: 700,
//             color: 'black',
//           }}>
//             Meet Our Team
//           </span>
//         </span>
//       </motion.div>

//       {/* Subtitle */}
//       <motion.p
//         style={{ textAlign: 'center', fontSize: '20px', color: '#111', marginBottom: '60px', fontFamily: 'Roboto, sans-serif' }}
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         The talented individuals driving ZapyGo's innovation and<br />
//         success in revolutionizing Fuel Tech.
//       </motion.p>

//       {/* Cards */}
//       <div style={{
//         display: 'flex',
//         justifyContent: 'center',
//         gap: '30px',
//         padding: '0 60px',
//         alignItems: 'flex-end',
//       }}>
//         {teamMembers.map((member, index) => {
//           const isActive = index === activeIndex;
//           return (
//             <motion.div
//               key={member.name}
//               onClick={() => setActiveIndex(index)}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{
//                 opacity: 1,
//                 y: 0,
//                 width: isActive ? 500 : 370,
//                 height: isActive ? 520 : 450,
//               }}
//               transition={{ duration: 0.5, ease: 'easeInOut' }}
//               style={{
//                 position: 'relative',
//                 borderRadius: '40px',
//                 overflow: 'hidden',
//                 cursor: 'pointer',
//                 flexShrink: 0,
//                 boxShadow: isActive
//                   ? '0px 8px 24px rgba(0,0,0,0.3)'
//                   : '0px 4px 4px rgba(0,0,0,0.25)',
//               }}
//             >
//               <img
//                 src={member.image}
//                 alt={member.name}
//                 style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//               />

//               {/* Gradient overlay */}
//               <div style={{
//                 position: 'absolute',
//                 bottom: 0, left: 0, right: 0,
//                 height: '50%',
//                 background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)',
//               }} />

//               {/* Name and role */}
//               <AnimatePresence>
//                 {isActive && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 20 }}
//                     transition={{ duration: 0.3 }}
//                     style={{ position: 'absolute', bottom: '28px', left: '28px' }}
//                   >
//                     <p style={{
//                       color: 'white',
//                       fontSize: '32px',
//                       fontWeight: 'bold',
//                       fontFamily: 'Roboto, sans-serif',
//                       margin: 0,
//                     }}>
//                       {member.name}
//                     </p>
//                     <p style={{
//                       color: 'white',
//                       fontSize: '20px',
//                       fontFamily: 'Roboto, sans-serif',
//                       margin: 0,
//                       fontWeight: 600,
//                     }}>
//                       {member.role}
//                     </p>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import imgImg1 from "../../imports/AboutUs/906b83a0-fab1-4790-b468-c81f5c03ed9e.png";
import imgImg2 from "../../imports/AboutUs/21f89f33-e426-4434-aa33-d866cb58e697.png";
import imgImg4 from "../../imports/AboutUs/e79f07ad-744a-430f-9b02-32da76a36078.png";
import newspaperImg from "../../imports/AboutUs/OurVision.png";

const teamMembers = [
  { name: "Mihir Kedia", role: "Co-Founder", image: imgImg1 },
  { name: "Ichha Rathod", role: "Co-Founder", image: imgImg2 },
  { name: "Narendra Vaidya", role: "Business Finance Head", image: imgImg4 },
];

export default function AboutUs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    
    <div style={{ 
      width: '1440px', 
      backgroundColor: 'white', 
      minHeight: '100vh', 
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }}>

      <Navbar variant="dark" />

      {/* Title */}
      <motion.div
        style={{ 
          textAlign: 'center', 
          marginTop: '10px', 
          marginBottom: '16px', 
          position: 'relative', 
          display: 'inline-block', 
          width: '100%' 
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span style={{ position: 'relative', display: 'inline-block' }}>
          <motion.span
            style={{
              position: 'absolute',
              bottom: '8px',
              left: 0,
              height: '40px',
              backgroundColor: '#df1f26',
              zIndex: 0,
              borderRadius: '2px',
            }}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <span style={{
            position: 'relative',
            zIndex: 1,
            fontSize: '64px',
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            color: 'black',
          }}>
            Meet Our Team
          </span>
        </span>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        style={{ 
          textAlign: 'center', 
          fontSize: '20px', 
          color: '#111', 
          marginBottom: '60px', 
          fontFamily: 'Roboto, sans-serif' 
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        The talented individuals driving ZapyGo's innovation and<br />
        success in revolutionizing Fuel Tech.
      </motion.p>

      {/* Cards */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        padding: '0 60px',
        alignItems: 'flex-end',
      }}>
        {teamMembers.map((member, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.div
              key={member.name}
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 50 }}
              animate={{
                opacity: 1,
                y: 0,
                width: isActive ? 500 : 370,
                height: isActive ? 520 : 450,
              }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{
                position: 'relative',
                borderRadius: '40px',
                overflow: 'hidden',
                cursor: 'pointer',
                flexShrink: 0,
                boxShadow: isActive
                  ? '0px 8px 24px rgba(0,0,0,0.3)'
                  : '0px 4px 4px rgba(0,0,0,0.25)',
              }}
            >
              <img
                src={member.image}
                alt={member.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />

              <div style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                height: '50%',
                background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)',
              }} />

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    style={{ position: 'absolute', bottom: '28px', left: '28px' }}
                  >
                    <p style={{ color: 'white', fontSize: '32px', fontWeight: 'bold', fontFamily: 'Roboto, sans-serif', margin: 0 }}>
                      {member.name}
                    </p>
                    <p style={{ color: 'white', fontSize: '20px', fontFamily: 'Roboto, sans-serif', margin: 0, fontWeight: 600 }}>
                      {member.role}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>


        {/* Our Vision Section */}
<motion.section
  style={{
    backgroundColor: '#0d1117',
    width: '100%',
    padding: '100px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '80px',
  }}
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  {/* Section Title */}
  <motion.h2
    style={{
      color: 'white',
      fontSize: '36px',
      fontWeight: 700,
      fontFamily: 'Space Grotesk, sans-serif',
      marginBottom: '48px',
      textAlign: 'center',
    }}
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    Our Vision
  </motion.h2>

  {/* Newspaper Card */}
  <motion.div
    style={{
      width: '860px',
      backgroundColor: '#f5f0e8',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    }}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.2 }}
  >
    <img
      src={newspaperImg}
      alt="The Times of India - ZapyGo Vision"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
      }}
    />
  </motion.div>
</motion.section>



      <Footer /> 
    </div>
  );
}