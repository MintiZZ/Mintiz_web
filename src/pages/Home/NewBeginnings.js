import React from "react";
import { motion, useInView } from "framer-motion";
import ClothesBoxImage from "../../image/ico_clothes.svg";
import EarthImage from "../../image/ico_earth.svg";
import HandshakeImage from "../../image/ico_handshake.svg";

function NewBeginnings() {
  const ref = React.useRef(null);
  const cardsRef = React.useRef(null);
  const isInView = useInView(ref, { once: false });
  const isCardsInView = useInView(cardsRef, { once: false });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section className="bg-[#f8f9fa] py-[80px] md:py-[100px]">
      <div className="px-[20px]">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            className="mb-[46px] md:mb-[100px]"
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2
              className="relative text-[30px] font-bold leading-[42px] md:text-[60px] md:leading-[84px]"
              variants={itemVariants}
            >
              헌 옷, <br />
              <span className="animate-gradient bg-gradient-to-r from-[#00BFB3] to-[#32E38E] bg-clip-text text-transparent">
                새 이야기를 시작하다.
              </span>
            </motion.h2>
          </motion.div>

          <motion.div
            ref={cardsRef}
            className="grid gap-[20px] md:grid-cols-3 md:gap-[30px]"
            variants={containerVariants}
            initial="hidden"
            animate={isCardsInView ? "visible" : "hidden"}
          >
            {/* Card 1 - Revived Clothes */}
            <motion.div
              className="z-1 relative rounded-[20px] bg-white p-[30px] transition-shadow duration-300 hover:shadow-lg md:p-[40px]"
              variants={cardVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              <motion.div className="pb-[20px] md:pb-[40px]">
                <img
                  src={ClothesBoxImage}
                  alt="Clothes"
                  className="h-[80px]] w-[80px] md:h-[100px] md:w-[100px]"
                />
              </motion.div>
              <h3 className="mb-[8px] font-pretendard text-[16px] font-extrabold leading-[140%] text-black md:mb-[12px] md:text-[24px]">
                살아나는 옷
              </h3>
              <p className="font-pretendard text-[14px] leading-[140%] text-[#666] md:text-[18px]">
                정확한 분류로,
                <br />
                가장 알맞은 길에서 다시 쓰입니다
              </p>
            </motion.div>

            {/* Card 2 - Circular Partnership */}
            <motion.div
              className="z-1 relative rounded-[20px] bg-white p-[30px] transition-shadow duration-300 hover:shadow-lg md:p-[40px]"
              variants={cardVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              <motion.div className="pb-[20px] md:pb-[40px]">
                <img
                  src={HandshakeImage}
                  alt="Partnership"
                  className="h-[80px]] w-[80px] md:h-[100px] md:w-[100px]"
                />
              </motion.div>
              <h3 className="mb-[8px] font-pretendard text-[16px] font-extrabold leading-[140%] text-black md:mb-[12px] md:text-[24px]">
                순환 파트너십
              </h3>
              <p className="font-pretendard text-[14px] leading-[140%] text-[#666] md:text-[18px]">
                기부처와 재활용 현장의 부담을 덜고,
                <br />
                순환의 연결고리를 완성합니다
              </p>
            </motion.div>

            {/* Card 3 - Protected Earth */}
            <motion.div
              className="z-1 relative rounded-[20px] bg-white p-[30px] transition-shadow duration-300 hover:shadow-lg md:p-[40px]"
              variants={cardVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              <motion.div className="pb-[20px] md:pb-[40px]">
                <img
                  src={EarthImage}
                  alt="Earth"
                  className="h-[80px]] w-[80px] md:h-[100px] md:w-[100px]"
                />
              </motion.div>
              <h3 className="mb-[8px] font-pretendard text-[16px] font-extrabold leading-[140%] text-black md:mb-[12px] md:text-[24px]">
                지켜낸 지구
              </h3>
              <p className="font-pretendard text-[14px] leading-[140%] text-[#666] md:text-[18px]">
                불필요한 폐기를 줄여,
                <br />
                환경과 자원을 보호하는 결과로 이어집니다
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default NewBeginnings;
