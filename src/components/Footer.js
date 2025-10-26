import React from "react";
import { Link } from "react-router-dom";
import ColorLogo from "../image/ColoredLogo.png";

export default function Footer() {
  return (
    <footer className="py-[30px] text-white md:py-[40px]">
      <div className="px-[20px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-[30px] flex flex-col justify-between md:mb-[60px] md:flex-row">
            <div className="space-y-[30px] md:space-y-[40px]">
              <img src={ColorLogo} alt="ColorLogo" className="h-[30px] md:h-[40px]" />
              <p className="font-pretendard text-xs sm:text-sm">
                환경을 지키는 의류수거 플랫폼, 민티지
              </p>
            </div>
            <div className="flex gap-[20px] pt-[30px] sm:gap-[40px] md:pt-[14px]">
              <Link className="font-pretendard text-xs font-bold sm:text-sm" to="/privacy-policy">
                개인정보처리방침
              </Link>
              <Link className="font-pretendard text-xs font-bold sm:text-sm" to="/terms">
                이용약관
              </Link>
            </div>
          </div>
          <p className="font-pretendard text-xs sm:text-sm">Ⓒ2025 Mintiz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
