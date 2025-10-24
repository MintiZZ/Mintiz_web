import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import ScrollDownIcon from "../../image/scroll-down.svg";
import CircularFashion from "./CircularFashion";

function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header />
      <div className="relative min-h-svh text-white flex flex-col overflow-hidden">
        <div
          className="absolute inset-0 bg-[url(/src/image/Hero_bg.webp)] bg-cover bg-center bg-no-repeat parallax-container parallax-bg"
          style={{
            backgroundPosition: `center ${scrollY * 0.7}px`,
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        />

        <div className="relative z-10 flex-1 h-full flex items-center justify-center">
          <div className="max-w-[1200px] mx-auto text-center w-full py-[120px]">
            <div className="px-[20px] md:space-y-[20px] space-y-[10px]">
              <h1 className="md:leading-[112px] leading-[42px] font-bold md:text-[80px] text-[30px]">
                지구를 위한 작은 실천
              </h1>
              <p className="md:text-[32px] text-[20px] font-medium leading-[120%] md:tracking-[6.4px] tracking-[4px] md:leading-[44.8px] leading-[28px]">
                옷의 다음 여정을 열다
              </p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-1/2 translate-x-[-50%] z-10 max-w-[1200px] mx-auto md:pb-[40px] pb-[20px]">
          <div className="px-[20px] space-y-[20px] flex flex-col items-center justify-center">
            <h4 className="md:leading-[25.2px] leading-[18px] font-semibold md:text-[18px] text-[14px]">
              스크롤을 내려주세요
            </h4>
            <img
              src={ScrollDownIcon}
              alt="Scroll down"
              className="w-[30px] h-[30px] animate-[scrollDown_2s_ease-in-out_infinite] cursor-pointer hover:animate-[bounceDown_0.6s_ease-in-out]"
            />
          </div>
        </div>
      </div>
      <main>
        <CircularFashion />
      </main>
    </>
  );
}

export default Home;
