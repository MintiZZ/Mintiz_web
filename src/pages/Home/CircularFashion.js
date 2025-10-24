import React from "react";
import CircularFashionImage from "../../image/circular-fashion.svg";

function CircularFashion() {
  return (
    <section className="bg-white md:py-[200px] py-[80px]">
      <div className="px-[20px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-[323px_1fr] xl:gap-[157px] gap-[60px]">
            <h2 className="md:text-[60px] text-[30px] font-bold md:leading-[84px] leading-[42px]">
              옷의 가치를 <br className="md:block hidden" /> 잇는 <br />
              <span className="text-[#00BFB3]">순환의 시작.</span>
            </h2>
            <div className="font-pretendard relative">
              <img
                src={CircularFashionImage}
                alt="Circular Fashion"
                className="absolute md:top-[-60px] top-[-40px] md:right-[-60px] right-[-40px] md:h-[120px] md:w-[120px] h-[80px] w-[80px] animate-[infiniteRotate_20s_linear_infinite]"
              />
              <div className="md:space-y-[100px] space-y-[60px] z-1 relative">
                <div>
                  <div className="bg-[url(/src/image/circular-fashion-1.webp)] bg-cover bg-center bg-no-repeat aspect-[1/0.584] rounded-[20px]"></div>
                  <h2 className="font-extrabold md:text-[30px] leading-[120%] md:mt-[40px] mt-[20px]">
                    기부와 의류 수거함의 불편한 진실
                  </h2>
                  <p className="text-[#666] text-[14px] md:text-[18px] leading-[140%] font-medium md:mt-[20px] mt-[10px]">
                    많은 사람들은 헌 옷을 기부하면 곧바로 누군가에게 전해질
                    것이라 믿습니다. 하지만 현실은 다릅니다. 기부된 옷 중 일부만
                    판매되거나 재사용되고, 대부분은 재고로 쌓이거나 수출됩니다.
                    기부자는 영수증으로 만족감을 얻지만, 정작 기부처 직원들은
                    넘쳐나는 옷을 분류하고 처리하느라 큰 부담을 떠안게 됩니다.
                    의류 수거함도 상황은 비슷합니다. 신발, 가방, 생활폐기물까지
                    뒤섞이며 멀쩡한 옷조차 제 역할을 하지 못하는 경우가
                    많습니다.
                  </p>
                </div>
                <div>
                  <div className="bg-[url(/src/image/circular-fashion-2.webp)] bg-cover bg-center bg-no-repeat aspect-[1/0.584] rounded-[20px]"></div>
                  <h2 className="font-extrabold md:text-[30px] leading-[120%] md:mt-[40px] mt-[20px]">
                    인식의 빈자리
                  </h2>
                  <p className="text-[#666] text-[14px] md:text-[18px] leading-[140%] font-medium md:mt-[20px] mt-[10px]">
                    사람들은 헌 옷을 기부하면 좋은 일이라 믿습니다. 그러나 이후
                    옷의 여정과 그로 인한 환경 부담은 잘 알지 못합니다. 우리도
                    모르는 사이 환경에 영향을 주면서도 그 무게를 실감하지
                    못합니다.
                  </p>
                </div>
                <div>
                  <div className="bg-[url(/src/image/circular-fashion-3.webp)] bg-cover bg-center bg-no-repeat aspect-[1/0.584] rounded-[20px]"></div>
                  <h2 className="font-extrabold md:text-[30px] leading-[120%] md:mt-[40px] mt-[20px]">
                    순환의류 서비스
                  </h2>
                  <p className="text-[#666] text-[14px] md:text-[18px] leading-[140%] font-medium md:mt-[20px] mt-[10px]">
                    민티지는 단순히 옷을 모으는 곳이 아닙니다. 옷을 상태별로
                    세심히 분류하고, 가장 적합한 길을 찾아 다시 쓰이도록 돕는
                    순환 플랫폼입니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CircularFashion;
