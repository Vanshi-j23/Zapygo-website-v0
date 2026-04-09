import { Link, useLocation, useNavigate } from 'react-router-dom';
import svgPaths from "../../imports/Desktop1/svg-4rvbqokhn1";

export function Navbar({ variant = 'dark' }: { variant?: 'light' | 'dark' }) {
  const location = useLocation();

  const navigate = useNavigate();
  const isLight = variant === 'light';

  // Shared text style base
const linkClass = `font-['Source_Sans_Pro:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] font-light cursor-pointer transition-colors flex items-center justify-center w-full h-full`;
  return (
  <div className="w-full flex items-center px-[43px] py-[28px] relative z-10">
    
    {/* Logo */}
    <div className="w-[170px] h-[84px] shrink-0">
      <Link to="/">
        <svg className="w-full h-full cursor-pointer" fill="none" preserveAspectRatio="none" viewBox="0 0 193.879 99.1315">
          <g id="Zapygo_Final_logo (1) 4">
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
      </Link>
    </div>

    {/* Navbar - centered in remaining space */}
    <div className="flex-1 flex justify-center pr-[170px]">
      <div
        className="relative backdrop-blur-[2px] bg-[rgba(255,255,255,0.2)] flex h-[54px] items-center justify-around rounded-[60px] w-[720px]"
        data-name="navbar"
      >
        {/* Border */}
        <div
          aria-hidden={true}
          className="absolute border-2 border-solid inset-0 pointer-events-none rounded-[60px] border-[#df1f26] shadow-[5px_10px_4px_0px_rgba(0,0,0,0.25),0px_4px_12px_0px_rgba(0,0,0,0.25)]"
        />

        {/* HOME */}
        <Link to="/" className="no-underline flex-1">
          <p className={`${linkClass} h-[37px] text-center ${
            isLight
              ? location.pathname === '/' ? 'text-[#DF1F26]' : 'text-white hover:text-[#DF1F26]'
              : location.pathname === '/' ? 'text-[#DF1F26] font-bold' : 'text-black hover:text-[#DF1F26]'
          }`}>HOME</p>
        </Link>

        {/* WHY ZAPYGO */}
        <span
  className="no-underline flex-1 cursor-pointer"
  onClick={() => {
    if (location.pathname === '/') {
      document.getElementById('why-zapygo')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: 'why-zapygo' } });
    }
  }}
>
  <p className={`${linkClass} h-[37px] text-center ${
    isLight ? 'text-white hover:text-[#DF1F26]' : 'text-[#111010] hover:text-[#DF1F26]'
  }`}>WHY ZAPYGO</p>
</span>

        {/* ABOUT US */}
        <Link to="/about" className="no-underline flex-1">
          <p className={`${linkClass} h-[37px] text-center ${
            isLight ? 'text-white hover:text-[#DF1F26]' : 'text-[#111010] hover:text-[#DF1F26]'
          }`}>ABOUT US</p>
        </Link>

        {/* CONTACT US */}
        <Link to="/contact" className="no-underline flex-1 pr-[30px]">
          <p className={`${linkClass} h-[37px] text-center ${
            isLight ? 'text-white hover:text-[#DF1F26]' : 'text-[#111010] hover:text-[#DF1F26]'
          }`}>CONTACT US</p>
        </Link>
      </div>
    </div>

  </div>
);
}