import React, { useState, useEffect, useRef } from "react";
import Logo from "../image/Logo.png";
import { Link } from "react-router-dom";

function Header() {
  const [showDownloadButtons, setShowDownloadButtons] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const handleDownloadClick = () => {
    setShowDownloadButtons(!showDownloadButtons);
  };

  const handleAndroidClick = () => {
    window.open(
      "https://play.google.com/store/apps/details?id=com.mintiz.MintiZZ&hl=ko",
      "_blank"
    );
    setShowDownloadButtons(false);
  };

  const handleIOSClick = () => {
    window.open(
      "https://apps.apple.com/kr/app/%EB%AF%BC%ED%8B%B0%EC%A7%80/id6739610144",
      "_blank"
    );
    setShowDownloadButtons(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDownloadButtons(false);
      }
    };

    if (showDownloadButtons) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDownloadButtons]);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          // Use viewport height-based threshold for better mobile experience
          const threshold = window.innerHeight < 768 ? 30 : 50;
          setIsScrolled(scrollTop > threshold);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`px-[20px] md:py-[20px] py-[16px] fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isScrolled
          ? "bg-[#2B2D30]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="flex justify-between items-center max-w-[1200px] mx-auto">
        <Link to="/">
          <img src={Logo} alt="MintiZ Logo" className="md:h-[40px] h-[30px]" />
        </Link>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={handleDownloadClick}
            className="bg-[#00BFB3] text-white md:px-[20px] px-[16px] md:py-[10px] py-[8px] rounded-full font-pretendard font-bold leading-[normal] transition-all duration-300 hover:bg-[#009d93] hover:scale-105 hover:shadow-lg transform active:scale-95 md:text-base text-sm"
          >
            수거 신청
          </button>

          {showDownloadButtons && (
            <div className="absolute top-full right-0 mt-[12px] flex flex-col gap-[8px] z-10 animate-[fadeInScale_0.2s_ease-out]">
              <button
                onClick={handleAndroidClick}
                className="bg-black text-white md:px-[20px] px-[16px] md:py-[10px] py-[8px] rounded-full font-pretendard font-bold leading-[normal] whitespace-nowrap hover:bg-gray-800 transition-all duration-300 shadow-lg transform hover:scale-105 hover:-translate-y-1 animate-[slideInFromTop_0.3s_ease-out_0.1s_both] active:scale-95 md:text-base text-sm"
              >
                안드로이드
              </button>
              <button
                onClick={handleIOSClick}
                className="bg-black text-white md:px-[20px] px-[16px] md:py-[10px] py-[8px] rounded-full font-pretendard font-bold leading-[normal] whitespace-nowrap hover:bg-gray-800 transition-all duration-300 shadow-lg transform hover:scale-105 hover:-translate-y-1 animate-[slideInFromTop_0.3s_ease-out_0.2s_both] active:scale-95 md:text-base text-sm"
              >
                iOS 아이폰
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
