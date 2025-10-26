import React from "react";
import { motion, useInView } from "framer-motion";
import CircularFashionImage from "../../image/circular-fashion.svg";

function CircularFashion() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section className="bg-white py-[80px] md:py-[200px]">
      <div className="px-[20px]">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            className="grid gap-[60px] lg:grid-cols-[323px_1fr] xl:gap-[157px]"
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h2
              className="relative text-[30px] font-bold leading-[42px] md:text-[60px] md:leading-[84px]"
              variants={itemVariants}
            >
              옷의 가치를 <br className="hidden lg:block" /> 잇는 <br />
              <span className="animate-gradient bg-gradient-to-r from-[#00BFB3] to-[#32E38E] bg-clip-text text-transparent">
                순환의 시작.
              </span>
            </motion.h2>
            <motion.div className="z-1 relative font-pretendard" variants={itemVariants}>
              <motion.img
                src={CircularFashionImage}
                alt="Circular Fashion"
                className="absolute right-[-40px] top-[-40px] h-[80px] w-[80px] md:right-[-60px] md:top-[-60px] md:h-[120px] md:w-[120px]"
                variants={imageVariants}
                animate={{
                  rotate: 360,
                  transition: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
              />
              <motion.div
                className="z-1 relative space-y-[60px] md:space-y-[100px]"
                variants={containerVariants}
              >
                <motion.div variants={itemVariants} className="z-1 relative">
                  <motion.div
                    className="aspect-[1/0.584] rounded-[20px] bg-[url(/src/image/circular-fashion-1.webp)] bg-cover bg-center bg-no-repeat"
                    whileHover={{
                      scale: 1.02,
                      transition: { duration: 0.3 },
                    }}
                  />
                  <motion.h2
                    className="mt-[20px] font-pretendard font-extrabold leading-[120%] md:mt-[40px] md:text-[30px]"
                    variants={itemVariants}
                  >
                    기부와 의류 수거함의 불편한 진실
                  </motion.h2>
                  <motion.p
                    className="mt-[10px] font-pretendard text-[14px] font-medium leading-[140%] text-[#666] md:mt-[20px] md:text-[18px]"
                    variants={itemVariants}
                  >
                    많은 사람들은 헌 옷을 기부하면 곧바로 누군가에게 전해질 것이라 믿습니다. 하지만
                    현실은 다릅니다. 기부된 옷 중 일부만 판매되거나 재사용되고, 대부분은 재고로
                    쌓이거나 수출됩니다. 기부자는 영수증으로 만족감을 얻지만, 정작 기부처 직원들은
                    넘쳐나는 옷을 분류하고 처리하느라 큰 부담을 떠안게 됩니다. 의류 수거함도 상황은
                    비슷합니다. 신발, 가방, 생활폐기물까지 뒤섞이며 멀쩡한 옷조차 제 역할을 하지
                    못하는 경우가 많습니다.
                  </motion.p>
                </motion.div>
                <motion.div variants={itemVariants} className="z-1 relative">
                  <motion.div
                    className="aspect-[1/0.584] rounded-[20px] bg-[url(/src/image/circular-fashion-2.webp)] bg-cover bg-center bg-no-repeat"
                    whileHover={{
                      scale: 1.02,
                      transition: { duration: 0.3 },
                    }}
                  />
                  <motion.h2
                    className="mt-[20px] font-pretendard font-extrabold leading-[120%] md:mt-[40px] md:text-[30px]"
                    variants={itemVariants}
                  >
                    인식의 빈자리
                  </motion.h2>
                  <motion.p
                    className="mt-[10px] font-pretendard text-[14px] font-medium leading-[140%] text-[#666] md:mt-[20px] md:text-[18px]"
                    variants={itemVariants}
                  >
                    사람들은 헌 옷을 기부하면 좋은 일이라 믿습니다. 그러나 이후 옷의 여정과 그로
                    인한 환경 부담은 잘 알지 못합니다. 우리도 모르는 사이 환경에 영향을 주면서도 그
                    무게를 실감하지 못합니다.
                  </motion.p>
                </motion.div>
                <motion.div variants={itemVariants} className="z-1 relative">
                  <motion.div
                    className="aspect-[1/0.584] rounded-[20px] bg-[url(/src/image/circular-fashion-3.webp)] bg-cover bg-center bg-no-repeat"
                    whileHover={{
                      scale: 1.02,
                      transition: { duration: 0.3 },
                    }}
                  />
                  <motion.h2
                    className="mt-[20px] font-pretendard font-extrabold leading-[120%] md:mt-[40px] md:text-[30px]"
                    variants={itemVariants}
                  >
                    순환의류 서비스
                  </motion.h2>
                  <motion.p
                    className="mt-[10px] font-pretendard text-[14px] font-medium leading-[140%] text-[#666] md:mt-[20px] md:text-[18px]"
                    variants={itemVariants}
                  >
                    민티지는 단순히 옷을 모으는 곳이 아닙니다. 옷을 상태별로 세심히 분류하고, 가장
                    적합한 길을 찾아 다시 쓰이도록 돕는 순환 플랫폼입니다.
                  </motion.p>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default CircularFashion;
