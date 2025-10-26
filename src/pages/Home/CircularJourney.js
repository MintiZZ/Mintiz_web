import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import IcoNext from "../../image/ico_next.svg";
import IcoPrev from "../../image/ico_prev.svg";
import CircularJourneyImage1 from "../../image/circular-journery_step_1.webp";
import CircularJourneyImage2 from "../../image/circular-journery_step_2.webp";
import CircularJourneyImage3 from "../../image/circular-journery_step_3.webp";
import CircularJourneyImage4 from "../../image/circular-journery_step_4.webp";

function CircularJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const titleRef = useRef(null);
  const buttonsRef = useRef(null);
  const swiperContainerRef = useRef(null);

  const isTitleInView = useInView(titleRef, { once: false });
  const isButtonsInView = useInView(buttonsRef, { once: false });
  const isSwiperInView = useInView(swiperContainerRef, { once: false });

  const steps = ["수거", "분류", "연결", "새로운 주인"];
  const slides = [
    {
      image: CircularJourneyImage1,
      title: "신청만 하면 문 앞에서 바로 픽업",
      description: "앱으로 신청하고 옷을 문 앞에 두세요. 수거는 우리가 할게요.",
    },
    {
      image: CircularJourneyImage2,
      title: "기부? 재판매? 알아서 척척 분류해요",
      description: "옷 상태에 맞는 경로를 정확하게 분류해요",
    },
    {
      image: CircularJourneyImage3,
      title: "기부처·매장·재활용, 딱 맞게 연결!",
      description: "기부, 중고 판매, 재활용 등 옷 상태에 가장 적합한 곳으로 연결해요",
    },
    {
      image: CircularJourneyImage4,
      title: "다시 살아나는 옷의 두 번째 이야기",
      description: "필요한 곳에서 새 주인을 만나, 버려지지 않고 다시 쓰입니다",
    },
  ];

  const goToSlide = (index) => {
    setActiveIndex(index);
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  return (
    <section className="bg-white py-[80px] md:py-[200px]">
      <div className="px-[20px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-[40px] flex items-end justify-between md:mb-[60px]">
            <motion.h2
              ref={titleRef}
              className="relative text-[30px] font-bold leading-[42px] md:text-[60px] md:leading-[84px]"
              initial={{ opacity: 0, y: 30 }}
              animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              민티지가 여는 <br />
              <span className="animate-gradient bg-gradient-to-r from-[#00BFB3] to-[#32E38E] bg-clip-text text-transparent">
                옷의 순환 여정.
              </span>
            </motion.h2>
            <div className="hidden justify-end gap-[12px] md:flex">
              <button
                disabled={activeIndex === 0}
                className={activeIndex === 0 ? "cursor-not-allowed opacity-20" : ""}
                onClick={() => {
                  if (swiperRef.current?.swiper) {
                    swiperRef.current.swiper.slidePrev();
                  }
                }}
              >
                <img src={IcoPrev} alt="Previous" className="h-[50px] w-[50px]" />
              </button>
              <button
                disabled={activeIndex === slides.length - 1}
                className={activeIndex === slides.length - 1 ? "cursor-not-allowed opacity-20" : ""}
                onClick={() => {
                  if (swiperRef.current?.swiper) {
                    swiperRef.current.swiper.slideNext();
                  }
                }}
              >
                <img src={IcoNext} alt="Next" className="h-[50px] w-[50px]" />
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-[20px] xl:grid-cols-[auto_1fr] xl:gap-[340px]">
            <motion.div
              ref={buttonsRef}
              className="flex gap-[12px] xl:flex-col"
              initial={{ opacity: 0, x: -30 }}
              animate={isButtonsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {steps.map((step, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`text-left font-pretendard text-[20px] transition-all md:text-[30px] ${
                    activeIndex === index ? "font-bold text-[#00BFB3]" : "text-[#A9A9A9]"
                  }`}
                >
                  {step}
                </button>
              ))}
            </motion.div>
            <motion.div
              ref={swiperContainerRef}
              className="overflow-hidden xl:-mr-[calc((100vw-1200px)/2)]"
              initial={{ opacity: 0, x: 30 }}
              animate={isSwiperInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Swiper
                ref={swiperRef}
                spaceBetween={40}
                slidesPerView="auto"
                onSlideChange={(swiper) => {
                  const realIndex = swiper.realIndex;
                  setActiveIndex(realIndex);
                }}
                className="overflow-visible"
              >
                {slides.map((slide, index) => (
                  <SwiperSlide key={index}>
                    <div>
                      <div className="relative overflow-hidden rounded-[20px]">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="px-[20px] pt-[20px]">
                        <h3 className="mb-[8px] font-pretendard text-[16px] font-extrabold leading-[140%] text-black md:mb-[12px] md:text-[24px]">
                          {slide.title}
                        </h3>
                        <p className="font-pretendard text-[14px] leading-[140%] text-[#666] md:text-[18px]">
                          {slide.description}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="mt-[40px] flex justify-center gap-[12px] md:hidden">
                <button
                  disabled={activeIndex === 0}
                  className={activeIndex === 0 ? "cursor-not-allowed opacity-20" : ""}
                  onClick={() => {
                    if (swiperRef.current?.swiper) {
                      swiperRef.current.swiper.slidePrev();
                    }
                  }}
                >
                  <img src={IcoPrev} alt="Previous" className="h-[40px] w-[40px]" />
                </button>
                <button
                  disabled={activeIndex === slides.length - 1}
                  className={
                    activeIndex === slides.length - 1 ? "cursor-not-allowed opacity-20" : ""
                  }
                  onClick={() => {
                    if (swiperRef.current?.swiper) {
                      swiperRef.current.swiper.slideNext();
                    }
                  }}
                >
                  <img src={IcoNext} alt="Next" className="h-[40px] w-[40px]" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CircularJourney;
