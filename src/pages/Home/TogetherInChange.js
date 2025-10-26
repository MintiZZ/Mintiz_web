import React from "react";
import { motion, useInView } from "framer-motion";

function TogetherInChange() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden text-white">
      <div className="absolute inset-0 bg-[url(/src/image/together-in-change_bg.webp)] bg-cover bg-center bg-no-repeat" />
      <div className="relative z-10 flex flex-1 items-center justify-center p-[20px]">
        <motion.div
          ref={ref}
          className="mx-auto max-w-[1200px] space-y-[20px]"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.h1
            className="pb-[20px] text-center font-pretendard text-[30px] font-bold md:text-[80px]"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            우리가 함께 만든 변화
          </motion.h1>
          <motion.h2
            className="text-center font-pretendard text-[30px] font-bold md:text-[48px]"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            버려지는 옷의 새로운 삶
          </motion.h2>
          <motion.p
            className="text-center font-pretendard text-[24px] font-bold opacity-60 md:text-[36px]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 0.6, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            지구를 위한 조금 더 나은 선택
          </motion.p>
          <motion.p
            className="text-center font-pretendard text-[18px] font-bold opacity-40 md:text-[30px]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 0.4, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            모두가 함께 만들어가는 순환의 길
          </motion.p>
          <motion.p
            className="text-center font-pretendard text-[14px] font-bold opacity-20 md:text-[24px]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 0.2, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            민티지가 당신과 함께 열고 싶은 미래입니다.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default TogetherInChange;
