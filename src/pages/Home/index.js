import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollDownIcon from "../../image/scroll-down.svg";
import CircularFashion from "./CircularFashion";
import NewBeginnings from "./NewBeginnings";
import CircularJourney from "./CircularJourney";
import TogetherInChange from "./TogetherInChange";

function Home() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();

  // Create smooth parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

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
      <div className="relative flex min-h-svh flex-col overflow-hidden text-white">
        <motion.div
          className="parallax-container parallax-bg absolute inset-0 bg-[url(/src/image/Hero_bg.webp)] bg-cover bg-center bg-no-repeat"
          style={{
            y: backgroundY,
          }}
        />

        <motion.div
          className="relative z-10 flex h-full flex-1 items-center justify-center"
          style={{ y: textY }}
        >
          <div className="mx-auto w-full max-w-[1200px] py-[120px] text-center">
            <div className="space-y-[10px] px-[20px] md:space-y-[20px]">
              <motion.h1
                className="text-[30px] font-bold leading-[42px] md:text-[80px] md:leading-[112px]"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.2,
                }}
              >
                지구를 위한 작은 실천
              </motion.h1>
              <motion.p
                className="font-pretendard text-[20px] font-medium leading-[120%] leading-[28px] tracking-[4px] md:text-[32px] md:leading-[44.8px] md:tracking-[6.4px]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.6,
                }}
              >
                옷의 다음 여정을 열다
              </motion.p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 z-10 pb-[20px] md:pb-[40px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 1.2,
          }}
        >
          <div className="flex flex-col items-center justify-center space-y-[20px]">
            <motion.h4
              className="font-pretendard text-[14px] font-semibold leading-[18px] md:text-[18px] md:leading-[25.2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.6 }}
            >
              스크롤을 내려주세요
            </motion.h4>
            <motion.img
              src={ScrollDownIcon}
              alt="Scroll down"
              className="h-[30px] w-[30px] cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, 8, 0],
              }}
              transition={{
                delay: 2,
                duration: 0.6,
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              whileHover={{
                scale: 1.1,
                transition: { duration: 0.2 },
              }}
            />
          </div>
        </motion.div>
      </div>
      <main>
        <CircularFashion />
        <NewBeginnings />
        <CircularJourney />
        <TogetherInChange />
      </main>
    </>
  );
}

export default Home;
