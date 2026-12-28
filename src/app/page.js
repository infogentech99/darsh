"use client";
import Image from "next/image";
import { useEffect, useState, useRef, useMemo } from "react";
import Reception from "./components/Reception";
import IntroVideo from "./components/IntroVideo";
import CoupleMessage from "./components/CoupleMessage";

export default function Home() {
  const audioRef = useRef(null);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio || started) return;

    try {
      audio.volume = 0.3;
      await audio.play();
      setStarted(true);
      setPlaying(true);
    } catch (err) {
      console.log("Audio play failed:", err);
    }
  };

  // Intro complete hone par main song play
  const handleIntroComplete = async () => {
    setIntroFinished(true);

    const audio = audioRef.current;
    if (!audio) return;

    audio.src = "/assets/darsh.mp3";
    audio.load();

    try {
      audio.volume = 0.3;
      await audio.play();
      setPlaying(true);
    } catch (err) {
      console.log("Audio play failed:", err);
      setPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setStarted(true);
        setPlaying(true);
      } catch (err) {
        console.log("Audio play failed:", err);
      }
    }
  };

  useEffect(() => {
    if (started) return;
    const handler = () => startMusic();
    window.addEventListener("click", handler);
    window.addEventListener("touchstart", handler);
    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [started]);

  return (
    <>
      <button
        onClick={() => {
          started ? toggleMusic() : startMusic();
        }}
        className="fixed bottom-4 right-4 z-50 bg-[#AF6327] text-white px-3 py-2 rounded-xl text-xl"
      >
        {playing ? "⏸" : "▶"}
      </button>

      <audio
        ref={audioRef}
        src="/assets/intro.mp3"
        loop
        preload="auto"
        playsInline
      />

      <div className="fixed bottom-20 right-2 z-50 flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            window.scrollBy({
              top: window.innerHeight * 0.7,
              behavior: "smooth",
            });
          }}
          className="flex flex-col items-center gap-2 text-[#AF6327]"
          aria-label="Scroll down to explore"
        >
          <span className="flex h-12 w-5 items-center justify-center rounded-full border-2 border-[#AF6327]  cursor-pointer">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m7 10 5 5 5-5" />
              <path d="m7 5 5 5 5-5" />
            </svg>
          </span>

          <span className="animate-pulse text-[10px] tracking-[1px] poppins-bold  font-bold text-[#AF6327]">
            SCROLL <br /> DOWN
          </span>
        </button>
      </div>
      {/* <IntroVideo onFinish={handleIntroComplete} /> */}

      <div className="relative w-full overflow-hidden lg:bg-[url('/assets/hero-image.webp')] bg-[url('/assets/hero-image_mobile.webp')] bg-cover bg-top bg-no-repeat">
        <div className="relative z-10 flex w-full flex-col items-center px-4 pb-14 text-center lg:pt-100 3xl:pt-120 md:pt-50 md:pb-20">
          <h1 className="great-vibes-regular  text-3xl leading-tight text-[#8B4A00] md:text-6xl lg:text-[100px] mt-25 md:mt-0">
            Yagnopavit Sanskar
          </h1>
          <div className="mt-85 md:mt-160 lg:mt-340 3xl:mt-380">
            <div className="flex flex-col justify-center items-center">
              <Image
                src="/assets/ganesh.png"
                alt="Decorative element"
                width={100}
                height={100}
                className="w-12 h-auto md:w-18"
              />
            </div>

            <h2 className="font-playfair-display py-2 text-[10px] text-[#8B4A00] md:py-4 md:text-xl lg:text-2xl font-semibold">
              श्री गणेशाय नमः <br />
              मंगलम् भगवान् विष्णु मंगलम् गरुणध्वजः मंगलम् पुण्डरीकाक्षः मंगलाय
              तनोहरि
            </h2>
            <div className="flex flex-col justify-center items-center mt-2">
              <Image
                src="/assets/border.png"
                alt="Decorative element"
                width={100}
                height={100}
                className="w-1/3"
              />
            </div>

            <p className="eb-garamond mt-4 max-w-4xl text-sm leading-relaxed text-[#8B4A00] md:mt-8 md:text-xl lg:text-3xl">
              With the blessings of the Almighty, we cordially invite you and
              your family to grace the auspicious occasion of
            </p>

            <div className="flex flex-col justify-center items-center">
              <Image
                src="/assets/text.png"
                alt="Aryan"
                width={500}
                height={150}
                className="mt-3 w-1/2"
              />
            </div>
            <p className="eb-garamond mt-3 text-sm leading-relaxed text-[#8B4A00] md:text-xl lg:text-3xl">
              Grandson of Smt. Shobha Tiwari & Late Shri Devendra Kumar Tiwari{" "}
              <br />
              Grandson of Smt. Utpala Mukherjee & Late Shri Goutam Mukherjee
              <br />
              (Son of Mrs. Mamia & Mr. Shubham Tiwari)
            </p>

            <div className="flex flex-col justify-center items-center mt-3">
              <Image
                src="/assets/border.png"
                alt="Decorative element"
                width={100}
                height={100}
                className="w-1/3"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className="relative bg-no-repeat 
  bg-[#FFEBDB]
  min-h-[600px]
 pt-14 w-full bg-[url('/assets/countdown_bg.webp')] bg-cover bg-center py-8
  md:bg-center
  md:min-h-[800px] lg:min-h-[1800px]
  flex flex-col"
      >
        <h2 className="eb-garamond md:mt-10 lg:mt-20 text-2xl md:text-3xl lg:text-[60px] text-[#AF630E] text-center ">
          Yagnopavit Sanskar <br />
          Details
        </h2>
        <div className="flex flex-col justify-center items-center my-2">
          <Image
            src="/assets/border2.png"
            alt="Decorative element"
            width={100}
            height={100}
            className="object-cover"
          />
        </div>
        <h2 className="eb-garamond text-[15px] md:text-2xl lg:text-[30px] uppercase text-[#AF630E] text-center ">
          DATE & TIME
        </h2>

        <h2 className="eb-garamond text-[13px] md:text-xl lg:text-[20px] text-[#AF630E] text-center">
          26th January 2027,
          <br />
          Haldi : 3:00 PM <br />
          Matru pujan : 8:00 PM
        </h2>

        <div className="flex flex-col items-center justify-center">
          <a
            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Yagnopavit+Sanskar&dates=20270126/20270126&details=Yagnopavit+Sanskar"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 text-[#AF630E] eb-garamond text-[13px] md:text-lg"
          >
            Add to Calendar
          </a>
        </div>
        <div className="flex flex-col justify-center items-center my-2">
          <Image
            src="/assets/border2.png"
            alt="Decorative element"
            width={100}
            height={100}
            className="object-cover"
          />
        </div>

        <h2 className="eb-garamond text-[13px] md:text-xl lg:text-[20px] text-[#AF630E] text-center">
          27th January 2027, <br />
          Yagnopavit Sanskar: 9 AM
          <br />
          Lunch: 2 PM <br />
          Bhajan Sandhya: 7 PM <br />
          (Followed by Dinner)
        </h2>

        <div className="flex flex-col items-center justify-center">
          <a
            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Yagnopavit+Sanskar&dates=20270127/20270128&details=Yagnopavit+Sanskar"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 text-[#AF630E] eb-garamond text-[13px] md:text-lg"
          >
            Add to Calendar
          </a>
        </div>
        {/* <div className="flex flex-col justify-center items-center my-2">
          <Image
            src="/assets/border2.png"
            alt="Decorative element"
            width={100}
            height={100}
            className="object-cover"
          />
        </div> */}

        {/* <h2 className="eb-garamond text-[15px] md:text-2xl lg:text-[30px] text-[#AF630E] text-center font-bold">
          Lunch
        </h2>

        <h2 className="eb-garamond  text-[13px] md:text-xl lg:text-[20px] text-[#AF630E] text-center">
          2:00 PM
        </h2> */}
        {/* <div className="flex flex-col justify-center items-center my-2">
          <Image
            src="/assets/border2.png"
            alt="Decorative element"
            width={100}
            height={100}
            className="object-cover"
          />
        </div> */}

        {/* <h2 className="eb-garamond text-[15px] md:text-2xl lg:text-[30px] text-[#AF630E] text-center font-bold">
          Followed by Dinner
        </h2>

        <h2 className="eb-garamond text-[13px] md:text-xl lg:text-[20px] text-[#AF630E] text-center">
          7:00 PM
        </h2> */}

        <img
          src="/assets/dhoti_bottom.webp"
          alt="Decorative element"
          className="w-full md:mt-20 mt-10"
        />
        <CoupleMessage />
      </div>

      <div className="w-full relative">
        <picture className="block w-full">
          <source media="(min-width: 768px)" srcSet="/assets/darsh.webp" />

          <img
            src="/assets/darsh_mobile.webp"
            alt=""
            className="block w-full h-auto"
          />
        </picture>
        <div className="flex justify-center items-center">
          <img
            src="/assets/logon.png"
            alt=""
            className="absolute left-1/2 -translate-x-1/2 md:top-50 lg:top-110 top-30 md:w-25 w-20 z-10"
          />
        </div>
      </div>
      <Reception />
    </>
  );
}
