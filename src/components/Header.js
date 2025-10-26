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
    window.open("https://play.google.com/store/apps/details?id=com.mintiz.MintiZZ&hl=ko", "_blank");
    setShowDownloadButtons(false);
  };

  const handleIOSClick = () => {
    window.open("https://apps.apple.com/kr/app/%EB%AF%BC%ED%8B%B0%EC%A7%80/id6739610144", "_blank");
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
      className={`fixed left-0 right-0 top-0 z-[1000] px-[20px] py-[16px] transition-all duration-300 ease-out md:py-[20px] ${
        isScrolled ? "bg-[#2B2D30]/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between">
        <Link to="/">
          <img src={Logo} alt="MintiZ Logo" className="h-[30px] md:h-[40px]" />
        </Link>
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={handleDownloadClick}
            className="transform rounded-full bg-[#00BFB3] px-[16px] py-[8px] font-pretendard text-sm font-bold leading-[normal] text-white transition-all duration-300 hover:scale-105 hover:bg-[#009d93] hover:shadow-lg active:scale-95 md:px-[20px] md:py-[10px] md:text-base"
          >
            수거 신청
          </button>

          {showDownloadButtons && (
            <div className="absolute right-0 top-full z-10 mt-[12px] flex animate-[fadeInScale_0.2s_ease-out] flex-col gap-[8px]">
              <button
                onClick={handleAndroidClick}
                className="transform animate-[slideInFromTop_0.3s_ease-out_0.1s_both] whitespace-nowrap rounded-full bg-black px-[16px] py-[8px] font-pretendard text-sm font-bold leading-[normal] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-gray-800 active:scale-95 md:px-[20px] md:py-[10px] md:text-base"
              >
                안드로이드
              </button>
              <button
                onClick={handleIOSClick}
                className="transform animate-[slideInFromTop_0.3s_ease-out_0.2s_both] whitespace-nowrap rounded-full bg-black px-[16px] py-[8px] font-pretendard text-sm font-bold leading-[normal] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-gray-800 active:scale-95 md:px-[20px] md:py-[10px] md:text-base"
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
