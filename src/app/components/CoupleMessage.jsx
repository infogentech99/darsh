"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import MarriageCountdown from "../components/MarriageCountdown";
import ScratchText from "../components/ScratchText";
import "swiper/css";
import "swiper/css/effect-cards";

export default function CoupleMessage() {
  const [revealed, setRevealed] = useState(false);

  const carouselImages = [
    "/assets/image_d2_n.jpg",
    "/assets/image_d5.jpg",
    "/assets/image_d3.jpg",
    
 "/assets/image_d6.jpg",
 "/assets/image_d2.jpg",
    "/assets/image_d4.jpg",

   "/assets/image_d8.jpg",
    "/assets/image_d7.webp",
     
  ];

  return (
    <>
      <section className="w-full bg-[url('/assets/countdown_bg.webp')] bg-cover bg-center py-8">
        <h2 className="eb-garamond mt-20 md:mt-10 lg:mt-20 text-3xl md:text-3xl lg:text-[60px] text-[#AF630E] text-center">
          Our Little Star
        </h2>
        <div className="flex flex-col items-center">
          <img
            src="/assets/element6.png"
            alt="Decorative element"
            className="w-25 md:w-50 h-auto object-contain py-2 md:py-4 lg:py-8"
          />
        </div>
        <div className="mt-10 w-full max-w-full flex justify-center items-center overflow-hidden">
          <Swiper
            effect="cards"
            grabCursor={true}
            modules={[EffectCards]}
            centeredSlides={true}
            className="!w-[280px] !h-[380px] md:!w-[400px] md:!h-[500px] lg:!w-[450px] lg:!h-[540px]"
          >
            {carouselImages.map((image, index) => (
              <SwiperSlide
                key={index}
                className="!flex justify-center items-center !rounded-2xl overflow-hidden"
              >
                <img
                  src={image}
                  alt={`Little Star ${index + 1}`}
                  className="w-full h-full object-cover object-top rounded-2xl"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <p className="eb-garamond text-[#AF630E] text-[16px] md:text-xl lg:text-3xl mt-4 text-center md:w-400 px-4">
          - Swipe To Flip -{" "}
        </p>
        <div className="flex flex-col justify-center items-center mb-10 md:mb-10 mt-20">
          <h2 className="eb-garamond md:mt-10 lg:mt-20 text-2xl md:text-3xl lg:text-[60px] text-[#AF630E] text-center font-semibold">
            With <br />
            Heartfelt Gratitude
          </h2>
          <p className="eb-garamond text-[#AF630E] text-sm md:text-xl lg:text-3xl mt-2 text-center md:w-400 px-4">
            As our little one begins a beautiful new journey of knowledge,
            wisdom, and traditions,your presence has made this auspicious
            occasion even more special.
            <br />
            <br />
            May the blessings of the Almighty always guide him towards a bright
            future filled with happiness, strength, and success. <br />
            <br />
            Thank you for being a cherished part of this memorable celebration!
          </p>

          <img
            src="/assets/temple.webp"
            alt="Decorative element"
            className="w-full md:mt-20 mt-10 mb-10 md:mb-20"
          />

          <div className=" flex flex-col items-center justify-center bg-[url('/assets/scratch_bg.webp')] bg-cover bg-center bg-no-repeat h-40 w-92 pt-4 mt-8">
            <p className="font-['Cormorant_Garamond'] text-[#AF630E] text-[14px] md:text-[20px] uppercase tracking-[1px] leading-none font-semibold">
              Scratch to Reveal
            </p>

            <ScratchText onReveal={() => setRevealed(true)} />
          </div>

          {revealed && (
            <div className="countdown-fade-in">
              <MarriageCountdown />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
