import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Navbar} from "./Navbar";
import svgPaths from "../../imports/Desktop1/svg-4rvbqokhn1";
import imgChatGptImageMar292026025946PmRemovebgPreview1 from "../../assets/truck.png";
import imgFrame2 from "../../assets/step1.png";
import imgFrame3 from "../../assets/step2.png";
import imgFrame4 from "../../assets/step3.png";
import imgFrame5 from "../../assets/step4.png";
import imgFrame1321317458 from "../../assets/hero.png";
import imgCard1 from "../../assets/card1Img.png";
import imgCard2 from "../../assets/card2Img.png";
import imgCard3 from "../../assets/card3Img.png";
import imgCard4 from "../../assets/card4Img.png";
import imgCard5 from "../../assets/card5Img.png";
import imgCard6 from "../../assets/card6Img.png";

function Frame() {
  return (
    <div className="absolute left-[1108px] size-[40px] top-[260px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Frame" opacity="0.6">
          <path d={svgPaths.p3798d800} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-[461px] size-[18px] top-[165px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p22e98100} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2" />
          <path d="M2.25 5.25L9 9.75L15.75 5.25" id="Vector_2" stroke="var(--stroke-0, black)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-[461px] size-[18px] top-[207px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p31cbe300} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute left-[461px] size-[18px] top-[122px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p16ae5100} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="2" />
          <path d={svgPaths.p7d2c00} id="Vector_2" stroke="var(--stroke-0, black)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ZapygoFinalLogo() {
  return (
    <div className="absolute inset-[2.58%_81.94%_67.05%_5.14%] overflow-clip" data-name="Zapygo_Final_logo (1) 3">
      <div className="absolute inset-[30.35%_61.38%_42.77%_25.23%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9085 25.2238">
          <path d={svgPaths.p27c2f500} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[30.11%_61.24%_42.53%_25.01%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.5779 25.6677">
          <path d={svgPaths.p10670580} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[30.35%_46.36%_42.77%_40.02%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.3376 25.2238">
          <path d={svgPaths.p3ff5300} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[30.11%_46.22%_42.53%_39.85%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.9097 25.6677">
          <path d={svgPaths.p357baa00} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[30.35%_32.91%_42.77%_54.62%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.1861 25.2229">
          <path d={svgPaths.p24b13700} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[30.11%_32.65%_42.53%_54.46%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9737 25.6686">
          <path d={svgPaths.p3b8a5280} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[29.89%_22.24%_42.31%_64.35%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.945 26.0882">
          <path d={svgPaths.pca32e30} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[29.65%_22.08%_42.07%_64.22%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.4924 26.5329">
          <path d={svgPaths.p1e479780} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[29.88%_8.18%_42.31%_77.56%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.5282 26.0881">
          <path d={svgPaths.p4dacb00} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[29.65%_8.05%_42.07%_77.42%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.0222 26.5312">
          <path d={svgPaths.p39b4ee00} fill="var(--fill-0, #212221)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[29.65%_10.91%_29.65%_6.9%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 152.873 38.1884">
          <path d={svgPaths.p1f3b93c0} fill="var(--fill-0, #DF1F26)" id="Vector" />
        </svg>
      </div>
      <p className="absolute bottom-[-170.21%] font-['Source_Sans_Pro:Regular',sans-serif] leading-[normal] left-[3.23%] not-italic right-[-150%] text-[18px] text-black text-right top-full">Enterprise fuel operations. Tracked, complproof.</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[15.54%_75.15%_20.68%_9.47%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.1424 21.047">
        <g id="Group">
          <path d={svgPaths.p27714080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p38f09000} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[15.54%_75.15%_20.68%_9.47%]" data-name="Group">
      <Group2 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[45%_9.51%_11.46%_31.42%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.7041 14.3658">
        <g id="Group">
          <path d={svgPaths.p1dff1100} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p230df00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p21f57800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p18bcb900} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p3a6e9f00} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p2a8f5fc0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p3874f380} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.pabdf200} fill="var(--fill-0, white)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[16.39%_10.22%_66.15%_32.35%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67.7687 5.76185">
        <g id="Group">
          <path d={svgPaths.p85d4580} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p4b75400} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p11b28000} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p2dd3cd00} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p8b258c0} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p3ad7ef00} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p21def200} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p153de700} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p1804fb00} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p15835000} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p848090} fill="var(--fill-0, white)" id="Vector_11" />
          <path d={svgPaths.p2f13c180} fill="var(--fill-0, white)" id="Vector_12" />
          <path d={svgPaths.p23ea1400} fill="var(--fill-0, white)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[16.39%_10.22%_66.15%_32.35%]" data-name="Group">
      <Group5 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 118 33">
        <path d={svgPaths.p1836380} fill="var(--fill-0, #A6A6A6)" id="Vector" />
      </svg>
      <div className="absolute inset-[2.22%_0.72%_2.26%_0.66%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 116.376 31.5216">
          <path d={svgPaths.p2336a280} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <Group1 />
      <Group3 />
      <Group4 />
    </div>
  );
}

function DownloadOnTheAppStoreBadge() {
  return (
    <div className="absolute h-[33px] left-[1090px] overflow-clip top-[134px] w-[118px]" data-name="Download_on_the_App_Store_Badge 1">
      <Group />
    </div>
  );
}

function GooglePlayStoreBadgeEn() {
  return (
    <div className="absolute h-[33px] left-[1216px] top-[135px] w-[118px]" data-name="Google_Play_Store_badge_EN 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 118 33">
        <g clipPath="url(#clip0_1_475)" id="Google_Play_Store_badge_EN 1">
          <path d={svgPaths.p3db03e00} fill="var(--fill-0, #100F0D)" id="path11" />
          <path d={svgPaths.p38be000} fill="var(--fill-0, #A2A2A1)" id="path13" />
          <path d={svgPaths.p6a97700} fill="var(--fill-0, white)" id="path35" />
          <path d={svgPaths.p17a6800} fill="var(--fill-0, #EB3131)" id="path37" />
          <path d={svgPaths.p3913ca80} fill="var(--fill-0, #F6B60B)" id="path39" />
          <path d={svgPaths.p28474f00} fill="var(--fill-0, #5778C5)" id="path41" />
          <path d={svgPaths.p836eb00} fill="var(--fill-0, #3BAD49)" id="path43" />
          <path d={svgPaths.p10fa2800} fill="var(--fill-0, white)" id="path33" stroke="var(--stroke-0, white)" strokeMiterlimit="10" strokeWidth="0.26666" />
        </g>
        <defs>
          <clipPath id="clip0_1_475">
            <rect fill="white" height="33" width="118" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute left-[1286px] size-[40px] top-[260px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Frame" opacity="0.6">
          <path d={svgPaths.p3c975900} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-[1163px] size-[40px] top-[260px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Frame" opacity="0.6">
          <path d={svgPaths.p2d55f100} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute left-[1226px] size-[40px] top-[260px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Frame" opacity="0.6">
          <path d={svgPaths.p38ff1d80} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute h-[309px] left-0 top-[4957px] w-[1440px]" style={{ top: '6200px' }} data-name="Footer">
      <div className="absolute bg-white inset-[-57.28%_0_73.6%_0] overflow-clip" data-name="Truck Path animation">
        <div className="absolute h-0 left-0 top-[175px] w-[1440.009px]">
          <div className="absolute inset-[-5px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1440.01 5">
              <line id="Line 1" stroke="var(--stroke-0, black)" strokeWidth="5" x2="1440.01" y1="2.5" y2="2.5" />
            </svg>
          </div>
        </div>
        <motion.div 
          className="absolute h-[204px] left-[-268px] top-[18px] w-[306px]" 
          data-name="ChatGPT_Image_Mar_29__2026__02_59_46_PM-removebg-preview 1"
          animate={{ x: [0, 1800] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageMar292026025946PmRemovebgPreview1} />
        </motion.div>
      </div>
      <div className="absolute bg-[#f5e9e9] h-[309px] left-0 top-0 w-[1440px]" />
      <Frame />
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <ZapygoFinalLogo />
      <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[24px] leading-[normal] left-[89px] not-italic text-[12px] text-black top-[82px] w-[243px]">Enterprise Fuel Operations. Tracked, compliant and theft-proof.</p>
      <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[27px] leading-[normal] left-[1090px] not-italic text-[12px] text-black top-[80px] w-[243px]">Download now to order diesel at your doorstep. We are here to make the procurement of diesel a smooth and smarter process.</p>
      <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[27px] leading-[normal] left-[461px] not-italic text-[12px] text-black top-[80px] w-[243px]">If you have any questions or need help, feel free to contact with our team.</p>
      <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[15px] leading-[normal] left-[489px] not-italic text-[12px] text-black top-[204px] w-[86px]">+91 8800908227</p>
      <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[30px] leading-[normal] left-[489px] not-italic text-[12px] text-black top-[119px] w-[254px]">Om Chambers, 648/A, 4th Floor, Binnamangala 1st Stage, Indiranagar, Bangalore – 560038</p>
      <p className="absolute font-['Source_Sans_Pro:Regular',sans-serif] h-[16px] leading-[normal] left-[489px] not-italic text-[12px] text-black top-[166px] w-[101px]">team@zapygo.com</p>
      <div className="absolute font-['Source_Sans_Pro:SemiBold',sans-serif] h-[20px] leading-[0] left-[1090px] not-italic text-[16px] text-black top-[54px] w-[136px]">
        <p className="leading-[normal] mb-0">Download Our App</p>
        <p className="leading-[normal]">&nbsp;</p>
      </div>
      <p className="absolute font-['Source_Sans_Pro:SemiBold',sans-serif] h-[20px] leading-[normal] left-[461px] not-italic text-[16px] text-black top-[54px] w-[136px]">Quick Contact</p>
      <DownloadOnTheAppStoreBadge />
      <GooglePlayStoreBadgeEn /> 
      <p className="absolute font-['Source_Sans_Pro:ExtraLight',sans-serif] h-[15px] leading-[normal] left-[359px] not-italic text-[12px] text-black top-[270px] w-[160px]">©2026 Zapygo, All rights reserved</p>
      <p className="absolute font-['Source_Sans_Pro:Light',sans-serif] h-[15px] leading-[normal] left-[232px] not-italic text-[12px] text-black top-[270px] w-[112px]">Terms and Conditions</p>
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <div className="absolute h-0 left-[20px] top-[255px] w-[1399px]">
        <div className="absolute inset-[-1px_-0.57%_-8px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1407 9">
            <g filter="url(#filter0_d_1_435)" id="Line 2" opacity="0.5">
              <line stroke="var(--stroke-0, black)" x2="1399" y1="0.5" y2="0.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="9" id="filter0_d_1_435" width="1407" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="4" dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_435" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_435" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute left-[27px] rounded-[30px] size-[290px] top-[26px] overflow-hidden">
      <img src={imgCard1} alt="On-site Quality Check" className="w-full h-full object-cover" />
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white border-4 border-black border-solid h-[350px] left-0 overflow-clip rounded-[40px] top-[140px] w-[1000px]" data-name="Card1">
      <Frame24 />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[48px] leading-[normal] left-[651px] not-italic text-[32px] text-black text-center top-[47px] w-[542px]">{`On-site Quality & Quantity Check`}</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[650.5px] not-italic text-[20px] text-black text-center top-[128px] w-[567px]">Our delivery professionals perform thorough quality and quantity checks right at your location. Using advanced testing equipment, we verify fuel integrity and ensure you receive exactly what you paid for, every time.</p>
    </div>
  );
}

function Card() {
  return (
    <div className="h-[490px] pointer-events-auto sticky top-0 w-[1000px]" data-name="Card1">
      <Card1 />
      <div className="absolute h-0 left-[432px] top-[95px] w-[137px]">
        <div className="absolute inset-[-5px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 137 5">
            <line id="Line 3" stroke="var(--stroke-0, #E63946)" strokeWidth="5" x2="137" y1="2.5" y2="2.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute left-[27px] rounded-[30px] size-[290px] top-[26px] overflow-hidden">
      <img src={imgCard2} alt="Professionally Trained Staff" className="w-full h-full object-cover" />
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute bg-white border-4 border-[#e63946] border-solid h-[350px] left-0 overflow-clip rounded-[40px] top-[139px] w-[1000px]">
      <Frame26 />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[77px] leading-[normal] left-[644px] not-italic text-[32px] text-black text-center top-[51px] w-[448px]">Professionally Trained Staff</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[643.5px] not-italic text-[20px] text-black text-center top-[128px] w-[567px]">Every ZapyGo team member undergoes rigorous training in fuel handling, safety protocols, and customer service excellence. Our staff is certified and experienced in dealing with all aspects of fuel delivery and management.</p>
    </div>
  );
}

function Card2() {
  return (
    <div className="h-[490px] pointer-events-auto sticky top-0 w-[1000px]" data-name="Card2">
      <Frame25 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute left-[27px] rounded-[30px] size-[290px] top-[26px] overflow-hidden">
      <img src={imgCard3} alt="Spill and Theft Proof" className="w-full h-full object-cover" />
    </div>
  );
}

function Frame30() {
  return (
    <div className="absolute bg-white border-4 border-black border-solid h-[350px] left-0 overflow-clip rounded-[40px] top-[141px] w-[1000px]">
      <Frame27 />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[38px] leading-[normal] left-[647.5px] not-italic text-[32px] text-black text-center top-[53px] w-[455px]">{`Spill & Theft Proof Design`}</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[647.5px] not-italic text-[20px] text-black text-center top-[128px] w-[567px]">Our delivery vehicles and equipment feature advanced security systems and spill prevention technology. The tamper-evident seals and secure dispensing mechanisms ensure zero theft and eliminate environmental hazards from spills.</p>
    </div>
  );
}

function Card3() {
  return (
    <div className="h-[490px] pointer-events-auto sticky top-0 w-[1000px]" data-name="Card3">
      <Frame30 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute left-[27px] rounded-[30px] size-[290px] top-[26px] overflow-hidden">
      <img src={imgCard4} alt="PESO Approved" className="w-full h-full object-cover" />
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute bg-white border-4 border-[#e63946] border-solid h-[350px] left-0 overflow-clip rounded-[40px] top-[141px] w-[1000px]">
      <Frame29 />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[38px] leading-[normal] left-[641px] not-italic text-[32px] text-black text-center top-[44px] w-[466px]">Completely PESO* Approved</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[640.5px] not-italic text-[20px] text-black text-center top-[128px] w-[567px]">All ZapyGo operations are fully approved by the Petroleum and Explosives Safety Organisation (PESO). We maintain strict compliance with all regulatory standards, ensuring legal and safe fuel handling practices.</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[640.5px] not-italic text-[13px] text-black text-center top-[262px] w-[567px]">* PESO: Petroleum and Explosives Safety Organisation, the regulatory authority for fuel handling and safety in India.</p>
    </div>
  );
}

function Card4() {
  return (
    <div className="h-[490px] pointer-events-auto sticky top-0 w-[1000px]" data-name="Card4">
      <Frame28 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="absolute left-[27px] rounded-[30px] size-[290px] top-[26px] overflow-hidden">
      <img src={imgCard5} alt="Vehicle and Fuel Tracking" className="w-full h-full object-cover" />
    </div>
  );
}
function Frame31() {
  return (
    <div className="absolute bg-white border-4 border-black border-solid h-[350px] left-0 overflow-clip rounded-[40px] top-[141px] w-[1000px]">
      <Frame32 />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[47px] leading-[normal] left-[642.5px] not-italic text-[32px] text-black text-center top-[48px] w-[537px]">On-App Vehicle and Fuel Tracking</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[642.5px] not-italic text-[20px] text-black text-center top-[128px] w-[567px]">Track your delivery in real-time with our advanced GPS-enabled app. Monitor the location of your fuel, estimated arrival times, and even verify delivery details after completion for complete transparency.</p>
    </div>
  );
}

function Card5() {
  return (
    <div className="h-[490px] pointer-events-auto sticky top-0 w-[1000px]" data-name="Card5">
      <Frame31 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="absolute left-[27px] rounded-[30px] size-[290px] top-[26px] overflow-hidden">
      <img src={imgCard6} alt="24/7 Delivery Service" className="w-full h-full object-cover" />
    </div>
  );
}

function Frame33() {
  return (
    <div className="absolute bg-white border-4 border-[#e63946] border-solid h-[350px] left-0 overflow-clip rounded-[40px] top-[140px] w-[1000px]">
      <Frame34 />
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[38px] leading-[normal] left-[655px] not-italic text-[32px] text-black text-center top-[49px] w-[412px]">24/7 Delivery Service</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Extra_Light',sans-serif] font-extralight h-[107px] leading-[normal] left-[654.5px] not-italic text-[20px] text-black text-center top-[128px] w-[567px]">{`Whether it's day or night, weekday or weekend, our fuel delivery services are available round the clock. Count on ZapyGo for emergency deliveries or scheduled refills at any hour.`}</p>
    </div>
  );
}

function Card6() {
  return (
    <div className="h-[490px] pointer-events-auto sticky top-0 w-[1000px]" data-name="Card6">
      <Frame33 />
    </div>
  );
}



function Solution() {
  return (
    <div className="absolute bg-[#ffdede] left-0 top-[1435px] w-[1440px]" 
         style={{ height: '2850px', backgroundColor: '#ffdede', zIndex: 50 }}
         data-name="Solution">
      
      {/* Title and description - using flex instead of absolute */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        paddingTop: '40px',
        gap: '20px'
      }}>
        <h2 style={{ 
          fontFamily: 'Montserrat, sans-serif', 
          fontWeight: 600, 
          fontSize: '40px', 
          textAlign: 'center',
          margin: 0
        }}>
          Your Fuel Delivery Solution
        </h2>
        <p style={{ 
          fontFamily: 'Montserrat, sans-serif', 
          fontWeight: 300, 
          fontSize: '24px', 
          textAlign: 'center', 
          width: '1105px',
          margin: 0
        }}>
          At ZapyGo, we prioritize safety, quality, and reliability in every aspect of our operations. Our comprehensive approach to fuel delivery ensures you receive the best service with every order.
        </p>
      </div>

      {/* Card stack */}
      <div style={{ 
        position: 'absolute', 
        top: '180px',
        left: '220px', 
        width: '1000px',
        height: '2500px',
      }}>
        <div style={{ height: '390px', position: 'sticky', top: '20px', zIndex: 1 }}><Card /></div>
        <div style={{ height: '390px', position: 'sticky', top: '20px', zIndex: 2 }}><Card2 /></div>
        <div style={{ height: '390px', position: 'sticky', top: '20px', zIndex: 3 }}><Card3 /></div>
        <div style={{ height: '390px', position: 'sticky', top: '20px', zIndex: 4 }}><Card4 /></div>
        <div style={{ height: '390px', position: 'sticky', top: '20px', zIndex: 5 }}><Card5 /></div>
        <div style={{ height: '390px', position: 'sticky', top: '20px', zIndex: 6 }}><Card6 /></div>
      </div>

    </div>
  );
}












function Frame8() {
  return (
    <div className="absolute h-[340px] left-[125px] top-0 w-[684px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-14.38%] max-w-none top-[-0.13%] w-[101.62%]" src={imgFrame2} />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute bg-white h-[340px] left-0 overflow-clip top-0 w-[1440px]">
      <Frame8 />
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal h-[150px] leading-[normal] left-[933.5px] not-italic text-[20px] text-black text-center top-[95px] w-[461px]">{`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. `}</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute h-[340px] left-[135px] top-0 w-[708px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[0.03%] max-w-none top-[0.06%] w-[88.8%]" src={imgFrame3} />
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute bg-white h-[340px] left-[1569px] overflow-clip top-0 w-[1440px]">
      <Frame10 />
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal h-[150px] leading-[normal] left-[1073.5px] not-italic text-[20px] text-black text-center top-[103px] w-[461px]">{`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. `}</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute h-[340px] left-[59px] top-0 w-[782px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-0.05%] max-w-none top-[-0.13%] w-[88.89%]" src={imgFrame4} />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute bg-white h-[340px] left-[3138px] overflow-clip top-0 w-[1440px]">
      <Frame12 />
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal h-[150px] leading-[normal] left-[1115.5px] not-italic text-[20px] text-black text-center top-[127px] w-[461px]">{`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. `}</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute h-[340px] left-[81px] top-0 w-[684px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[0.06%] max-w-none top-[-0.12%] w-[101.62%]" src={imgFrame5} />
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute bg-white h-[340px] left-[4707px] overflow-clip top-0 w-[1440px]">
      <Frame14 />
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal h-[150px] leading-[normal] left-[1099.5px] not-italic text-[20px] text-black text-center top-[103px] w-[461px]">{`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. `}</p>
    </div>
  );
}

function HowZapygoWorks() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [0, 1569, 3138, 4707];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute h-[625px] left-0 overflow-clip top-[804px] w-[1440px]" data-name="How Zapygo Works">
      <div className="absolute h-[340px] left-0 overflow-clip top-[165px] w-[1440px]" data-name="Carousal">
        <motion.div
          animate={{ x: -slides[currentSlide] }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <Frame7 />
          <Frame9 />
          <Frame11 />
          <Frame13 />
        </motion.div>
      </div>
      <div className="absolute h-0 left-[562.5px] top-[126px] w-[307.5px]" data-name="div.w-32:outline">
        <div className="absolute inset-[-2px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 307.5 4">
            <path d="M307.5 2H0" id="div.w-32:outline" stroke="var(--stroke-0, #111010)" strokeWidth="4" />
          </svg>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[332.017px] items-center justify-center left-[calc(50%-0.32px)] top-[82.01px] w-[1363.352px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[-0.47deg]">
          <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold h-[320.783px] justify-center leading-[0] relative text-[#0a0a0a] text-[0px] text-center w-[1360.747px]">
            <p className="text-[40px]">
              <span className="leading-[0px] text-[#0a0a0a]">{`How `}</span>
              <span className="leading-[0px] text-[#b92121]">Zapygo Works</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ZapygoFinalLogo1() {
  return (
    <div className="absolute inset-[3.72%_83.55%_83.98%_2.99%]" data-name="Zapygo_Final_logo (1) 3">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 193.879 99.1315">
        <g id="Zapygo_Final_logo (1) 3">
          <path d={svgPaths.p2f09fa00} fill="var(--fill-0, #212221)" id="Vector" />
          <path d={svgPaths.p1ae300} fill="var(--fill-0, #212221)" id="Vector_2" />
          <path d={svgPaths.p1b700580} fill="var(--fill-0, #212221)" id="Vector_3" />
          <path d={svgPaths.p356cf980} fill="var(--fill-0, #212221)" id="Vector_4" />
          <path d={svgPaths.pc8d300} fill="var(--fill-0, #212221)" id="Vector_5" />
          <path d={svgPaths.pd7f080} fill="var(--fill-0, #212221)" id="Vector_6" />
          <path d={svgPaths.p12ab72f0} fill="var(--fill-0, #212221)" id="Vector_7" />
          <path d={svgPaths.p1d129480} fill="var(--fill-0, #212221)" id="Vector_8" />
          <path d={svgPaths.p283e2d80} fill="var(--fill-0, #212221)" id="Vector_9" />
          <path d={svgPaths.p162b2f00} fill="var(--fill-0, #212221)" id="Vector_10" />
          <path d={svgPaths.p37d77400} fill="var(--fill-0, #DF1F26)" id="Vector_11" />
        </g>
      </svg>
    </div>
  );
}











function Frame39() {
  const navigate = useNavigate();
  return (
    <div className="absolute h-[806px] left-0 opacity-85 overflow-clip top-0 w-[1440px]">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-[105.46%] left-[-1.8%] max-w-none top-0 w-[107.83%]" src={imgFrame1321317458} />
        </div>
        <div className="absolute bg-[rgba(0,0,0,0.35)] inset-0" />
      </div>

     


          <Navbar variant="light" />


      {/* Hero text */}
      <p className="-translate-x-1/2 absolute font-['Source_Sans_Pro:SemiBold',sans-serif] h-[45px] leading-[normal] left-[752.5px] not-italic text-[#df1f26] text-[64px] text-center top-[200px] w-[917px]">
        Real-Time Fuel Delivery.
      </p>

      <p className="-translate-x-1/2 absolute font-['Source_Sans_Pro:SemiBold',sans-serif] h-[80px] leading-[normal] left-[748px] not-italic text-[64px] text-center text-white top-[300px] w-[900px]">
        Zero Loss. Zero Stress.
      </p>

      {/* Underline */}
      <div className="absolute h-0 left-[737.5px] top-[390px] w-[318px]">
        <div className="absolute inset-[-4px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 318 8">
            <path d="M0 4H318" id="Line 5" stroke="var(--stroke-0, black)" strokeWidth="8" />
          </svg>
        </div>
      </div>

      {/* Description */}
      <p className="-translate-x-1/2 absolute font-['Source_Sans_Pro:SemiBold',sans-serif] h-[202px] leading-[normal] left-[722px] not-italic text-[24px] text-center text-white top-[430px] w-[1082px]">
        Your go-to solution for seamless fueling experiences, delivering quality and reliability to your doorstep with zero compromise on safety and efficiency.
      </p>
    </div>
  );
}






function HeroSection() {
  return (
    <div className="absolute bg-white h-[806px] left-0 overflow-clip top-[-2px] w-[1440px]" data-name="Hero Section">
      <Frame39 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute h-[100.167px] left-[87px] top-[99px] w-[96.833px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96.8333 100.167">
        <g id="Frame">
          <path d={svgPaths.p38e45580} id="Vector" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pd6f1400} id="Vector_2" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute h-[102px] left-[340.83px] top-[99px] w-[123px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 123 102">
        <g id="Frame">
          <path d={svgPaths.pec38900} id="Vector" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.p4834900} id="Vector_2" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pe641200} id="Vector_3" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d="M35.875 51H51.25" id="Vector_4" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d="M71.75 51H87.125" id="Vector_5" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute h-[102px] left-[620.83px] top-[99px] w-[114px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 114 102">
        <g id="Frame">
          <path d={svgPaths.p29f39b00} id="Vector" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d="M9.5 51L57 72.25L104.5 51" id="Vector_2" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.pfd33500} id="Vector_3" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute left-[891.83px] size-[95px] top-[99px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 95 95">
        <g id="Frame">
          <path d={svgPaths.p1418ce00} id="Vector" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.p491d300} id="Vector_2" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute left-[1143.83px] size-[91px] top-[99px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 91 91">
        <g id="Frame">
          <path d={svgPaths.p79e6a00} id="Vector" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.p3d123480} id="Vector_2" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d={svgPaths.p22813800} id="Vector_3" stroke="var(--stroke-0, #E63946)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

interface CounterProps {
  targetValue: number;
  className?: string;
}

function Counter({ targetValue, className }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = targetValue / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= targetValue) {
          setCount(targetValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, targetValue]);

  return <span ref={ref} className={className}>{count}</span>;
}

function Frame20() {
  return <div className="absolute h-[45px] left-[601px] top-[265px] w-[157px]" />;
}

function Frame21() {
  return (
    <div className="absolute h-[23px] left-[616px] overflow-clip top-[224px] w-[119px]">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[61px] leading-[0] left-[16px] not-italic text-[20px] text-black top-0 w-[111px]">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal]">{`Core Use `}</span>
        <span className="leading-[normal]">Cases</span>
      </p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute h-[45px] left-[89px] overflow-clip top-[265px] w-[93px]">
      <div className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[45px] leading-[0] left-[46.5px] not-italic text-[40px] text-black text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] top-0 w-[93px]">
        <p className="leading-[normal] mb-0"><Counter targetValue={24} /></p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute h-[45px] left-[360px] overflow-clip top-[265px] w-[93px]">
      <div className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[45px] leading-[0] left-[46.5px] not-italic text-[40px] text-black text-center top-0 w-[93px]">
        <p className="leading-[normal] mb-0"><Counter targetValue={4} /></p>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute h-[45px] left-[629px] overflow-clip top-[265px] w-[93px]">
      <div className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[45px] leading-[0] left-[13.5px] not-italic text-[40px] text-black text-center top-0 w-[93px]">
        <p className="leading-[normal] mb-0"><Counter targetValue={2} /></p>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute h-[45px] left-[899px] overflow-clip top-[265px] w-[93px]">
      <div className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[45px] leading-[0] left-[46.5px] not-italic text-[40px] text-black text-center top-0 w-[93px]">
        <p className="leading-[normal] mb-0"><Counter targetValue={1} /></p>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute h-[45px] left-[1120px] overflow-clip top-[265px] w-[93px]">
      <div className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[45px] leading-[0] left-[46.5px] not-italic text-[40px] text-black text-center top-0 w-[93px]">
        <p className="leading-[normal] mb-0"><Counter targetValue={99} /></p>
      </div>
    </div>
  );
}

function Frame38() {
  return <div className="absolute h-[51px] left-[1224px] top-[264px] w-[75px]" />;
}

// function WhyZapygo() {
//   return (
//     <div id="why-zapygo" className="absolute h-[571px] left-0 overflow-clip top-[4162px] w-[1439px]" style={{ top: '4385px' }} data-name="Why Zapygo">
//       <div className="absolute h-0 left-[665px] top-[75px] w-[111px]">
//         <div className="absolute inset-[-2px_0]">
//           <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 111 4">
//             <path d="M0 2H111" id="Line 4" stroke="var(--stroke-0, black)" strokeWidth="4" />
//           </svg>
//         </div>
//       </div>
//       <div className="absolute bg-white inset-[15%_4.1%_-8.29%_4.03%] overflow-clip" data-name="Number increasing animation">
//         <Frame15 />
//         <Frame16 />
//         <Frame17 />
//         <Frame18 />
//         <Frame19 />
//         <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[38px] leading-[normal] left-[53px] not-italic text-[20px] text-black top-[223px] w-[170px]">Hours Availability</p>
//         <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] leading-[normal] left-[310px] not-italic text-[20px] text-black top-[223px] w-[184px]">Step Delivery Flow</p>
//         <Frame20 />
//         <Frame21 />
//         <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[23px] leading-[normal] left-[896px] not-italic text-[20px] text-black top-[223px] w-[100px]">Fuel Type</p>
//         <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[19px] leading-[normal] left-[1106px] not-italic text-[20px] text-black top-[223px] w-[176px]">Focused Delivery</p>
//         <Frame22 />
//         <Frame23 />
//         <Frame35 />
//         <Frame36 />
//         <Frame37 />
//         <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[68px] leading-[normal] left-[695px] not-italic text-[64px] text-black text-center top-[247px] w-[54px]">+</p>
//         <Frame38 />
//         <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[54px] leading-[normal] left-[1224px] not-italic text-[46px] text-black text-center top-[258px] w-[60px]">%</p>
//       </div>
//       <div className="-translate-x-1/2 absolute font-['Montserrat:SemiBold',sans-serif] font-semibold h-[48px] leading-[0] left-[719.5px] text-[40px] text-black text-center top-[14px] w-[503px]">
//         <p className="mb-0">
//           <span className="leading-[normal]">{`Why `}</span>
//           <span className="leading-[normal] text-[#e63946]">Z</span>
//           <span className="leading-[normal]">apygo</span>
//         </p>
//         <p className="leading-[normal]">&nbsp;</p>
//       </div>
//     </div>
//   );
// }




function LocationPin({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* Blinking dot under pin */}
      <circle cx={x} cy={y + 38} r="5" fill="#df1f26">
        <animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="r" values="5;8;5" dur="1.2s" repeatCount="indefinite" />
      </circle>
      {/* Custom SVG pin scaled down */}
      <g transform={`translate(${x - 20}, ${y - 52}) scale(0.5)`}>
        <path
          d="M40 10 C25 10, 15 22, 15 35 C15 60, 40 95, 40 95 C40 95, 65 60, 65 35 C65 22, 55 10, 40 10 Z"
          fill="black"
        />
        <circle cx="40" cy="35" r="10" fill="white" />
      </g>
    </g>
  );
}

function FuelJourneyAnimation() {
  const [progress, setProgress] = useState(0);

  const stops = [
  { label: "Load 30 Barrels\nin a truck",             x: 100,  y: 170, up: false },
  { label: "Travel 5KM to\nnearest petrol pump",      x: 280,  y: 80,  up: true  },
  { label: "Spend 2 hours\nfilling the barrels",      x: 460,  y: 170, up: false },
  { label: "Travel 5KM\nback",                        x: 640,  y: 80,  up: true  },
  { label: "Unload 25-30 full\nBarrels in 10 assets", x: 820,  y: 170, up: false },
];

  const totalSegments = stops.length - 1;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= totalSegments + 1.5 ? 0 : prev + 0.018));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const clampedProgress = Math.min(progress, totalSegments);

  const getCurvedPath = (from: typeof stops[0], to: typeof stops[0], segProgress: number) => {
    const cp = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 30 };
    const steps = 30;
    const pts: string[] = [];
    for (let t = 0; t <= steps; t++) {
      const tVal = (t / steps) * segProgress;
      const bx = (1 - tVal) * (1 - tVal) * from.x + 2 * (1 - tVal) * tVal * cp.x + tVal * tVal * to.x;
      const by = (1 - tVal) * (1 - tVal) * from.y + 2 * (1 - tVal) * tVal * cp.y + tVal * tVal * to.y;
      pts.push(`${bx},${by}`);
    }
    return `M ${pts[0]} ` + pts.slice(1).map(p => `L ${p}`).join(' ');
  };

  return (
    <div style={{ width: '1050px', height: '430px', margin: '0 auto', position: 'relative' }}>
      <p style={{
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 600,
        fontSize: '22px',
        color: '#111',
        textAlign: 'center',
        margin: '0 0 10px 0',
      }}>
        <span style={{ color: '#df1f26' }}>The Problem:</span> A Day in Fuel — The Hidden Journey
      </p>

      <div style={{ display: 'flex', gap: '60px', justifyContent: 'center', marginBottom: '12px' }}>
        <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '14px', margin: 0 }}>
          <span style={{ color: '#df1f26', fontWeight: 700 }}>Industry</span>
          <span style={{ borderBottom: '2px dotted #999', margin: '0 8px', display: 'inline-block', width: '80px' }} />
          <span style={{ fontWeight: 600 }}>Stone Crushers</span>
        </p>
        <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '14px', margin: 0 }}>
          <span style={{ color: '#df1f26', fontWeight: 700 }}>Diesel usage (Monthly)</span>
          <span style={{ borderBottom: '2px dotted #999', margin: '0 8px', display: 'inline-block', width: '80px' }} />
          <span style={{ fontWeight: 600 }}>60,000 litres</span>
        </p>
      </div>

      <svg width="980" height="360" viewBox="0 0 980 360">
        {stops.slice(0, -1).map((stop, i) => {
          const next = stops[i + 1];
          const segProgress = Math.max(0, Math.min(1, clampedProgress - i));
          if (segProgress <= 0) return null;
          return (
            <path
              key={i}
              d={getCurvedPath(stop, next, segProgress)}
              stroke="#df1f26"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              fill="none"
            />
          );
        })}

        {stops.map((stop, i) => {
          const isVisible = i === 0 || clampedProgress >= i;
          return (
            <g key={i} opacity={isVisible ? 1 : 0} style={{ transition: 'opacity 0.4s' }}>
              <LocationPin x={stop.x} y={stop.y} />
              {stop.label.split('\n').map((line, li) => (
                <text
                  key={li}
                  x={stop.x}
                  y={stop.up
                    ? stop.y - 68 - (stop.label.split('\n').length - 1 - li) * 18
                    : stop.y + 60 + li * 18}
                  textAnchor="middle"
                  fontFamily="Source Sans Pro, sans-serif"
                  fontSize="12"
                  fontWeight="700"
                  fill="#df1f26"
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      <p style={{
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 700,
        fontSize: '15px',
        color: '#df1f26',
        textAlign: 'right',
        margin: '-10px 20px 0 0',
      }}>
        🔁 Repeated Every 2 Days!
      </p>
    </div>
  );
}

function WhyZapygo() {
  return (
    <div
      id="why-zapygo"
      className="absolute left-0 w-[1439px]"
      style={{ top: '4325px', height: '1050px', overflow: 'visible' }}
      data-name="Why Zapygo"
    >
      {/* Title */}
      <div className="-translate-x-1/2 absolute font-['Montserrat:SemiBold',sans-serif] font-semibold h-[48px] leading-[0] left-[719.5px] text-[40px] text-black text-center top-[14px] w-[503px]">
        <p className="mb-0">
          <span className="leading-[normal]">{`Why `}</span>
          <span className="leading-[normal] text-[#e63946]">Z</span>
          <span className="leading-[normal]">apygo</span>
        </p>
        <p className="leading-[normal]">&nbsp;</p>
      </div>

      {/* Red underline */}
      <div className="absolute h-0 left-[665px] top-[75px] w-[111px]">
        <div className="absolute inset-[-2px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 111 4">
            <path d="M0 2H111" id="Line 4" stroke="var(--stroke-0, black)" strokeWidth="4" />
          </svg>
        </div>
      </div>

      {/* Storytelling Animation */}
      <div style={{ position: 'absolute', top: '90px', left: '170px' }}>
        <FuelJourneyAnimation />
      </div>

      {/* Stats */}
      <div className="absolute bg-white overflow-clip" style={{ top: '460px', left: '58px', right: '58px', height: '400px' }}>
        <Frame15 />
        <Frame16 />
        <Frame17 />
        <Frame18 />
        <Frame19 />
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[38px] leading-[normal] left-[53px] not-italic text-[20px] text-black top-[223px] w-[170px]">Hours Availability</p>
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] leading-[normal] left-[310px] not-italic text-[20px] text-black top-[223px] w-[184px]">Step Delivery Flow</p>
        <Frame20 />
        <Frame21 />
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[23px] leading-[normal] left-[896px] not-italic text-[20px] text-black top-[223px] w-[100px]">Fuel Type</p>
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[19px] leading-[normal] left-[1106px] not-italic text-[20px] text-black top-[223px] w-[176px]">Focused Delivery</p>
        <Frame22 />
        <Frame23 />
        <Frame35 />
        <Frame36 />
        <Frame37 />
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[68px] leading-[normal] left-[695px] not-italic text-[64px] text-black text-center top-[247px] w-[54px]">+</p>
        <Frame38 />
        <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold h-[54px] leading-[normal] left-[1224px] not-italic text-[46px] text-black text-center top-[258px] w-[60px]">%</p>
      </div>
    </div>
  );
}




function SavingsCalculator() {
  const [liters, setLiters] = useState(10000);
  const monthlySavings = Math.round(liters * 5.37);
  const annualSavings = monthlySavings * 12;

  const formatINR = (amount: number) =>
    '₹' + amount.toLocaleString('en-IN');

  return (
    <div
      id="savings-calculator"
      style={{
        position: 'absolute',
        left: 0,
        width: '1440px',
        top: '5250px',
        backgroundColor: '#fff5f5',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '60px',
        paddingBottom: '80px',
      }}
    >
      {/* Title with red underline */}
      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        <span style={{ position: 'relative', display: 'inline-block' }}>
          <h2 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: '64px',
            margin: 0,
            color: '#111',
            position: 'relative',
            zIndex: 1,
          }}>
            Calculate Your Savings
          </h2>
          <div style={{
            position: 'absolute',
            bottom: '8px',
            left: 0,
            height: '14px',
            width: '100%',
            backgroundColor: '#df1f26',
            zIndex: 0,
            borderRadius: '2px',
          }} />
        </span>
      </div>

      <p style={{
        fontFamily: 'Source Sans Pro, sans-serif',
        fontSize: '20px',
        color: '#888',
        margin: '0 0 48px 0',
        textAlign: 'center',
      }}>
        See how much you could save by switching to tracked delivery.
      </p>

      {/* Card */}
      <div style={{
        width: '780px',
        backgroundColor: 'white',
        borderRadius: '24px',
        padding: '48px',
        border: '2px solid #df1f26',
        boxShadow: '0px 8px 30px rgba(223, 31, 38, 0.1)',
      }}>
        {/* Slider label */}
        <p style={{
          fontFamily: 'Source Sans Pro, sans-serif',
          fontWeight: 700,
          fontSize: '20px',
          color: '#111',
          margin: '0 0 16px 0',
        }}>
          Monthly Diesel Consumption
        </p>

        {/* Min / Current / Max */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontFamily: 'Source Sans Pro, sans-serif', fontSize: '15px', color: '#888' }}>1,000 L</span>
          <span style={{ fontFamily: 'Source Sans Pro, sans-serif', fontWeight: 700, fontSize: '22px', color: '#df1f26' }}>
            {liters.toLocaleString('en-IN')} Liters
          </span>
          <span style={{ fontFamily: 'Source Sans Pro, sans-serif', fontSize: '15px', color: '#888' }}>50,000 L</span>
        </div>

        {/* Slider */}
        <input
          type="range"
          min={1000}
          max={50000}
          step={500}
          value={liters}
          onChange={e => setLiters(Number(e.target.value))}
          style={{
            width: '100%',
            accentColor: '#df1f26',
            height: '6px',
            marginBottom: '36px',
            cursor: 'pointer',
          }}
        />

        {/* Savings boxes */}
        <div style={{ display: 'flex', gap: '24px' }}>
          <div style={{
            flex: 1,
            backgroundColor: '#fff5f5',
            borderRadius: '16px',
            padding: '28px',
            textAlign: 'center',
            border: '1px solid #ffdede',
          }}>
            <p style={{
              fontFamily: 'Source Sans Pro, sans-serif',
              fontSize: '13px',
              letterSpacing: '1.5px',
              color: '#888',
              margin: '0 0 10px 0',
              textTransform: 'uppercase',
            }}>Monthly Savings</p>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              fontSize: '36px',
              color: '#df1f26',
              margin: 0,
            }}>
              {formatINR(monthlySavings)}
            </p>
          </div>
          <div style={{
            flex: 1,
            backgroundColor: '#fff5f5',
            borderRadius: '16px',
            padding: '28px',
            textAlign: 'center',
            border: '1px solid #ffdede',
          }}>
            <p style={{
              fontFamily: 'Source Sans Pro, sans-serif',
              fontSize: '13px',
              letterSpacing: '1.5px',
              color: '#888',
              margin: '0 0 10px 0',
              textTransform: 'uppercase',
            }}>Annual Savings</p>
            <p style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              fontSize: '36px',
              color: '#df1f26',
              margin: 0,
            }}>
              {formatINR(annualSavings)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}






const teamMembers = [
  {
    name: "Mihir Kedia",
    role: "Co-Founder",
    image: "../../assets/step1.png", // replace with actual image
  },
  {
    name: "Ichha Rathod",
    role: "Co-Founder",
    image: "../../assets/step2.png", // replace with actual image
  },
  {
    name: "Narendra Vaidya",
    role: "Business Finance Head",
    image: "../../assets/step3.png", // replace with actual image
  },
];





export default function Desktop() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        document.getElementById(location.state.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location.state]);

  return (
    <div className="bg-white relative size-full" data-name="Desktop - 1">
      <div className="absolute bg-[#ffdede] h-[100px] left-[-1px] w-[1440px]" style={{ top: '6200px' }} />
      <Footer />
      <Solution />
      <HowZapygoWorks />
      <HeroSection />
      <WhyZapygo />
      <SavingsCalculator />
    </div>
  );
}
